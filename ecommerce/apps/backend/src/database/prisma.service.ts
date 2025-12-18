import { Injectable, Logger } from '@nestjs/common';
import type { Product } from '@shared/schemas';

@Injectable()
export class PrismaService {
  private readonly logger = new Logger(PrismaService.name);

  async recordProductSnapshot(product: Product) {
    this.logger.verbose(`Pretending to persist product ${product.id} via Prisma`);
  }
}
