import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async getPaymentMethods(userId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { userId },
    });
  }

  async addPaymentMethod(userId: string, type: string, last4: string) {
    return this.prisma.paymentMethod.create({
      data: { type, last4, userId },
    });
  }

  async updatePaymentMethod(id: string, userId: string, data: { type?: string; last4?: string }) {
    const pm = await this.prisma.paymentMethod.findFirst({
      where: { id, userId },
    });
    if (!pm) throw new NotFoundException('Payment method not found');

    return this.prisma.paymentMethod.update({
      where: { id },
      data,
    });
  }

  async deletePaymentMethod(id: string, userId: string) {
    const pm = await this.prisma.paymentMethod.findFirst({
      where: { id, userId },
    });
    if (!pm) throw new NotFoundException('Payment method not found');

    return this.prisma.paymentMethod.delete({ where: { id } });
  }
}
