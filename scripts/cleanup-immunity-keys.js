const fs = require('fs');

const langs = ['ro', 'en', 'fr', 'de', 'zh'];

// Updated FAQ sa5 text (11 products, no separate "Immunity Boost")
const sa5 = {
  ro: '11 formule: Boost de Energie, Super Boost de Imunitate, Anti-Mahmureală, Recuperare, Frumusețe, Myers Cocktail, All-Inclusive, Deshidratare, Calmarea Migrenelor, Gastroenterită și Fertility Plus.',
  en: '11 formulas: Energy Boost, Super Immune Boost, Anti-Hangover, Recovery, Beauty, Myers Cocktail, All-Inclusive, Dehydration, Migraine Relief, Gastroenteritis and Fertility Plus.',
  fr: "11 formules : Boost d'Énergie, Super Boost Immunitaire, Anti-Gueule de Bois, Récupération, Beauté, Myers Cocktail, All-Inclusive, Déshydratation, Soulagement Migraines, Gastro-entérite et Fertilité Plus.",
  de: '11 Formeln: Energie-Boost, Super Immun-Boost, Anti-Kater, Erholung, Schönheit, Myers Cocktail, All-Inclusive, Dehydrierung, Migräne-Linderung, Gastroenteritis und Fertilität Plus.',
  zh: '11种配方：能量增强、超级免疫增强、解酒、恢复、美容、迈尔斯鸡尾酒、全包式、脱水治疗、偏头痛缓解、肠胃炎和生育力+。'
};

for (const lang of langs) {
  const file = 'messages/' + lang + '.json';
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  
  // Remove old "immunity" and "immunitySub" mega menu keys
  if (json.megaMenu && json.megaMenu.ivDrip) {
    delete json.megaMenu.ivDrip.immunity;
    delete json.megaMenu.ivDrip.immunitySub;
  }
  
  // Update FAQ sa5
  if (json.faqPage) {
    json.faqPage.sa5 = sa5[lang];
  }
  
  fs.writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
}
console.log('Cleaned immunity menu keys + updated FAQ for all 5 languages');
