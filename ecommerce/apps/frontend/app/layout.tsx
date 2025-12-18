import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meta Marketplace | Best Deals in One Place',
  description: 'Compare Amazon, eBay, Shopify listings with one click.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
