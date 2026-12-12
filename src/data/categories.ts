import { CategoryMeta, CustomSymbolId, MapPin, SpoilerSettings } from '../types';

export const DEFAULT_SPOILER_SETTINGS: SpoilerSettings = {
  enabled: true,
  hideGameTerms: true,
  hideRegionNames: true,
  spoilerPinMode: 'blur',
  fogOfWar: false,
};

export const CATEGORY_GROUPS: Record<CategoryMeta['group'], string> = {
  loot: 'Ekipman, Araç & Değerli Eşyalar',
  collectibles: 'Koleksiyon Öğeleri',
  world: 'Keşif, Aktivite & Sırlar',
  custom: 'Özel İşaretçi',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'container',
    name: 'SCOOP Konteyner',
    shortName: 'Konteyner',
    spoilerFreeName: 'Konteyner',
    spoilerFreeShortName: 'Konteyner',
    group: 'loot',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.45)',
    description: 'Kilitli sarı nakliye konteynerleri (Cut-Off Tool gerektirebilir).',
    spoilerFreeDescription: 'Haritada bulunan kilitli veya açık nakliye konteynerleri.',
    examples: 'Nakit, gizli silah varyantları, konteyner araçları',
    spoilerFreeExamples: 'Liman konteyneri, kilitli depo konteyneri',
  },
  {
    id: 'vehicle',
    name: 'Özel / Gizli Araç',
    shortName: 'Araç',
    spoilerFreeName: 'Özel Araç',
    spoilerFreeShortName: 'Araç',
    group: 'loot',
    color: '#06B6D4',
    glow: 'rgba(6, 182, 212, 0.45)',
    description: 'Leonida’ya özgü modifiyeli Standout ve gizli araçlar.',
    spoilerFreeDescription: 'Haritada bulduğun nadir, özel boyalı veya gizli araçlar.',
    examples: 'Süper arabalar, nadir motorlar, özel boyalı tunerlar',
    spoilerFreeExamples: 'Spor araba, gizli motor, nadir araç',
  },
  {
    id: 'watch',
    name: 'Lüks Saat',
    shortName: 'Saat',
    spoilerFreeName: 'Saat / Değerli Eşya',
    spoilerFreeShortName: 'Saat',
    group: 'loot',
    color: '#EAB308',
    glow: 'rgba(234, 179, 8, 0.45)',
    description: 'Malikanelerde ve kasalarda bulunan yüksek değerli saatler.',
    spoilerFreeDescription: 'Değerli saatler, mücevherler ve nadir eşyalar.',
    examples: "Crowex Octane 'Midas', lüks koleksiyon saatleri",
    spoilerFreeExamples: 'Lüks saat, değerli eşya',
  },
  {
    id: 'weapon',
    name: 'Benzersiz Silah',
    shortName: 'Silah',
    spoilerFreeName: 'Özel Silah',
    spoilerFreeShortName: 'Silah',
    group: 'loot',
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.45)',
    description: '130+ özel kaplamalı ve kilitli eklentili silah varyantları.',
    spoilerFreeDescription: 'Açık dünyada bulunan özel silahlar ve ekipmanlar.',
    examples: 'Efsanevi tabanca, tüfek, özel yakın dövüş silahları',
    spoilerFreeExamples: 'Özel tabanca, gizli tüfek',
  },
  {
    id: 'package',
    name: 'Gizli Paket & Kasa',
    shortName: 'Paket / Kasa',
    spoilerFreeName: 'Gizli Paket / Kasa',
    spoilerFreeShortName: 'Paket / Kasa',
    group: 'loot',
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.45)',
    description: 'Açık dünyada gizlenmiş paketler, depolar ve kilitli kasalar.',
    spoilerFreeDescription: 'Gizli paketler, çantalar ve kilitli kasalar.',
    examples: 'Gizli nakit çantaları, depo kasaları',
    spoilerFreeExamples: 'Gizli çanta, kilitli kasa',
  },
  {
    id: 'flamingo',
    name: 'Kokain Flamingosu',
    shortName: 'Flamingo',
    spoilerFreeName: 'Koleksiyon Heykeli',
    spoilerFreeShortName: 'Heykel',
    group: 'collectibles',
    color: '#FF3E9D',
    glow: 'rgba(255, 62, 157, 0.5)',
    description: 'Plaj, bataklık ve şehirde gizlenmiş pembe flamingo heykelleri.',
    spoilerFreeDescription: 'Haritanın çeşitli yerlerine gizlenmiş koleksiyon heykelleri.',
    examples: 'Vice Beach, Grassrivers ve Keys flamingoları',
    spoilerFreeExamples: 'Sahil heykeli, gizli figür',
  },
  {
    id: 'card',
    name: 'Koleksiyon Kartı',
    shortName: 'Kart',
    spoilerFreeName: 'Koleksiyon Kartı',
    spoilerFreeShortName: 'Kart',
    group: 'collectibles',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.45)',
    description: 'Spor, çizgi roman ve pop-kültür kart setleri.',
    spoilerFreeDescription: 'Farklı setlere ait toplanabilir koleksiyon kartları.',
    examples: 'Vice City Flamingos, Narcos, çizgi roman serileri',
    spoilerFreeExamples: 'Koleksiyon kartı #1',
  },
  {
    id: 'street_art',
    name: 'Sokak Sanatı & Mural',
    shortName: 'Sokak Sanatı',
    spoilerFreeName: 'Sokak Sanatı',
    spoilerFreeShortName: 'Sokak Sanatı',
    group: 'collectibles',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.45)',
    description: 'Şehir duvarlarındaki grafiti, tag ve dev duvar resimleri.',
    spoilerFreeDescription: 'Duvar resimleri, grafiti ve sokak sanatı noktaları.',
    examples: 'Ahol Street Art, 1010 Murals',
    spoilerFreeExamples: 'Duvar resmi, grafiti noktası',
  },
  {
    id: 'treasure',
    name: 'Kenton Hazinesi / Dalış',
    shortName: 'Hazine / Dalış',
    spoilerFreeName: 'Hazine / Dalış',
    spoilerFreeShortName: 'Hazine / Dalış',
    group: 'collectibles',
    color: '#14B8A6',
    glow: 'rgba(20, 184, 166, 0.45)',
    description: 'Su altı batıkları, kıyı hazineleri ve dalış noktaları.',
    spoilerFreeDescription: 'Su altı batıkları, resifler ve kıyı hazineleri.',
    examples: "Kenton's Treasures, resif batıkları",
    spoilerFreeExamples: 'Su altı batığı, kıyı hazinesi',
  },
  {
    id: 'curiosity',
    name: 'Altın Dublon & Meteor',
    shortName: 'Dublon / Meteor',
    spoilerFreeName: 'Nadir Obje',
    spoilerFreeShortName: 'Nadir Obje',
    group: 'collectibles',
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.45)',
    description: 'Nadir antik sikkeler ve dünya geneli meteor parçaları.',
    spoilerFreeDescription: 'Açık dünyada keşfedilen nadir objeler ve parçalar.',
    examples: 'Gold Doubloons, Leonida Meteorites',
    spoilerFreeExamples: 'Nadir antik obje',
  },
  {
    id: 'media',
    name: 'Kitap, Dergi & Çizgi Roman',
    shortName: 'Medya',
    spoilerFreeName: 'Kitap / Dergi',
    spoilerFreeShortName: 'Kitap / Dergi',
    group: 'collectibles',
    color: '#6366F1',
    glow: 'rgba(99, 102, 241, 0.45)',
    description: 'Book Swap noktaları, gizli dergiler ve nadir çizgi romanlar.',
    spoilerFreeDescription: 'Toplanabilir kitaplar, dergiler ve çizgi romanlar.',
    examples: 'Book Swaps, koleksiyon dergileri',
    spoilerFreeExamples: 'Nadir dergi, çizgi roman',
  },
  {
    id: 'waink',
    name: 'WAiNK & Anıt',
    shortName: 'WAiNK',
    spoilerFreeName: 'Keşif / Anıt',
    spoilerFreeShortName: 'Anıt',
    group: 'world',
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.45)',
    description: 'WAiNK tarama noktaları, heykeller ve ilginç yapılar.',
    spoilerFreeDescription: 'İlginç yapılar, fotoğraf noktaları ve anıtlar.',
    examples: 'WAiNK Curiosities, Landmarks & Sculptures',
    spoilerFreeExamples: 'İlginç yapı, fotoğraf noktası',
  },
  {
    id: 'stunt',
    name: 'Dublör Atlayışı',
    shortName: 'Atlayış',
    spoilerFreeName: 'Atlayış / Meydan Okuma',
    spoilerFreeShortName: 'Atlayış',
    group: 'world',
    color: '#84CC16',
    glow: 'rgba(132, 204, 22, 0.45)',
    description: 'Stunt Jumps, köprü altı uçuşları ve Knife Flights.',
    spoilerFreeDescription: 'Rampa atlayışları ve araç/uçuş meydan okumaları.',
    examples: 'Rampalar, Under the Bridge, Knife Flights',
    spoilerFreeExamples: 'Rampa atlayışı, köprü geçişi',
  },
  {
    id: 'easter_egg',
    name: 'Easter Egg & Sır',
    shortName: 'Easter Egg',
    spoilerFreeName: 'Gizem / Sır',
    spoilerFreeShortName: 'Gizem',
    group: 'world',
    color: '#E879F9',
    glow: 'rgba(232, 121, 249, 0.45)',
    description: 'Gizemli olaylar, referanslar ve gizli mekanlar.',
    spoilerFreeDescription: 'Gizli mekanlar, ilginç detaylar ve gizemler.',
    examples: 'Gizli odalar, UFO/gizem ipuçları, göndermeler',
    spoilerFreeExamples: 'Gizli mekan, ilginç detay',
  },
  {
    id: 'custom',
    name: 'Özel İşaretçi (Custom)',
    shortName: 'Özel',
    spoilerFreeName: 'Özel İşaretçi',
    spoilerFreeShortName: 'Özel',
    group: 'custom',
    color: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.45)',
    description: 'Kendi simgeni, rengini ve etiketini seçerek özel nokta ekle.',
    spoilerFreeDescription: 'Kendi simgeni, rengini ve etiketini seçerek özel nokta ekle.',
    examples: 'Sığınak, görev noktası, tekrar dönülecek yer',
    spoilerFreeExamples: 'Tekrar dönülecek yer, favori nokta',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

export function getCategoryDisplay(cat: CategoryMeta, hideTerms: boolean) {
  return {
    name: hideTerms ? cat.spoilerFreeName : cat.name,
    shortName: hideTerms ? cat.spoilerFreeShortName : cat.shortName,
    description: hideTerms ? cat.spoilerFreeDescription : cat.description,
    examples: hideTerms ? cat.spoilerFreeExamples : cat.examples,
  };
}

export const CUSTOM_SYMBOLS: { id: CustomSymbolId; label: string }[] = [
  { id: 'pin', label: 'İğne' },
  { id: 'star', label: 'Yıldız' },
  { id: 'crown', label: 'Taç' },
  { id: 'skull', label: 'Kafatası' },
  { id: 'flame', label: 'Alev' },
  { id: 'key', label: 'Anahtar' },
  { id: 'gem', label: 'Elmas' },
  { id: 'flag', label: 'Bayrak' },
  { id: 'heart', label: 'Kalp' },
  { id: 'alert', label: 'Uyarı' },
];

export const CUSTOM_COLORS = [
  '#F43F5E',
  '#FF3E9D',
  '#F97316',
  '#FACC15',
  '#22C55E',
  '#06B6D4',
  '#3B82F6',
  '#A855F7',
  '#FFFFFF',
];

export const REQUIREMENT_PRESETS = [
  'Cut-Off Tool gerekli',
  'Dalış ekipmanı gerekli',
  'Sadece gece',
  'Helikopter / Uçak gerekli',
  'Forklift / Ağır araç gerekli',
  'Çatışma / Çete bölgesi',
];

export const SPOILER_FREE_REQUIREMENT_PRESETS = [
  'Kilit açıcı / Özel alet gerekli',
  'Dalış ekipmanı gerekli',
  'Sadece gece',
  'Hava aracı gerekli',
  'Ağır araç gerekli',
  'Tehlikeli bölge',
];

/**
 * Estimates the Leonida Grid Cell (A1..M9) from normalized (x%, y%) image coordinates.
 */
export function getLeonidaGridCell(xPct: number, yPct: number): string {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];
  const colIdx = Math.min(8, Math.max(0, Math.floor(((xPct - 3) / 94) * 9)));
  const rowIdx = Math.min(12, Math.max(0, Math.floor(((yPct - 2.5) / 93.5) * 13)));
  return `${rows[rowIdx]}${colIdx + 1}`;
}

/**
 * Estimates the Leonida County / Region name from normalized (x%, y%) image coordinates.
 */
export function getLeonidaRegion(xPct: number, yPct: number): string {
  if (yPct < 29) return 'Lummox County';
  if (yPct > 76) return 'Leonida Keys / Mile Zero';
  if (yPct >= 62 && xPct < 58) return 'Mariana County / Grassrivers';
  if (xPct >= 75 && yPct >= 42 && yPct <= 60) return 'Vice Beach';
  if (xPct >= 56 && xPct < 77 && yPct >= 46 && yPct <= 58) return 'Vice City';
  if (xPct >= 56 && yPct > 58 && yPct <= 76) return 'Vice-Dale County';
  if (xPct >= 55 && yPct >= 29 && yPct < 46) return 'Leonard County';
  if (xPct < 36 && yPct >= 30 && yPct <= 48) return 'Port Gellhorn';
  if (xPct < 56 && yPct >= 29 && yPct < 62) return 'Kelly County';
  return 'Leonida';
}

export const SAMPLE_PINS: Omit<MapPin, 'id' | 'createdAt'>[] = [
  {
    x: 30.2,
    y: 37.5,
    category: 'container',
    title: 'Port Gellhorn Liman SCOOP Konteyner',
    notes: 'Rıhtımdaki sarı kilitli konteyner. İçinde nadir tuner araç ve nakit var.',
    status: 'todo',
    requirement: 'Cut-Off Tool gerekli',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(30.2, 37.5),
    region: getLeonidaRegion(30.2, 37.5),
  },
  {
    x: 82.4,
    y: 49.5,
    category: 'watch',
    title: "Crowex Octane 'Midas' Lüks Saat",
    notes: 'Vice Beach sahil hattındaki lüks villanın üst katındaki kasada.',
    status: 'found',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(82.4, 49.5),
    region: getLeonidaRegion(82.4, 49.5),
  },
  {
    x: 68.0,
    y: 52.5,
    category: 'weapon',
    title: 'Özel Kaplamalı Vice SMG',
    notes: 'Vice City şehir merkezindeki ara sokak çatısında gizli silah çantası.',
    status: 'found',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(68.0, 52.5),
    region: getLeonidaRegion(68.0, 52.5),
  },
  {
    x: 47.0,
    y: 66.5,
    category: 'flamingo',
    title: 'Grassrivers Bataklık Flamingosu',
    notes: 'Hava teknesi iskelesinin arkasındaki sazlıkların arasında.',
    status: 'found',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(47.0, 66.5),
    region: getLeonidaRegion(47.0, 66.5),
  },
  {
    x: 56.5,
    y: 57.5,
    category: 'vehicle',
    title: 'VCIA Hangar Gizli Süper Araba',
    notes: 'Havalimanı güney hangarında özel neon boyalı Standout araç.',
    status: 'todo',
    requirement: 'Sadece gece',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(56.5, 57.5),
    region: getLeonidaRegion(56.5, 57.5),
  },
  {
    x: 58.2,
    y: 83.2,
    category: 'treasure',
    title: 'Key Lento Resif Batığı',
    notes: 'Köprünün doğusundaki batık teknede Kenton hazinesi.',
    status: 'todo',
    requirement: 'Dalış ekipmanı gerekli',
    isSpoiler: true,
    gridCell: getLeonidaGridCell(58.2, 83.2),
    region: getLeonidaRegion(58.2, 83.2),
  },
  {
    x: 50.0,
    y: 21.0,
    category: 'custom',
    title: 'Lummox Kuzey Gözetleme Noktası',
    notes: 'Görev sonrası tekrar uğranacak gizli kulübe.',
    status: 'todo',
    isSpoiler: false,
    customSymbol: 'crown',
    customColor: '#FF3E9D',
    customLabel: 'Favori Nokta',
    gridCell: getLeonidaGridCell(50.0, 21.0),
    region: getLeonidaRegion(50.0, 21.0),
  },
];
