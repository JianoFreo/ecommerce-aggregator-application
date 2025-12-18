import { z } from 'zod';

export const integrationSourceSchema = z.enum(['amazon', 'ebay', 'shopify']);

export const moneySchema = z.object({
  amount: z.number().nonnegative(),
  currency: z.string().length(3),
});

export const sellerSchema = z.object({
  id: z.string(),
  name: z.string(),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().nonnegative(),
});

export const offerSchema = z.object({
  id: z.string(),
  productId: z.string(),
  title: z.string(),
  url: z.string().url(),
  imageUrl: z.string().url().optional(),
  price: moneySchema,
  shippingCost: moneySchema.optional(),
  seller: sellerSchema,
  source: integrationSourceSchema,
  availability: z.enum(['in_stock', 'out_of_stock', 'preorder']),
  deliveryEstimateDays: z.number().int().positive().optional(),
  score: z.number().optional(),
  updatedAt: z.string(),
});

export const productSchema = z.object({
  id: z.string(),
  externalIds: z.record(z.string()).optional(),
  title: z.string(),
  description: z.string().optional(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  specs: z.record(z.string()).optional(),
  heroImage: z.string().url().optional(),
  gallery: z.array(z.string().url()).optional(),
  offers: z.array(offerSchema),
  bestOfferId: z.string().optional(),
  aggregatedScore: z.number().optional(),
  lastSyncedAt: z.string(),
});

export const comparisonResultSchema = z.object({
  product: productSchema,
  topOffers: z.array(offerSchema),
  savingsPercentage: z.number().optional(),
});

export const searchFiltersSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().nonnegative().optional(),
  sources: z.array(integrationSourceSchema).optional(),
  limit: z.number().int().default(24),
  cursor: z.string().optional(),
});

export const searchResponseSchema = z.object({
  items: z.array(productSchema),
  total: z.number().nonnegative(),
  nextCursor: z.string().nullable(),
});

export type IntegrationSource = z.infer<typeof integrationSourceSchema>;
export type Money = z.infer<typeof moneySchema>;
export type Seller = z.infer<typeof sellerSchema>;
export type Offer = z.infer<typeof offerSchema>;
export type Product = z.infer<typeof productSchema>;
export type SearchFilters = z.infer<typeof searchFiltersSchema>;
export type SearchResponse = z.infer<typeof searchResponseSchema>;
export type ComparisonResult = z.infer<typeof comparisonResultSchema>;
