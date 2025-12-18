import { Field, Float, ObjectType } from '@nestjs/graphql';
import { MoneyModel } from './money.model';

@ObjectType()
export class OfferModel {
  @Field()
  id!: string;

  @Field()
  productId!: string;

  @Field()
  title!: string;

  @Field()
  url!: string;

  @Field(() => MoneyModel)
  price!: MoneyModel;

  @Field(() => Float, { nullable: true })
  score?: number;

  @Field()
  source!: string;
}
