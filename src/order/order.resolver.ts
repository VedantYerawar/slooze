import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderType } from './order.types';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@Resolver(() => OrderType)
export class OrderResolver {
  constructor(private orderService: OrderService) {}

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard)
  async createOrder(@CurrentUser() user: any) {
    return this.orderService.createOrder(user.id);
  }

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER)
  async checkout(
    @Args('orderId', { type: () => ID }) orderId: string,
    @Args('paymentMethodId', { type: () => ID }) paymentMethodId: string,
    @CurrentUser() user: any,
  ) {
    return this.orderService.checkout(orderId, paymentMethodId, user.id);
  }

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER)
  async cancelOrder(
    @Args('orderId', { type: () => ID }) orderId: string,
    @CurrentUser() user: any,
  ) {
    return this.orderService.cancelOrder(orderId, user.id);
  }

  @Query(() => [OrderType], { name: 'myOrders' })
  @UseGuards(GqlAuthGuard)
  async getMyOrders(@CurrentUser() user: any) {
    return this.orderService.getMyOrders(user.id);
  }

  @Query(() => [OrderType], { name: 'orders' })
  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async getAllOrders() {
    return this.orderService.getAllOrders();
  }
}
