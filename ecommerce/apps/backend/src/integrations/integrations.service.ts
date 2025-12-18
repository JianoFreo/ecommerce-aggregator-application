import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CacheService } from '../common/cache/cache.service';
import { MarketplaceIntegration } from './integrations.types';
import { Offer, Product, SearchFilters } from '@shared/schemas';

@Injectable()
export class IntegrationsService {
  private readonly connectors: MarketplaceIntegration[];

  constructor(private readonly cache: CacheService, config: ConfigService) {
    const concurrency = config.get<number>('integrations.concurrency', 3);
    // Mock connectors. In production, wire real API clients and honor concurrency caps.
    this.connectors = ['amazon', 'ebay', 'shopify'].map((source) => ({
      source: source as MarketplaceIntegration['source'],
      search: async (filters: SearchFilters) => this.mockProducts(source, filters, concurrency),
      getOffers: async (productId: string) => this.mockOffers(source, productId),
    }));
  }

  async searchAcrossSources(filters: SearchFilters): Promise<Product[]> {
    const cacheKey = `integrations:search:${JSON.stringify(filters)}`;
    const cached = this.cache.get<Product[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const responses = await Promise.all(this.connectors.map((connector) => connector.search(filters)));
    const merged = this.mergeProducts(responses.flat());
    this.cache.set(cacheKey, merged, { ttlMs: 30000 });
    return merged;
  }

  async hydrateOffers(product: Product): Promise<Product> {
    const offersList = await Promise.all(
      this.connectors.map(async (connector) => {
        try {
          return await connector.getOffers(product.id);
        } catch (error) {
          console.warn(`Integration ${connector.source} failed`, error);
          return [] as Offer[];
        }
      }),
    );

    const offers = offersList.flat();
    return {
      ...product,
      offers,
      bestOfferId: offers.sort((a, b) => a.price.amount - b.price.amount)[0]?.id,
    };
  }

  private mergeProducts(products: Product[]): Product[] {
    const grouped = new Map<string, Product>();

    products.forEach((product) => {
      const key = product.title.toLowerCase();
      const existing = grouped.get(key);
      if (!existing) {
        grouped.set(key, product);
      } else {
        grouped.set(key, {
          ...existing,
          offers: [...(existing.offers ?? []), ...(product.offers ?? [])],
          lastSyncedAt: product.lastSyncedAt,
        });
      }
    });

    return Array.from(grouped.values());
  }

  private async mockProducts(source: string, filters: SearchFilters, seed: number): Promise<Product[]> {
    const now = new Date().toISOString();
    return Array.from({ length: Math.min(filters.limit ?? 3, seed) }).map((_, idx) => {
      const productId = `${source}-${idx}`;
      const baseTitle = filters.q ? `${filters.q} Bundle` : 'Wireless Earbuds';
      return {
        id: productId,
        title: `${baseTitle} (${source})`,
        description: `Mock description for ${baseTitle}`,
        category: filters.category ?? 'electronics',
        tags: ['mock', source],
        offers: [],
        lastSyncedAt: now,
      } as Product;
    });
  }

  private async mockOffers(source: string, productId: string): Promise<Offer[]> {
    return [
      {
        id: `${productId}-${source}-offer`,
        productId,
        title: `Offer from ${source}`,
        url: `https://${source}.example.com/${productId}`,
        price: { amount: 99 + Math.random() * 50, currency: 'USD' },
        seller: {
          id: `${source}-seller`,
          name: `${source.toUpperCase()} Seller`,
          rating: 4.2,
          reviewCount: 320,
        },
        source: source as Offer['source'],
        availability: 'in_stock',
        updatedAt: new Date().toISOString(),
      },
    ];
  }
}
