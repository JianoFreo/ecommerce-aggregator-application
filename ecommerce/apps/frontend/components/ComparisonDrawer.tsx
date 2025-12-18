import type { Offer } from '@meta-ecommerce/shared';

export function ComparisonDrawer({ offers = [] }: { offers?: Offer[] }) {
  if (!offers.length) return null;

  return (
    <section
      style={{
        marginTop: '2rem',
        background: 'var(--brand-ink)',
        color: 'white',
        borderRadius: '2rem',
        padding: '1.5rem',
      }}
    >
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0 }}>Compare live offers</h4>
        <span style={{ color: 'var(--brand-mint)' }}>{offers.length} marketplaces</span>
      </header>
      <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
        {offers.map((offer) => (
          <article
            key={offer.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              borderRadius: '1rem',
              background: 'rgba(255,255,255,0.05)',
            }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{offer.title}</div>
              <small style={{ color: '#cbd5f5' }}>{offer.source.toUpperCase()}</small>
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>${offer.price.amount.toFixed(2)}</div>
            <a
              href={offer.url}
              target="_blank"
              rel="noreferrer"
              style={{
                color: 'var(--brand-coral)',
                textDecoration: 'none',
                fontWeight: 600,
                justifySelf: 'end',
              }}
            >
              View ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
