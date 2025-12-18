import { Args, Query, Resolver } from '@nestjs/graphql';
import { ProductModel } from '../models/product.model';
import { ProductsService } from '../../products/products.service';

@Resolver(() => ProductModel)
export class ProductResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [ProductModel], { name: 'products' })
  getProducts(@Args('q', { type: () => String, nullable: true }) q?: string) {
    return this.productsService.list({ q, limit: 20 });
  }

  @Query(() => ProductModel, { name: 'product', nullable: true })
  getProduct(@Args('id') id: string) {
    return this.productsService.findOne(id);
  }
}
