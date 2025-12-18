import { Field, Float, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MoneyModel {
  @Field(() => Float)
  amount!: number;

  @Field()
  currency!: string;
}
