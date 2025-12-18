import { Field, ObjectType } from '@nestjs/graphql';
import { OfferModel } from './offer.model';

@ObjectType()
export class ProductModel {
  @Field()
  id!: string;

  @Field()
  title!: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  category!: string;

  @Field(() => [String])
  tags!: string[];

  @Field({ nullable: true })
  heroImage?: string;

  @Field(() => [OfferModel], { nullable: true })
  offers?: OfferModel[];
}
