export const ancestryData = {
  lebanese: [
    { label: 'Levantine Neolithic', value: 52, color: '#C9A84C', description: 'Direct Canaanite/Neolithic Levantine ancestry — the oldest layer, dating to first farmers of the Fertile Crescent ~10,000 BCE' },
    { label: 'Chalcolithic Iranian', value: 25, color: '#9B4DBB', description: 'Bronze Age ancestry from eastern Fertile Crescent populations that spread westward ~4,000–3,000 BCE' },
    { label: 'Bronze Age Steppe', value: 8, color: '#8A6F2E', description: 'Eurasian steppe ancestry (Yamnaya-related) that arrived ~1,200 BCE, possibly via Sea Peoples or Iron Age migrations' },
    { label: 'North African', value: 5, color: '#5C8A6E', description: 'Minor North African component from prehistoric and historic Mediterranean exchange' },
    { label: 'Other/Recent', value: 10, color: '#4A6080', description: 'Composite of minor contributions from Crusader, Ottoman, and other historical-era gene flow' },
  ],
  saudi: [
    { label: 'Arabian Neolithic', value: 45, color: '#C9A84C', description: 'Native Arabian Peninsula ancestry from Neolithic inhabitants' },
    { label: 'Levantine/Iranian', value: 20, color: '#9B4DBB', description: 'Shared Fertile Crescent ancestry via ancient trade and migration' },
    { label: 'East African', value: 18, color: '#5C8A6E', description: 'East African ancestry via Indian Ocean trade and historical migration' },
    { label: 'South Asian', value: 10, color: '#8A6F2E', description: 'South Asian component absent in Levantine populations' },
    { label: 'Other', value: 7, color: '#4A6080', description: 'Various minor components' },
  ],
  cypriot: [
    { label: 'Levantine Neolithic', value: 55, color: '#C9A84C', description: 'Strong Neolithic Levantine farmer ancestry — Cyprus was settled from the Levantine coast ~9,000 BCE' },
    { label: 'Chalcolithic Iranian', value: 20, color: '#9B4DBB', description: 'Bronze Age Fertile Crescent ancestry shared with Lebanese' },
    { label: 'Bronze Age Steppe', value: 12, color: '#8A6F2E', description: 'European steppe ancestry from Bronze Age Mediterranean migrations' },
    { label: 'Other', value: 13, color: '#4A6080', description: 'Various Mediterranean components' },
  ],
  greek: [
    { label: 'Levantine/Anatolian Neolithic', value: 44, color: '#C9A84C', description: 'Neolithic farmer ancestry from Anatolia/Levant — the first farmers of Europe' },
    { label: 'Bronze Age Steppe', value: 28, color: '#8A6F2E', description: 'Yamnaya/steppe ancestry from Bronze Age migrations — higher in Greeks than Lebanese' },
    { label: 'Chalcolithic Iranian', value: 15, color: '#9B4DBB', description: 'Fertile Crescent Bronze Age component' },
    { label: 'Other', value: 13, color: '#4A6080', description: 'Various Mediterranean components' },
  ],
  sardinian: [
    { label: 'Levantine/Anatolian Neolithic', value: 62, color: '#C9A84C', description: 'Sardinians are Europe\'s best-preserved Neolithic farmers — very high Levantine ancestry, explaining genetic similarity to Lebanese' },
    { label: 'Bronze Age Steppe', value: 8, color: '#8A6F2E', description: 'Minimal steppe ancestry — Sardinia was largely bypassed by Bronze Age steppe migrations' },
    { label: 'Chalcolithic Iranian', value: 18, color: '#9B4DBB', description: 'Shared Bronze Age Fertile Crescent component' },
    { label: 'Other', value: 12, color: '#4A6080', description: 'Various European components' },
  ],
};

export const pcaData = [
  // Lebanese
  ...Array.from({ length: 40 }, (_, i) => ({
    x: -0.4 + (Math.sin(i * 2.3) * 0.08),
    y: 0.2 + (Math.cos(i * 1.7) * 0.06),
    population: 'Lebanese', color: '#C9A84C', size: 5,
  })),
  // Cypriots
  ...Array.from({ length: 30 }, (_, i) => ({
    x: -0.45 + (Math.sin(i * 3.1) * 0.07),
    y: 0.18 + (Math.cos(i * 2.4) * 0.07),
    population: 'Cypriot', color: '#9B4DBB', size: 5,
  })),
  // Greeks
  ...Array.from({ length: 35 }, (_, i) => ({
    x: -0.52 + (Math.sin(i * 1.8) * 0.09),
    y: 0.05 + (Math.cos(i * 2.9) * 0.09),
    population: 'Greek', color: '#5C8A6E', size: 5,
  })),
  // Sardinians
  ...Array.from({ length: 28 }, (_, i) => ({
    x: -0.62 + (Math.sin(i * 2.7) * 0.06),
    y: -0.02 + (Math.cos(i * 3.3) * 0.07),
    population: 'Sardinian', color: '#7EB5C8', size: 5,
  })),
  // Ancient Canaanites
  ...Array.from({ length: 5 }, (_, i) => ({
    x: -0.38 + (Math.sin(i * 4.0) * 0.03),
    y: 0.22 + (Math.cos(i * 3.2) * 0.03),
    population: 'Ancient Canaanite', color: '#E8C96A', size: 9,
  })),
  // Saudis
  ...Array.from({ length: 30 }, (_, i) => ({
    x: 0.25 + (Math.sin(i * 2.1) * 0.1),
    y: 0.35 + (Math.cos(i * 1.5) * 0.1),
    population: 'Saudi', color: '#CC4444', size: 5,
  })),
  // Yemenis
  ...Array.from({ length: 25 }, (_, i) => ({
    x: 0.3 + (Math.sin(i * 2.8) * 0.09),
    y: 0.4 + (Math.cos(i * 2.1) * 0.09),
    population: 'Yemeni', color: '#E07040', size: 5,
  })),
  // Egyptians
  ...Array.from({ length: 30 }, (_, i) => ({
    x: 0.0 + (Math.sin(i * 1.9) * 0.1),
    y: 0.38 + (Math.cos(i * 2.6) * 0.08),
    population: 'Egyptian', color: '#D4A04A', size: 5,
  })),
  // Italians
  ...Array.from({ length: 30 }, (_, i) => ({
    x: -0.7 + (Math.sin(i * 2.4) * 0.08),
    y: -0.15 + (Math.cos(i * 1.9) * 0.09),
    population: 'Italian', color: '#8BB08C', size: 5,
  })),
];

export const haplogroups = {
  lebanon: [
    { name: 'J2 (Neolithic Levantine)', pct: 29, color: '#C9A84C', note: 'Dominant in Cyprus, Greece, and ancient Canaanite sites' },
    { name: 'E1b1b (Neolithic North African/Levantine)', pct: 19, color: '#9B4DBB', note: 'Common in Greeks, Sicilians, and ancient Levantines' },
    { name: 'J1 (Arabian/Semitic)', pct: 17, color: '#6B8E8A', note: 'Higher in Lebanese Muslims than Christians' },
    { name: 'R1b (Bronze Age Steppe)', pct: 8, color: '#8A6F2E', note: 'Western European marker; minor in Lebanon' },
    { name: 'R1a (Eastern Steppe)', pct: 5, color: '#5C8A6E', note: 'Eastern European/Iranian steppe marker' },
    { name: 'G2a (Neolithic farmer)', pct: 7, color: '#7EB5C8', note: 'Early Neolithic farmer marker, common in Caucasus and Sardinia' },
    { name: 'Other', pct: 15, color: '#4A6080', note: 'T, L, Q, and minor lineages' },
  ],
  saudiArabia: [
    { name: 'J1 (Arabian)', pct: 42, color: '#CC4444', note: 'Dominant in Arabian Peninsula — very different from Lebanon\'s J2' },
    { name: 'J2 (Levantine/Iranian)', pct: 10, color: '#C9A84C', note: 'Shared Fertile Crescent ancestry' },
    { name: 'E1b1b', pct: 4, color: '#9B4DBB', note: 'Minor North African component' },
    { name: 'R1a', pct: 7, color: '#5C8A6E', note: 'Steppe/Iranian marker' },
    { name: 'L (South Asian)', pct: 6, color: '#8A6F2E', note: 'Absent in Lebanese; indicates different migration history' },
    { name: 'Other', pct: 31, color: '#4A6080', note: 'T, G, and other lineages' },
  ],
};

export const continuityTimeline = [
  { era: '3750 BCE', label: 'Chalcolithic Lebanon', pct: 100, note: 'Pre-Canaanite Levantine Neolithic baseline' },
  { era: '1750 BCE', label: 'Bronze Age Canaanites (Sidon)', pct: 100, note: 'Five genomes sequenced from Sidon by Haber et al. 2017' },
  { era: '332 BCE', label: 'After Alexander / Hellenistic', pct: 97, note: 'Minimal genetic change despite cultural Hellenization' },
  { era: '64 BCE', label: 'Roman Period', pct: 96, note: 'Roman Berytus — cultural change, population continuity' },
  { era: '634 CE', label: 'After Arab Conquest', pct: 93, note: 'Haber 2013: 0–7% Arabian admixture. Language changed; DNA did not.' },
  { era: '1099 CE', label: 'After Crusades', pct: 91, note: 'Crusader genetic contribution ~2–4% in coastal populations only' },
  { era: '1516 CE', label: 'Ottoman Period', pct: 91, note: 'Ottoman Turkish admixture negligible in Lebanese' },
  { era: '2017 CE', label: 'Modern Lebanese', pct: 93, note: 'Haber et al. 2017: 90–93% Canaanite ancestry confirmed' },
];
