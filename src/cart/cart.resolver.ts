import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartType } from './cart.types';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver(() => CartType)
export class CartResolver {
  constructor(private cartService: CartService) {}

  @Query(() => CartType, { name: 'myCart' })
  @UseGuards(GqlAuthGuard)
  async getMyCart(@CurrentUser() user: any) {
    return this.cartService.getCart(user.id);
  }

  @Mutation(() => CartType)
  @UseGuards(GqlAuthGuard)
  async addToCart(
    @Args('menuItemId', { type: () => ID }) menuItemId: string,
    @Args('quantity', { type: () => Int, defaultValue: 1 }) quantity: number,
    @CurrentUser() user: any,
  ) {
    return this.cartService.addToCart(user.id, menuItemId, quantity, user.country);
  }

  @Mutation(() => CartType)
  @UseGuards(GqlAuthGuard)
  async removeFromCart(
    @Args('cartItemId', { type: () => ID }) cartItemId: string,
    @CurrentUser() user: any,
  ) {
    return this.cartService.removeFromCart(user.id, cartItemId);
  }

  @Mutation(() => CartType)
  @UseGuards(GqlAuthGuard)
  async clearCart(@CurrentUser() user: any) {
    return this.cartService.clearCart(user.id);
  }
}
