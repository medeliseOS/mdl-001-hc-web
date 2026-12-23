const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '../src/app');

// All legacy (non-locale) pages that use i18n components and need to redirect
const redirects = [
  // IV Drip pages
  'iv-drip-therapy/all-inclusive',
  'iv-drip-therapy/anti-mahmureala',
  'iv-drip-therapy/boost-de-energie',
  'iv-drip-therapy/calmarea-migrenelor',
  'iv-drip-therapy/deshidratare',
  'iv-drip-therapy/fertility-plus',
  'iv-drip-therapy/frumusete',
  'iv-drip-therapy/gastroenterita',
  'iv-drip-therapy/myers-cocktail',
  'iv-drip-therapy/recuperare',
  'iv-drip-therapy/super-boost-de-imunitate',
  'iv-drip-therapy',
  // Other pages
  'contact',
  'despre-noi',
  'faq',
  'blog',
  'programare',
  'cariera',
];

const redirectTemplate = (route) => `import { redirect } from 'next/navigation';

export default function LegacyRedirect() {
    redirect('/ro/${route}');
}
`;

for (const route of redirects) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, redirectTemplate(route));
    console.log(`✓ ${route}/page.tsx → redirect to /ro/${route}`);
  } else {
    console.log(`✗ ${route}/page.tsx not found, skipping`);
  }
}

// Handle cariera/[slug] separately
const carieraSlugPath = path.join(APP_DIR, 'cariera/[slug]/page.tsx');
if (fs.existsSync(carieraSlugPath)) {
  fs.writeFileSync(carieraSlugPath, `import { redirect } from 'next/navigation';

export default async function LegacyRedirect({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    redirect('/ro/cariera/' + slug);
}
`);
  console.log('✓ cariera/[slug]/page.tsx → redirect');
}

// Handle cariera/[slug]/aplica if it exists
const carieraAplicaPath = path.join(APP_DIR, 'cariera/[slug]/aplica/page.tsx');
if (fs.existsSync(carieraAplicaPath)) {
  fs.writeFileSync(carieraAplicaPath, `import { redirect } from 'next/navigation';

export default async function LegacyRedirect({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    redirect('/ro/cariera/' + slug + '/aplica');
}
`);
  console.log('✓ cariera/[slug]/aplica/page.tsx → redirect');
}

console.log('\nDone! All legacy pages now redirect to /ro/ equivalents.');
