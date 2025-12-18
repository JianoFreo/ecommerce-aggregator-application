import { fetchProduct } from '../../../lib/api';
import { ComparisonDrawer } from '../../../components/ComparisonDrawer';

interface ProductPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await fetchProduct(params.id);

  return (
    <article style={{ padding: '5vw', maxWidth: '960px', margin: '0 auto' }}>
      <p style={{ color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 4 }}>{product.category}</p>
      <h1 style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', marginBottom: '1rem' }}>{product.title}</h1>
      <p style={{ color: '#475569', maxWidth: '720px' }}>{product.description ?? 'Unified spec summary coming soon.'}</p>
      <ComparisonDrawer offers={product.offers} />
    </article>
  );
}
