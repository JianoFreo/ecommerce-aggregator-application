import type { Product } from '@meta-ecommerce/shared';
import { SearchBar } from '../components/SearchBar';
import { DealCard } from '../components/DealCard';
import { fetchDeals } from '../lib/api';

export default async function LandingPage() {
  const { items } = await fetchDeals();
  const featured = items.slice(0, 6);

  return (
    <section style={{ padding: '5vw', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <header style={{ textAlign: 'center' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: 6, color: '#94a3b8' }}>Meta Marketplace</p>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,4rem)', margin: '1rem 0' }}>
          Compare Amazon, eBay & Shopify offers instantly.
        </h1>
        <p style={{ color: '#475569', maxWidth: '640px', margin: '0 auto' }}>
          Multi-channel deal intelligence with live pricing, shipping speeds, and seller reputation —
          all in one search.
        </p>
      </header>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <SearchBar />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {featured.map((product: Product, index: number) => (
          <DealCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
