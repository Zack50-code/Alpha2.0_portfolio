import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alpha2.0 — Développeur Fullstack Freelance',
  description: 'Développement d’applications web et logiciels sur mesure. Parlons de votre prochain projet.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr" suppressHydrationWarning><body>{children}</body></html>;
}
