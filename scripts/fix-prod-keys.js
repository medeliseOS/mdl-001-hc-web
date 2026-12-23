const fs = require('fs');

// New correct order (11 products, matching THERAPY_STATIC):
// 1=Dehydration, 2=Energy, 3=Hangover, 4=Recovery, 5=Fertility,
// 6=Super Immune, 7=Beauty, 8=Myers, 9=Migraine, 10=All-Inclusive, 11=Gastro

const newProdKeys = {
  ro: {
    prod1Name: 'Deshidratare', prod1Desc: 'Rehidratare rapidă', prod1Alt: 'Deshidratare IV Medelise',
    prod2Name: 'Boost de Energie', prod2Desc: 'Vitalitate instantanee', prod2Alt: 'Boost de Energie IV',
    prod3Name: 'Anti-Mahmureală', prod3Desc: 'Ameliorare greață și cefalee', prod3Alt: 'Anti-Mahmureală IV',
    prod4Name: 'Recuperare', prod4Desc: 'Recuperare accelerată', prod4Alt: 'Recuperare IV',
    prod5Name: 'Fertility+', prod5Desc: 'Optimizare celulară', prod5Alt: 'Fertility+ IV',
    prod6Name: 'Super Boost de Imunitate', prod6Desc: 'Protecție imunitară avansată', prod6Alt: 'Super Boost Imunitate IV',
    prod7Name: 'Frumusețe', prod7Desc: 'Regenerare celulară', prod7Alt: 'Frumusețe IV',
    prod8Name: 'Myers Cocktail', prod8Desc: 'Complex vitaminic complet', prod8Alt: 'Myers Cocktail IV',
    prod9Name: 'Calmarea Migrenelor', prod9Desc: 'Relaxare neurovasculară', prod9Alt: 'Calmare Migrene IV',
    prod10Name: 'All-Inclusive', prod10Desc: 'Suport complet', prod10Alt: 'All-Inclusive IV',
    prod11Name: 'Gastroenterită', prod11Desc: 'Hidratare corectivă', prod11Alt: 'Gastroenterită IV',
  },
  en: {
    prod1Name: 'Dehydration', prod1Desc: 'Rapid rehydration', prod1Alt: 'Dehydration IV Medelise',
    prod2Name: 'Energy Boost', prod2Desc: 'Instant vitality', prod2Alt: 'Energy Boost IV',
    prod3Name: 'Anti-Hangover', prod3Desc: 'Nausea and headache relief', prod3Alt: 'Anti-Hangover IV',
    prod4Name: 'Recovery', prod4Desc: 'Accelerated recovery', prod4Alt: 'Recovery IV',
    prod5Name: 'Fertility+', prod5Desc: 'Cellular optimization', prod5Alt: 'Fertility+ IV',
    prod6Name: 'Super Immune Boost', prod6Desc: 'Advanced immune protection', prod6Alt: 'Super Immune Boost IV',
    prod7Name: 'Beauty', prod7Desc: 'Cellular regeneration', prod7Alt: 'Beauty IV',
    prod8Name: 'Myers Cocktail', prod8Desc: 'Complete vitamin complex', prod8Alt: 'Myers Cocktail IV',
    prod9Name: 'Migraine Relief', prod9Desc: 'Neurovascular relaxation', prod9Alt: 'Migraine Relief IV',
    prod10Name: 'All-Inclusive', prod10Desc: 'Complete support', prod10Alt: 'All-Inclusive IV',
    prod11Name: 'Gastroenteritis', prod11Desc: 'Corrective hydration', prod11Alt: 'Gastroenteritis IV',
  },
  fr: {
    prod1Name: 'Déshydratation', prod1Desc: 'Réhydratation rapide', prod1Alt: 'Déshydratation IV Medelise',
    prod2Name: "Boost d'Énergie", prod2Desc: 'Vitalité instantanée', prod2Alt: "Boost d'Énergie IV",
    prod3Name: 'Anti-Gueule de Bois', prod3Desc: 'Soulagement nausées et céphalées', prod3Alt: 'Anti-Gueule de Bois IV',
    prod4Name: 'Récupération', prod4Desc: 'Récupération accélérée', prod4Alt: 'Récupération IV',
    prod5Name: 'Fertilité+', prod5Desc: 'Optimisation cellulaire', prod5Alt: 'Fertilité+ IV',
    prod6Name: 'Super Boost Immunitaire', prod6Desc: 'Protection immunitaire avancée', prod6Alt: 'Super Boost Immunitaire IV',
    prod7Name: 'Beauté', prod7Desc: 'Régénération cellulaire', prod7Alt: 'Beauté IV',
    prod8Name: 'Myers Cocktail', prod8Desc: 'Complexe vitaminique complet', prod8Alt: 'Myers Cocktail IV',
    prod9Name: 'Soulagement Migraines', prod9Desc: 'Relaxation neurovasculaire', prod9Alt: 'Soulagement Migraines IV',
    prod10Name: 'All-Inclusive', prod10Desc: 'Soutien complet', prod10Alt: 'All-Inclusive IV',
    prod11Name: 'Gastro-entérite', prod11Desc: 'Hydratation corrective', prod11Alt: 'Gastro-entérite IV',
  },
  de: {
    prod1Name: 'Dehydrierung', prod1Desc: 'Schnelle Rehydrierung', prod1Alt: 'Dehydrierung IV Medelise',
    prod2Name: 'Energie-Boost', prod2Desc: 'Sofortige Vitalität', prod2Alt: 'Energie-Boost IV',
    prod3Name: 'Anti-Kater', prod3Desc: 'Übelkeit- und Kopfschmerzlinderung', prod3Alt: 'Anti-Kater IV',
    prod4Name: 'Erholung', prod4Desc: 'Beschleunigte Erholung', prod4Alt: 'Erholung IV',
    prod5Name: 'Fertilität+', prod5Desc: 'Zelluläre Optimierung', prod5Alt: 'Fertilität+ IV',
    prod6Name: 'Super Immun-Boost', prod6Desc: 'Fortschrittlicher Immunschutz', prod6Alt: 'Super Immun-Boost IV',
    prod7Name: 'Schönheit', prod7Desc: 'Zelluläre Regeneration', prod7Alt: 'Schönheit IV',
    prod8Name: 'Myers Cocktail', prod8Desc: 'Vollständiger Vitaminkomplex', prod8Alt: 'Myers Cocktail IV',
    prod9Name: 'Migräne-Linderung', prod9Desc: 'Neurovaskuläre Entspannung', prod9Alt: 'Migräne-Linderung IV',
    prod10Name: 'All-Inclusive', prod10Desc: 'Vollständige Unterstützung', prod10Alt: 'All-Inclusive IV',
    prod11Name: 'Gastroenteritis', prod11Desc: 'Korrigierende Hydratation', prod11Alt: 'Gastroenteritis IV',
  },
  zh: {
    prod1Name: '脱水治疗', prod1Desc: '快速补水', prod1Alt: '脱水IV治疗 Medelise',
    prod2Name: '能量增强', prod2Desc: '即时活力', prod2Alt: '能量增强IV',
    prod3Name: '解酒', prod3Desc: '缓解恶心和头痛', prod3Alt: '解酒IV',
    prod4Name: '恢复', prod4Desc: '加速恢复', prod4Alt: '恢复IV',
    prod5Name: '生育力+', prod5Desc: '细胞优化', prod5Alt: '生育力+IV',
    prod6Name: '超级免疫增强', prod6Desc: '先进免疫保护', prod6Alt: '超级免疫增强IV',
    prod7Name: '美容', prod7Desc: '细胞再生', prod7Alt: '美容IV',
    prod8Name: '迈尔斯鸡尾酒', prod8Desc: '完整维生素复合', prod8Alt: '迈尔斯鸡尾酒IV',
    prod9Name: '偏头痛缓解', prod9Desc: '神经血管放松', prod9Alt: '偏头痛缓解IV',
    prod10Name: '全包式', prod10Desc: '全面支持', prod10Alt: '全包式IV',
    prod11Name: '肠胃炎', prod11Desc: '纠正性补液', prod11Alt: '肠胃炎IV',
  }
};

for (const [lang, keys] of Object.entries(newProdKeys)) {
  const file = 'messages/' + lang + '.json';
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  
  // Remove old prod12* keys (no longer needed, only 11 products)
  delete json.ivDrip.prod12Name;
  delete json.ivDrip.prod12Desc;
  delete json.ivDrip.prod12Alt;
  
  // Overwrite prod1-11 with correct mapping
  Object.assign(json.ivDrip, keys);
  
  fs.writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
}
console.log('Product card keys re-indexed for all 5 languages (11 products)');
