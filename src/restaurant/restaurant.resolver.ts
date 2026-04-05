import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantType } from './restaurant.types';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver(() => RestaurantType)
export class RestaurantResolver {
  constructor(private restaurantService: RestaurantService) {}

  @Query(() => [RestaurantType], { name: 'restaurants' })
  @UseGuards(GqlAuthGuard)
  async getRestaurants(@CurrentUser() user: any) {
    return this.restaurantService.findAllByCountry(user.country);
  }

  @Query(() => RestaurantType, { name: 'restaurant', nullable: true })
  @UseGuards(GqlAuthGuard)
  async getRestaurant(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: any,
  ) {
    return this.restaurantService.findOneById(id, user.country);
  }
}
