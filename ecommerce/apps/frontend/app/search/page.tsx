import type { Product } from '@meta-ecommerce/shared';
import { DealCard } from '../../components/DealCard';
import { SearchBar } from '../../components/SearchBar';
import { fetchDeals } from '../../lib/api';

interface SearchPageProps {
  searchParams: { q?: string };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q ?? '';
  const { items } = await fetchDeals(query);

  return (
    <section style={{ padding: '5vw', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', width: '100%' }}>
        <SearchBar initialQuery={query} />
      </div>
      <p style={{ color: '#475569' }}>
        Showing <strong>{items.length}</strong> matches for <strong>{query || 'all products'}</strong>
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {items.map((product: Product, index: number) => (
          <DealCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
