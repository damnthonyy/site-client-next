// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Site Next.js',
  description: 'Site client avec intégration Osmow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

