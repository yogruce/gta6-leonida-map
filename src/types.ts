export type CategoryId =
  | 'container'
  | 'vehicle'
  | 'watch'
  | 'weapon'
  | 'flamingo'
  | 'card'
  | 'street_art'
  | 'package'
  | 'treasure'
  | 'curiosity'
  | 'waink'
  | 'media'
  | 'stunt'
  | 'easter_egg'
  | 'custom';

export type CustomSymbolId =
  | 'pin'
  | 'star'
  | 'crown'
  | 'skull'
  | 'flame'
  | 'key'
  | 'gem'
  | 'flag'
  | 'heart'
  | 'alert';

export type PinStatus = 'found' | 'todo';

export type SpoilerPinMode = 'blur' | 'hide' | 'show';

export interface SpoilerSettings {
  /** Master spoiler-free mode switch */
  enabled: boolean;
  /** Hide GTA 6-specific item, collectible, and tool names */
  hideGameTerms: boolean;
  /** Hide auto-detected county/city names in HUD & cards (show Grid Cell only) */
  hideRegionNames: boolean;
  /** How to handle pins flagged as spoiler */
  spoilerPinMode: SpoilerPinMode;
  /** Atmospheric Fog of War over unexplored parts of the map */
  fogOfWar: boolean;
}

export interface FogRevealPoint {
  x: number;
  y: number;
  radius: number;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  spoilerFreeName: string;
  spoilerFreeShortName: string;
  group: 'loot' | 'collectibles' | 'world' | 'custom';
  color: string;
  glow: string;
  description: string;
  spoilerFreeDescription: string;
  examples: string;
  spoilerFreeExamples: string;
}

export interface MapPin {
  id: string;
  /** Normalized X coordinate on the map image (0..100%) */
  x: number;
  /** Normalized Y coordinate on the map image (0..100%) */
  y: number;
  category: CategoryId;
  title: string;
  notes: string;
  status: PinStatus;
  requirement?: string;
  isSpoiler?: boolean;
  gridCell: string;
  region: string;
  createdAt: number;
  /** Only used when category === 'custom' */
  customSymbol?: CustomSymbolId;
  customColor?: string;
  customLabel?: string;
}
