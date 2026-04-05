import { ObjectType, Field, ID, Float, registerEnumType } from '@nestjs/graphql';
import { Country } from '@prisma/client';

// Register Prisma enums with GraphQL
registerEnumType(Country, { name: 'Country' });

@ObjectType()
export class MenuItemType {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float)
  price: number;

  @Field()
  restaurantId: string;
}

@ObjectType()
export class RestaurantType {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => Country)
  country: Country;

  @Field(() => [MenuItemType], { nullable: true })
  menuItems?: MenuItemType[];
}
