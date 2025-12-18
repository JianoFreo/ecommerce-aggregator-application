import { Injectable } from '@nestjs/common';
import { CacheService } from '../common/cache/cache.service';
import { Offer, Product, SearchFilters } from '@shared/schemas';

@Injectable()
export class IntegrationsService {
  private readonly catalog: Product[];

  constructor(private readonly cache: CacheService) {
    this.catalog = this.buildCatalog();
  }

  async searchAcrossSources(filters: SearchFilters): Promise<Product[]> {
    const cacheKey = `integrations:search:${JSON.stringify(filters)}`;
    const cached = this.cache.get<Product[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const items = this.filterProducts(filters);
    this.cache.set(cacheKey, items, { ttlMs: 30000 });
    return items;
  }

  async hydrateOffers(product: Product): Promise<Product> {
    const bestOfferId = this.pickBestOfferId(product.offers);
    return { ...product, bestOfferId };
  }

  private filterProducts(filters: SearchFilters): Product[] {
    const query = filters.q?.toLowerCase();
    const limit = filters.limit ?? 24;

    const matchesText = (product: Product) => {
      if (!query) return true;
      return (
        product.title.toLowerCase().includes(query) ||
        (product.description?.toLowerCase().includes(query) ?? false) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    };

    const matchesCategory = (product: Product) => {
      if (!filters.category) return true;
      return product.category.toLowerCase() === filters.category.toLowerCase();
    };

    const priceOk = (offer: Offer) => {
      if (filters.minPrice !== undefined && offer.price.amount < filters.minPrice) return false;
      if (filters.maxPrice !== undefined && offer.price.amount > filters.maxPrice) return false;
      return true;
    };

    const sourceOk = (offer: Offer) => {
      if (!filters.sources || filters.sources.length === 0) return true;
      return filters.sources.includes(offer.source);
    };

    const results = this.catalog
      .map((product) => {
        const offers = product.offers.filter((offer) => sourceOk(offer) && priceOk(offer));
        if (!offers.length) return null;

        const bestOfferId = this.pickBestOfferId(offers);
        return { ...product, offers, bestOfferId };
      })
      .filter((product): product is Product => {
        if (!product) return false;
        return matchesText(product) && matchesCategory(product);
      })
      .slice(0, limit);

    return results;
  }

  private pickBestOfferId(offers: Offer[]): string | undefined {
    return offers
      .slice()
      .sort((a, b) => a.price.amount - b.price.amount)
      .at(0)?.id;
  }

  private buildCatalog(): Product[] {
    const lastSyncedAt = '2024-08-01T00:00:00.000Z';

    const catalog: Product[] = [
      {
        id: 'apple-airpods-pro-2nd-gen',
        title: 'Apple AirPods Pro (2nd Gen)',
        description: 'Active noise cancellation earbuds with MagSafe charging case and personalized spatial audio.',
        category: 'audio',
        tags: ['earbuds', 'noise cancelling', 'apple'],
        heroImage: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1660803972361',
        gallery: [
          'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83_AV1?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1660803971688',
          'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83_AV2?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1660803969806',
        ],
        offers: [
          {
            id: 'airpods-pro-2-amazon',
            productId: 'apple-airpods-pro-2nd-gen',
            title: 'Apple AirPods Pro (2nd Generation) - Amazon',
            url: 'https://www.amazon.com/dp/B0BDJH4ZCZ',
            price: { amount: 199.0, currency: 'USD' },
            seller: { id: 'amazon', name: 'Amazon', rating: 4.8, reviewCount: 250000 },
            source: 'amazon',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'airpods-pro-2-ebay',
            productId: 'apple-airpods-pro-2nd-gen',
            title: 'Apple AirPods Pro (2nd Generation) - eBay',
            url: 'https://www.ebay.com/itm/155151976502',
            price: { amount: 189.99, currency: 'USD' },
            seller: { id: 'ebay-top-rated', name: 'eBay Top Rated', rating: 4.7, reviewCount: 82000 },
            source: 'ebay',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
            shippingCost: { amount: 0, currency: 'USD' },
          },
          {
            id: 'airpods-pro-2-shopify',
            productId: 'apple-airpods-pro-2nd-gen',
            title: 'Apple AirPods Pro (2nd Generation) - Premium Audio Shop',
            url: 'https://premium-audio-shop.myshopify.com/products/apple-airpods-pro-2',
            price: { amount: 209.0, currency: 'USD' },
            seller: { id: 'premium-audio', name: 'Premium Audio Shop', rating: 4.6, reviewCount: 4200 },
            source: 'shopify',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
        ],
        bestOfferId: 'airpods-pro-2-ebay',
        lastSyncedAt,
      },
      {
        id: 'sony-wh-1000xm5',
        title: 'Sony WH-1000XM5 Wireless Headphones',
        description: 'Flagship over-ear ANC headphones with 8 microphones, multipoint, and 30-hour battery life.',
        category: 'audio',
        tags: ['headphones', 'noise cancelling', 'sony'],
        heroImage: 'https://m.media-amazon.com/images/I/61d5FZQ7a-L._AC_SL1500_.jpg',
        gallery: [
          'https://m.media-amazon.com/images/I/61NnzqM2EdL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61LZy2WqAOL._AC_SL1500_.jpg',
        ],
        offers: [
          {
            id: 'xm5-amazon',
            productId: 'sony-wh-1000xm5',
            title: 'Sony WH-1000XM5 - Amazon',
            url: 'https://www.amazon.com/dp/B09XS7JWHH',
            price: { amount: 328.0, currency: 'USD' },
            seller: { id: 'amazon', name: 'Amazon', rating: 4.8, reviewCount: 110000 },
            source: 'amazon',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'xm5-ebay',
            productId: 'sony-wh-1000xm5',
            title: 'Sony WH-1000XM5 - eBay',
            url: 'https://www.ebay.com/itm/185510283560',
            price: { amount: 299.99, currency: 'USD' },
            seller: { id: 'ebay-direct', name: 'eBay Deals', rating: 4.7, reviewCount: 54000 },
            source: 'ebay',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
            shippingCost: { amount: 0, currency: 'USD' },
          },
          {
            id: 'xm5-shopify',
            productId: 'sony-wh-1000xm5',
            title: 'Sony WH-1000XM5 - Audio Boutique',
            url: 'https://audio-boutique.myshopify.com/products/sony-wh-1000xm5',
            price: { amount: 339.0, currency: 'USD' },
            seller: { id: 'audio-boutique', name: 'Audio Boutique', rating: 4.5, reviewCount: 7800 },
            source: 'shopify',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
        ],
        bestOfferId: 'xm5-ebay',
        lastSyncedAt,
      },
      {
        id: 'nintendo-switch-oled',
        title: 'Nintendo Switch OLED Model',
        description: 'Hybrid console with 7-inch OLED display, enhanced audio, and 64GB internal storage.',
        category: 'gaming',
        tags: ['console', 'nintendo', 'handheld'],
        heroImage: 'https://m.media-amazon.com/images/I/61-PblYntsL._AC_SL1500_.jpg',
        gallery: [
          'https://m.media-amazon.com/images/I/71dDCN8rWnL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61Zy-7xUdyL._AC_SL1500_.jpg',
        ],
        offers: [
          {
            id: 'switch-oled-amazon',
            productId: 'nintendo-switch-oled',
            title: 'Nintendo Switch OLED - Amazon',
            url: 'https://www.amazon.com/dp/B098RL6SBJ',
            price: { amount: 349.99, currency: 'USD' },
            seller: { id: 'amazon', name: 'Amazon', rating: 4.9, reviewCount: 180000 },
            source: 'amazon',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'switch-oled-ebay',
            productId: 'nintendo-switch-oled',
            title: 'Nintendo Switch OLED - eBay',
            url: 'https://www.ebay.com/itm/313660022870',
            price: { amount: 329.99, currency: 'USD' },
            seller: { id: 'ebay-featured', name: 'eBay Featured Seller', rating: 4.8, reviewCount: 67000 },
            source: 'ebay',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'switch-oled-shopify',
            productId: 'nintendo-switch-oled',
            title: 'Nintendo Switch OLED - GameStop Partner',
            url: 'https://gamers-plaza.myshopify.com/products/nintendo-switch-oled',
            price: { amount: 359.99, currency: 'USD' },
            seller: { id: 'gamers-plaza', name: 'Gamers Plaza', rating: 4.6, reviewCount: 9200 },
            source: 'shopify',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
        ],
        bestOfferId: 'switch-oled-ebay',
        lastSyncedAt,
      },
      {
        id: 'instant-pot-duo-7',
        title: 'Instant Pot Duo 7-in-1',
        description: '7-in-1 electric pressure cooker with 6-quart capacity and 13 customizable programs.',
        category: 'kitchen',
        tags: ['pressure cooker', 'multi-cooker', 'instant pot'],
        heroImage: 'https://m.media-amazon.com/images/I/71W8uP0G0-L._AC_SL1500_.jpg',
        gallery: [
          'https://m.media-amazon.com/images/I/71aWpsapy6L._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71YJgN9zeqL._AC_SL1500_.jpg',
        ],
        offers: [
          {
            id: 'instant-pot-amazon',
            productId: 'instant-pot-duo-7',
            title: 'Instant Pot Duo 7-in-1 - Amazon',
            url: 'https://www.amazon.com/dp/B08PQ2KWHS',
            price: { amount: 89.99, currency: 'USD' },
            seller: { id: 'amazon', name: 'Amazon', rating: 4.8, reviewCount: 290000 },
            source: 'amazon',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'instant-pot-ebay',
            productId: 'instant-pot-duo-7',
            title: 'Instant Pot Duo 7-in-1 - eBay',
            url: 'https://www.ebay.com/itm/353397777339',
            price: { amount: 79.99, currency: 'USD' },
            seller: { id: 'ebay-home', name: 'Home Essentials Store', rating: 4.7, reviewCount: 31000 },
            source: 'ebay',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'instant-pot-shopify',
            productId: 'instant-pot-duo-7',
            title: 'Instant Pot Duo 7-in-1 - Kitchen Pro',
            url: 'https://kitchen-provisions.myshopify.com/products/instant-pot-duo-7-in-1',
            price: { amount: 94.99, currency: 'USD' },
            seller: { id: 'kitchen-pro', name: 'Kitchen Provisions', rating: 4.5, reviewCount: 6100 },
            source: 'shopify',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
        ],
        bestOfferId: 'instant-pot-ebay',
        lastSyncedAt,
      },
      {
        id: 'anker-737-power-bank',
        title: 'Anker 737 Power Bank (GaNPrime 24,000mAh)',
        description: '140W two-way fast charging with smart digital display and USB-C PD 3.1 support.',
        category: 'accessories',
        tags: ['power bank', 'portable charger', 'anker'],
        heroImage: 'https://m.media-amazon.com/images/I/61NIl-q7h%2BL._AC_SL1500_.jpg',
        gallery: [
          'https://m.media-amazon.com/images/I/61Zl1epm6uL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61y-cS4iZqL._AC_SL1500_.jpg',
        ],
        offers: [
          {
            id: 'anker-737-amazon',
            productId: 'anker-737-power-bank',
            title: 'Anker 737 Power Bank - Amazon',
            url: 'https://www.amazon.com/dp/B0B1VQ7CKY',
            price: { amount: 139.99, currency: 'USD' },
            seller: { id: 'amazon', name: 'Amazon', rating: 4.8, reviewCount: 42000 },
            source: 'amazon',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'anker-737-ebay',
            productId: 'anker-737-power-bank',
            title: 'Anker 737 Power Bank - eBay',
            url: 'https://www.ebay.com/itm/394232186219',
            price: { amount: 124.99, currency: 'USD' },
            seller: { id: 'ebay-tech', name: 'Tech Deals Outlet', rating: 4.6, reviewCount: 19000 },
            source: 'ebay',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
          {
            id: 'anker-737-shopify',
            productId: 'anker-737-power-bank',
            title: 'Anker 737 Power Bank - Travel Gear',
            url: 'https://travel-gear-shop.myshopify.com/products/anker-737-power-bank',
            price: { amount: 149.99, currency: 'USD' },
            seller: { id: 'travel-gear', name: 'Travel Gear Shop', rating: 4.5, reviewCount: 5100 },
            source: 'shopify',
            availability: 'in_stock',
            updatedAt: lastSyncedAt,
          },
        ],
        bestOfferId: 'anker-737-ebay',
        lastSyncedAt,
      },
    ];

    return catalog;
  }
}
