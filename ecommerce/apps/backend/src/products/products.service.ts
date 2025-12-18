import { Injectable, Logger } from '@nestjs/common';
import { ProductQueryDto } from './dto/product-query.dto';
import { IntegrationsService } from '../integrations/integrations.service';
import { Product, SearchFilters } from '@shared/schemas';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    private readonly integrations: IntegrationsService,
    private readonly prisma: PrismaService,
  ) {}

  async list(query: ProductQueryDto): Promise<Product[]> {
    const filters: SearchFilters = {
      q: query.q,
      category: query.category,
      limit: query.limit,
      sources: query.sources as SearchFilters['sources'],
    };

    const products = await this.integrations.searchAcrossSources(filters);
    products.forEach((product) => this.snapshotProduct(product));
    return products;
  }

  async findOne(id: string): Promise<Product | undefined> {
    const filters: SearchFilters = { q: id, limit: 10 };
    const candidates = await this.integrations.searchAcrossSources(filters);
    const match = candidates.find((item) => item.id === id || item.externalIds?.default === id);
    if (!match) {
      return undefined;
    }

    return this.integrations.hydrateOffers(match);
  }

  private async snapshotProduct(product: Product) {
    await this.prisma.recordProductSnapshot(product);
    this.logger.verbose(`Snapshotting product ${product.id}`);
  }
}
