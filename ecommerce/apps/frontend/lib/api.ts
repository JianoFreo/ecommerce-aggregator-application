import type { Offer, Product, SearchResponse } from '@meta-ecommerce/shared';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:4000/api';

async function handle<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error('Network error');
  }
  return response.json();
}

function fallbackOffers(productId: string, label: string): Offer[] {
  return [
    {
      id: `${productId}-amazon`,
      productId,
      title: `${label} via Amazon`,
      url: 'https://example.com/deal',
      price: { amount: 129.99, currency: 'USD' },
      seller: {
        id: 'amazon-seller',
        name: 'Amazon Prime',
        rating: 4.8,
        reviewCount: 4280,
      },
      source: 'amazon',
      availability: 'in_stock',
      updatedAt: new Date().toISOString(),
    },
  ];
}

function fallbackProducts(query?: string, count = 3): Product[] {
  const label = query && query.trim().length ? query : 'Smart Gadget';
  return Array.from({ length: count }).map((_, index) => {
    const productId = `fallback-${index + 1}`;
    return {
      id: productId,
      title: `${label} Deal #${index + 1}`,
      description: 'Live marketplace data coming soon. This is a placeholder snapshot.',
      category: 'electronics',
      tags: ['preview', 'mock'],
      offers: fallbackOffers(productId, label),
      lastSyncedAt: new Date().toISOString(),
    } as Product;
  });
}

function fallbackSearchResponse(query?: string): SearchResponse {
  const items = fallbackProducts(query);
  return {
    items,
    total: items.length,
    nextCursor: null,
  };
}

function fallbackProduct(id: string): Product {
  const [product] = fallbackProducts(id, 1);
  return {
    ...product,
    id,
    title: `${product.title} (${id})`,
  };
}

export async function fetchDeals(query?: string) {
  const url = new URL(`${API_BASE}/search`);
  if (query) url.searchParams.set('q', query);
  try {
    const res = await fetch(url.toString(), { next: { revalidate: 30 } });
    return await handle<SearchResponse>(res);
  } catch (error) {
    console.warn('Falling back to mock search results', error);
    return fallbackSearchResponse(query);
  }
}

export async function fetchProduct(id: string) {
  try {
    const res = await fetch(`${API_BASE}/products/${id}`, { next: { revalidate: 60 } });
    return await handle<Product>(res);
  } catch (error) {
    console.warn(`Falling back to mock product for ${id}`, error);
    return fallbackProduct(id);
  }
}
