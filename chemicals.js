const coreChemicals = [
  { name: 'Urea', category: 'N Macro', n: 46, p: 0, k: 0, micros: '', solubility: 1080, sprayMax: 10, purityMin: 98, tags: ['inorganic'] },
  { name: 'Ammonium Nitrate', category: 'N Macro', n: 34, p: 0, k: 0, micros: '', solubility: 1920, sprayMax: 8, purityMin: 98, tags: ['inorganic'] },
  { name: 'Calcium Nitrate', category: 'N Macro', n: 15.5, p: 0, k: 0, micros: 'Ca 19', solubility: 1210, sprayMax: 12, purityMin: 98, tags: ['inorganic'] },
  { name: 'Potassium Nitrate', category: 'NK Macro', n: 13, p: 0, k: 46, micros: '', solubility: 316, sprayMax: 10, purityMin: 98, tags: ['inorganic'] },
  { name: 'Mono Ammonium Phosphate (MAP)', category: 'NP Macro', n: 12, p: 61, k: 0, micros: '', solubility: 370, sprayMax: 6, purityMin: 98, tags: ['inorganic'] },
  { name: 'Di Ammonium Phosphate (DAP)', category: 'NP Macro', n: 18, p: 46, k: 0, micros: '', solubility: 588, sprayMax: 8, purityMin: 98, tags: ['inorganic'] },
  { name: 'Mono Potassium Phosphate (MKP)', category: 'PK Macro', n: 0, p: 52, k: 34, micros: '', solubility: 230, sprayMax: 8, purityMin: 98, tags: ['inorganic'] },
  { name: 'Potassium Sulfate', category: 'K Macro', n: 0, p: 0, k: 50, micros: 'S 18', solubility: 120, sprayMax: 5, purityMin: 98, tags: ['inorganic'] },
  { name: 'Magnesium Sulfate', category: 'Secondary Macro', n: 0, p: 0, k: 0, micros: 'Mg 9.8, S 13', solubility: 710, sprayMax: 10, purityMin: 98, tags: ['inorganic'] },
  { name: 'Calcium Chloride', category: 'Secondary Macro', n: 0, p: 0, k: 0, micros: 'Ca 27', solubility: 740, sprayMax: 4, purityMin: 98, tags: ['inorganic'] },
  { name: 'Boric Acid', category: 'Micro', n: 0, p: 0, k: 0, micros: 'B 17', solubility: 57, sprayMax: 2, purityMin: 98, tags: ['inorganic'] },
  { name: 'Zinc Sulfate', category: 'Micro', n: 0, p: 0, k: 0, micros: 'Zn 33', solubility: 960, sprayMax: 2, purityMin: 98, tags: ['inorganic'] },
  { name: 'Ferrous Sulfate', category: 'Micro', n: 0, p: 0, k: 0, micros: 'Fe 19', solubility: 156, sprayMax: 3, purityMin: 98, tags: ['inorganic'] },
  { name: 'Manganese Sulfate', category: 'Micro', n: 0, p: 0, k: 0, micros: 'Mn 31', solubility: 520, sprayMax: 2, purityMin: 98, tags: ['inorganic'] },
  { name: 'Copper Sulfate', category: 'Micro', n: 0, p: 0, k: 0, micros: 'Cu 25', solubility: 320, sprayMax: 1, purityMin: 98, tags: ['inorganic'] },
  { name: 'Sodium Molybdate', category: 'Micro', n: 0, p: 0, k: 0, micros: 'Mo 39', solubility: 840, sprayMax: 0.5, purityMin: 98, tags: ['inorganic'] },
  { name: 'Fe-EDTA', category: 'Chelated Micro', n: 0, p: 0, k: 0, micros: 'Fe 13', solubility: 120, sprayMax: 2, purityMin: 98, tags: ['inorganic'] },
  { name: 'Zn-EDTA', category: 'Chelated Micro', n: 0, p: 0, k: 0, micros: 'Zn 12', solubility: 100, sprayMax: 1, purityMin: 98, tags: ['inorganic'] },
  { name: 'Humic Acid (WS)', category: 'Organic Acid / Biostimulant', n: 0, p: 0, k: 8, micros: 'Organic C', solubility: 250, sprayMax: 3, purityMin: 98, tags: ['organic'] },
  { name: 'Fulvic Acid (WS)', category: 'Organic Acid / Biostimulant', n: 0, p: 0, k: 2, micros: 'Organic C', solubility: 950, sprayMax: 3, purityMin: 98, tags: ['organic'] },
  { name: 'Seaweed Extract', category: 'Organic Biostimulant', n: 1, p: 0, k: 16, micros: 'Natural hormones', solubility: 1000, sprayMax: 4, purityMin: 98, tags: ['organic'] },
  { name: 'Amino Acid 80%', category: 'Organic Biostimulant', n: 12, p: 0, k: 0, micros: 'Amino N', solubility: 1000, sprayMax: 4, purityMin: 98, tags: ['organic'] },
  { name: 'Gibberellic Acid (GA3)', category: 'PGR', n: 0, p: 0, k: 0, micros: 'PGR', solubility: 5, sprayMax: 0.05, purityMin: 98, tags: ['pgr'] },
  { name: 'NAA', category: 'PGR', n: 0, p: 0, k: 0, micros: 'PGR', solubility: 1, sprayMax: 0.02, purityMin: 98, tags: ['pgr'] },
  { name: 'IBA', category: 'PGR', n: 0, p: 0, k: 0, micros: 'PGR', solubility: 0.5, sprayMax: 0.02, purityMin: 98, tags: ['pgr'] },
  { name: 'Triacontanol', category: 'PGR', n: 0, p: 0, k: 0, micros: 'PGR', solubility: 0.1, sprayMax: 0.005, purityMin: 98, tags: ['pgr'] }
];

const templateFamilies = [
  ['Chelated Iron Variant', 'Chelated Micro', 0, 0, 0, 'Fe 6-14', 150, 2, 'inorganic'],
  ['Chelated Zinc Variant', 'Chelated Micro', 0, 0, 0, 'Zn 6-14', 130, 1, 'inorganic'],
  ['Chelated Manganese Variant', 'Chelated Micro', 0, 0, 0, 'Mn 6-13', 120, 1, 'inorganic'],
  ['Water Soluble NPK Grade', 'NPK Blend', 19, 19, 19, 'Variable', 1000, 10, 'inorganic'],
  ['Water Soluble NPK High-K', 'NPK Blend', 13, 5, 45, 'Variable', 950, 10, 'inorganic'],
  ['Water Soluble NPK High-P', 'NPK Blend', 12, 61, 0, 'Variable', 900, 8, 'inorganic'],
  ['Organic Carbon Blend', 'Organic Biostimulant', 2, 1, 4, 'Organic C', 1000, 4, 'organic'],
  ['Micro Nutrient Mixture', 'Micro Mix', 0, 0, 0, 'Fe/Zn/Mn/B/Cu/Mo', 500, 2, 'inorganic'],
  ['Hydroponic A Component', 'Hydroponic', 10, 5, 20, 'Ca/Mg/Micros', 900, 0, 'inorganic'],
  ['Hydroponic B Component', 'Hydroponic', 8, 20, 12, 'S/Micros', 900, 0, 'inorganic']
];

const chemicalDatabase = [...coreChemicals];
for (let i = 1; i <= 10; i += 1) {
  templateFamilies.forEach((f) => {
    chemicalDatabase.push({
      name: `${f[0]} ${i}`,
      category: f[1],
      n: f[2],
      p: f[3],
      k: f[4],
      micros: f[5],
      solubility: Math.max(1, f[6] - i * 3),
      sprayMax: f[7],
      purityMin: 98,
      tags: [f[8]]
    });
  });
}

const compatibilityRules = [
  {
    id: 'ca-sulfate',
    name: 'Calcium + Sulfate',
    when: (a, b) => /calcium/i.test(a.name) && /sulfate/i.test(b.name) || /calcium/i.test(b.name) && /sulfate/i.test(a.name),
    level: 'high',
    message: 'Risk of precipitation (gypsum). Keep in separate tanks (A/B tank).'
  },
  {
    id: 'ca-phosphate',
    name: 'Calcium + Phosphate',
    when: (a, b) => /calcium/i.test(a.name) && /(phosphate|map|dap|mkp)/i.test(b.name) || /calcium/i.test(b.name) && /(phosphate|map|dap|mkp)/i.test(a.name),
    level: 'high',
    message: 'Calcium phosphate precipitation risk. Do not mix in concentrated stock.'
  },
  {
    id: 'copper-organic',
    name: 'Copper + Organic Acid',
    when: (a, b) => /copper/i.test(a.name) && /(humic|fulvic|amino)/i.test(b.name) || /copper/i.test(b.name) && /(humic|fulvic|amino)/i.test(a.name),
    level: 'medium',
    message: 'Possible phytotoxicity. Do jar test and lower dose.'
  },
  {
    id: 'pgr-heavy-salt',
    name: 'PGR + heavy salt',
    when: (a, b) => a.tags.includes('pgr') && (b.n + b.p + b.k > 40) || b.tags.includes('pgr') && (a.n + a.p + a.k > 40),
    level: 'medium',
    message: 'High salt may reduce PGR efficacy and increase burn risk.'
  }
];

const cropProfiles = {
  Rice: { n: 120, p: 60, k: 60, sprayDose: 2 },
  Wheat: { n: 100, p: 50, k: 40, sprayDose: 2 },
  Maize: { n: 150, p: 75, k: 60, sprayDose: 2 },
  Cotton: { n: 100, p: 50, k: 50, sprayDose: 2 },
  Tomato: { n: 120, p: 80, k: 150, sprayDose: 3 },
  Chilli: { n: 100, p: 60, k: 120, sprayDose: 3 },
  Banana: { n: 200, p: 60, k: 250, sprayDose: 3 },
  Grapes: { n: 80, p: 60, k: 150, sprayDose: 3 },
  Mango: { n: 60, p: 30, k: 80, sprayDose: 2 },
  Citrus: { n: 90, p: 45, k: 90, sprayDose: 2 },
  Onion: { n: 80, p: 40, k: 60, sprayDose: 2 },
  Potato: { n: 120, p: 80, k: 120, sprayDose: 2 },
  Cucumber: { n: 100, p: 60, k: 150, sprayDose: 3 },
  Lettuce: { n: 90, p: 40, k: 90, sprayDose: 2 }
};
