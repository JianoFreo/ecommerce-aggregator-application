"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchResponseSchema = exports.searchFiltersSchema = exports.comparisonResultSchema = exports.productSchema = exports.offerSchema = exports.sellerSchema = exports.moneySchema = exports.integrationSourceSchema = void 0;
const zod_1 = require("zod");
exports.integrationSourceSchema = zod_1.z.enum(['amazon', 'ebay', 'shopify']);
exports.moneySchema = zod_1.z.object({
    amount: zod_1.z.number().nonnegative(),
    currency: zod_1.z.string().length(3),
});
exports.sellerSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    rating: zod_1.z.number().min(0).max(5),
    reviewCount: zod_1.z.number().nonnegative(),
});
exports.offerSchema = zod_1.z.object({
    id: zod_1.z.string(),
    productId: zod_1.z.string(),
    title: zod_1.z.string(),
    url: zod_1.z.string().url(),
    imageUrl: zod_1.z.string().url().optional(),
    price: exports.moneySchema,
    shippingCost: exports.moneySchema.optional(),
    seller: exports.sellerSchema,
    source: exports.integrationSourceSchema,
    availability: zod_1.z.enum(['in_stock', 'out_of_stock', 'preorder']),
    deliveryEstimateDays: zod_1.z.number().int().positive().optional(),
    score: zod_1.z.number().optional(),
    updatedAt: zod_1.z.string(),
});
exports.productSchema = zod_1.z.object({
    id: zod_1.z.string(),
    externalIds: zod_1.z.record(zod_1.z.string()).optional(),
    title: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    category: zod_1.z.string(),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    specs: zod_1.z.record(zod_1.z.string()).optional(),
    heroImage: zod_1.z.string().url().optional(),
    gallery: zod_1.z.array(zod_1.z.string().url()).optional(),
    offers: zod_1.z.array(exports.offerSchema),
    bestOfferId: zod_1.z.string().optional(),
    aggregatedScore: zod_1.z.number().optional(),
    lastSyncedAt: zod_1.z.string(),
});
exports.comparisonResultSchema = zod_1.z.object({
    product: exports.productSchema,
    topOffers: zod_1.z.array(exports.offerSchema),
    savingsPercentage: zod_1.z.number().optional(),
});
exports.searchFiltersSchema = zod_1.z.object({
    q: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
    minPrice: zod_1.z.number().nonnegative().optional(),
    maxPrice: zod_1.z.number().nonnegative().optional(),
    sources: zod_1.z.array(exports.integrationSourceSchema).optional(),
    limit: zod_1.z.number().int().default(24),
    cursor: zod_1.z.string().optional(),
});
exports.searchResponseSchema = zod_1.z.object({
    items: zod_1.z.array(exports.productSchema),
    total: zod_1.z.number().nonnegative(),
    nextCursor: zod_1.z.string().nullable(),
});
