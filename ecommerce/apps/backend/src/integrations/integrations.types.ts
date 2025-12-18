import { IntegrationSource, Offer, Product, SearchFilters } from '@shared/schemas';

export interface MarketplaceIntegration {
  source: IntegrationSource;
  search(query: SearchFilters): Promise<Product[]>;
  getOffers(productId: string): Promise<Offer[]>;
}
