import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class AddPaymentMethodInput {
  @Field()
  type: string;

  @Field()
  last4: string;
}

@InputType()
export class UpdatePaymentMethodInput {
  @Field({ nullable: true })
  type?: string;

  @Field({ nullable: true })
  last4?: string;
}
