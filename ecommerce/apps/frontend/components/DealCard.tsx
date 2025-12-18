'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@meta-ecommerce/shared';

export function DealCard({ product, index }: { product: Product; index: number }) {
  const bestOffer = product.offers?.[0];

  return (
    <motion.article
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        borderRadius: '1.5rem',
        padding: '1.5rem',
        background: 'rgba(255,255,255,0.9)',
        boxShadow: '0 20px 45px rgba(15,23,42,0.15)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
    >
      <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 2, color: '#94a3b8' }}>
        {product.category}
      </div>
      <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{product.title}</h3>
      <p style={{ color: '#475569' }}>{product.description ?? 'Aggregated from top marketplaces.'}</p>
      {bestOffer && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              ${bestOffer.price.amount.toFixed(2)}
            </span>
            <span style={{ marginLeft: '0.25rem', color: '#94a3b8' }}>{bestOffer.source}</span>
          </div>
          <Link
            href={`/products/${product.id}`}
            style={{ color: 'var(--brand-mint)', fontWeight: 600, textDecoration: 'none' }}
          >
            Compare ↗
          </Link>
        </div>
      )}
    </motion.article>
  );
}
