const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '../src/app');

const remaining = [
  'termeni-si-conditii',
  'politica-cookies',
  'politica-confidentialitate',
  'servicii/telemedicina',
  'servicii/profilaxie-preventie',
  'servicii/ingrijiri-postoperatorii-plagi',
  'servicii/administrare-tratamente',
  'servicii/pachete-planuri-medicale',
  'servicii/consultatii-medicale',
  'servicii/ingrijire-seniori-paliativa',
  'servicii/masaj-terapeutic-relaxare',
  'servicii/monitorizare-diagnostic',
  'servicii/ingrijiri-suport-confort',
  'servicii/servicii-laborator-domiciliu',
];

const redirectTemplate = (route) => `import { redirect } from 'next/navigation';

export default function LegacyRedirect() {
    redirect('/ro/${route}');
}
`;

for (const route of remaining) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, redirectTemplate(route));
    console.log('✓ ' + route);
  }
}
console.log('Done.');
