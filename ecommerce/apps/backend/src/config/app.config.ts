export default () => ({
  app: {
    port: parseInt(process.env.PORT ?? '4000', 10),
    nodeEnv: process.env.NODE_ENV ?? 'development',
  },
  cache: {
    ttlMs: parseInt(process.env.CACHE_TTL_MS ?? '60000', 10),
  },
  integrations: {
    amazonKey: process.env.AMAZON_API_KEY ?? 'mock-amazon-key',
    ebayKey: process.env.EBAY_API_KEY ?? 'mock-ebay-key',
    shopifyKey: process.env.SHOPIFY_API_KEY ?? 'mock-shopify-key',
    concurrency: parseInt(process.env.INTEGRATION_CONCURRENCY ?? '3', 10),
  },
  search: {
    defaultLimit: parseInt(process.env.SEARCH_LIMIT ?? '24', 10),
  },
});
