import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async createOrder(userId: string) {
    // Get user's cart
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { menuItem: true } } },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty. Add items before creating an order.');
    }

    // Calculate total
    const total = cart.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0,
    );

    // Create order with items
    const order = await this.prisma.order.create({
      data: {
        userId,
        total,
        items: {
          create: cart.items.map((ci) => ({
            menuItemId: ci.menuItemId,
            quantity: ci.quantity,
            price: ci.menuItem.price,
          })),
        },
      },
      include: { items: { include: { menuItem: true } } },
    });

    // Clear cart after order creation
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    return order;
  }

  async checkout(orderId: string, paymentMethodId: string, userId: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });

    if (!order) throw new NotFoundException('Order not found');
    if (order.userId !== userId) throw new ForbiddenException('Not your order');
    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException(`Cannot checkout order with status: ${order.status}`);
    }

    // Verify payment method belongs to user
    const paymentMethod = await this.prisma.paymentMethod.findFirst({
      where: { id: paymentMethodId, userId },
    });
    if (!paymentMethod) throw new NotFoundException('Payment method not found');

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: OrderStatus.CHECKED_OUT,
        paymentMethodId,
      },
      include: { items: { include: { menuItem: true } } },
    });
  }

  async cancelOrder(orderId: string, userId: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });

    if (!order) throw new NotFoundException('Order not found');
    if (order.userId !== userId) throw new ForbiddenException('Not your order');
    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Order is already cancelled');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.CANCELLED },
      include: { items: { include: { menuItem: true } } },
    });
  }

  async getMyOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: { include: { menuItem: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAllOrders() {
    return this.prisma.order.findMany({
      include: { items: { include: { menuItem: true } }, user: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
