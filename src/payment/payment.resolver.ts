import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentMethodType } from './payment.types';
import { AddPaymentMethodInput, UpdatePaymentMethodInput } from './dto/payment.input';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@Resolver(() => PaymentMethodType)
@UseGuards(GqlAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class PaymentResolver {
  constructor(private paymentService: PaymentService) {}

  @Query(() => [PaymentMethodType], { name: 'myPaymentMethods' })
  async getMyPaymentMethods(@CurrentUser() user: any) {
    return this.paymentService.getPaymentMethods(user.id);
  }

  @Mutation(() => PaymentMethodType)
  async addPaymentMethod(
    @Args('input') input: AddPaymentMethodInput,
    @CurrentUser() user: any,
  ) {
    return this.paymentService.addPaymentMethod(user.id, input.type, input.last4);
  }

  @Mutation(() => PaymentMethodType)
  async updatePaymentMethod(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdatePaymentMethodInput,
    @CurrentUser() user: any,
  ) {
    return this.paymentService.updatePaymentMethod(id, user.id, input);
  }

  @Mutation(() => PaymentMethodType)
  async deletePaymentMethod(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: any,
  ) {
    return this.paymentService.deletePaymentMethod(id, user.id);
  }
}
