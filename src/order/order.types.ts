import { ObjectType, Field, ID, Float, Int, registerEnumType } from '@nestjs/graphql';
import { OrderStatus } from '@prisma/client';
import { MenuItemType } from '../restaurant/restaurant.types';

registerEnumType(OrderStatus, { name: 'OrderStatus' });

@ObjectType()
export class OrderItemType {
  @Field(() => ID)
  id: string;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;

  @Field()
  menuItemId: string;

  @Field(() => MenuItemType, { nullable: true })
  menuItem?: MenuItemType;
}

@ObjectType()
export class OrderType {
  @Field(() => ID)
  id: string;

  @Field(() => OrderStatus)
  status: OrderStatus;

  @Field(() => Float)
  total: number;

  @Field()
  userId: string;

  @Field({ nullable: true })
  paymentMethodId?: string;

  @Field(() => [OrderItemType], { nullable: true })
  items?: OrderItemType[];

  @Field()
  createdAt: Date;
}
