import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { ProductResolver } from './resolvers/product.resolver';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'apps/backend/schema.gql'),
      playground: true,
    }),
    ProductsModule,
  ],
  providers: [ProductResolver],
})
export class GraphqlModule {}
