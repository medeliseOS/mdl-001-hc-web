import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Medelise — Servicii Medicale Premium',
    short_name: 'Medelise',
    description: 'Servicii medicale premium — programare online',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#10B981',
    icons: [
      { src: '/brand-medelise/md-logo-icon-indigo.webp', sizes: '192x192', type: 'image/webp' },
      { src: '/brand-medelise/md-logo-icon-indigo.webp', sizes: '512x512', type: 'image/webp' },
    ],
  };
}
