import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { MenuItemType } from '../restaurant/restaurant.types';

@ObjectType()
export class CartItemType {
  @Field(() => ID)
  id: string;

  @Field(() => Int)
  quantity: number;

  @Field()
  menuItemId: string;

  @Field(() => MenuItemType, { nullable: true })
  menuItem?: MenuItemType;
}

@ObjectType()
export class CartType {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field(() => [CartItemType], { nullable: true })
  items?: CartItemType[];
}
