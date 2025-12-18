"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SearchBar({ initialQuery = '' }: { initialQuery?: string }) {
  const [value, setValue] = useState(initialQuery);
  const router = useRouter();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (value) params.set('q', value);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submit}
      style={{
        display: 'flex',
        gap: '0.5rem',
        background: 'white',
        borderRadius: '999px',
        padding: '0.5rem 0.75rem',
        boxShadow: '0 10px 25px rgba(15, 23, 42, 0.15)',
      }}
    >
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search gadgets, brands, SKUs..."
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          fontSize: '1rem',
        }}
      />
      <button
        type="submit"
        style={{
          border: 'none',
          background: 'var(--brand-coral)',
          color: 'white',
          borderRadius: '999px',
          padding: '0.5rem 1.25rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Hunt Deals
      </button>
    </form>
  );
}
