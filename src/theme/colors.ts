/**
 * Orbis Color System
 * Inspired by cozy fantasy aesthetics, Studio Ghibli atmosphere,
 * lantern-lit towns, and dreamy student-life environments.
 */

export const colors = {
  // ─── Night Sky ────────────────────────────────────────
  nightSky: '#0B1628',
  nightSkyLight: '#142240',
  nightSkyDeep: '#060D1A',

  // ─── Starlight ────────────────────────────────────────
  starlight: '#E8DCC8',
  starlightDim: '#C4B8A4',
  starlightBright: '#FFF8ED',

  // ─── Lantern Warm ────────────────────────────────────
  lanternWarm: '#F4A836',
  lanternGlow: '#FFD580',
  lanternSoft: '#FFF0D4',
  lanternDeep: '#D48A1C',

  // ─── Forest ───────────────────────────────────────────
  forestDeep: '#1A3A2A',
  forestMoss: '#2A5A3A',
  forestMist: '#3A7A5A',

  // ─── Cloud & Mist ────────────────────────────────────
  cloudWhite: '#E8EDF2',
  cloudSoft: '#D4DCE8',
  mistBlue: '#B8C8D8',

  // ─── Twilight ─────────────────────────────────────────
  twilightPurple: '#6B4C8A',
  twilightDeep: '#4A2D6A',
  twilightSoft: '#9B7CB4',

  // ─── Firefly ──────────────────────────────────────────
  fireflyGold: '#FFE066',
  fireflyWarm: '#FFD23F',
  fireflyPale: '#FFF4B8',

  // ─── Stone & Earth ────────────────────────────────────
  stoneGrey: '#8A7D6B',
  stoneDark: '#5A5040',
  earthBrown: '#6B5B4B',

  // ─── Parchment ────────────────────────────────────────
  parchment: '#F5E6C8',
  parchmentLight: '#FFF4E0',
  parchmentDark: '#D4C4A0',

  // ─── Dragon Amber ────────────────────────────────────
  dragonAmber: '#D4A054',
  dragonGold: '#E8B864',

  // ─── Rain Blue ────────────────────────────────────────
  rainBlue: '#4A7C9B',
  rainDark: '#2A5C7B',
  rainLight: '#6A9CBB',

  // ─── Bonfire ──────────────────────────────────────────
  bonfireOrange: '#E86A30',
  bonfireRed: '#C84A20',
  bonfireEmber: '#FF8F50',

  // ─── UI Utility ───────────────────────────────────────
  background: '#0B1628',
  surface: '#142240',
  surfaceLight: '#1C2E50',
  surfaceGlass: 'rgba(20, 34, 64, 0.7)',
  overlay: 'rgba(11, 22, 40, 0.85)',
  
  textPrimary: '#E8DCC8',
  textSecondary: '#9B8F7F',
  textMuted: '#6B6050',
  textAccent: '#FFD580',

  border: 'rgba(232, 220, 200, 0.1)',
  borderLight: 'rgba(232, 220, 200, 0.2)',
  borderGlow: 'rgba(244, 168, 54, 0.3)',

  // ─── Status ───────────────────────────────────────────
  success: '#4CAF50',
  warning: '#F4A836',
  error: '#E85A5A',
  info: '#4A7C9B',

  // ─── Transparent ──────────────────────────────────────
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

// ─── Gradient Presets ─────────────────────────────────────
export const gradients = {
  nightSky: [colors.nightSkyDeep, colors.nightSky, colors.nightSkyLight],
  twilight: [colors.twilightDeep, colors.twilightPurple, colors.nightSky],
  sunset: [colors.bonfireOrange, colors.twilightPurple, colors.nightSky],
  lanternGlow: [colors.lanternGlow, colors.lanternWarm, colors.transparent],
  forestMist: [colors.forestDeep, colors.forestMoss, colors.forestMist],
  parchmentFade: [colors.parchment, colors.parchmentLight, colors.transparent],
  cardGlass: ['rgba(20, 34, 64, 0.8)', 'rgba(20, 34, 64, 0.4)'],
  overlay: ['rgba(11, 22, 40, 0.0)', 'rgba(11, 22, 40, 0.95)'],
} as const;

export type ColorKey = keyof typeof colors;
export type GradientKey = keyof typeof gradients;
