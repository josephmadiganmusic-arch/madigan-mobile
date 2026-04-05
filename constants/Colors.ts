export const Colors = {
  // Backgrounds
  black: '#000000',
  background: '#0A0A0A',
  card: '#1A1A1C',
  cardLight: '#1D1D1F',
  elevated: '#2A2A2C',
  surface: '#141416',

  // Gold accent spectrum
  gold: '#D4A853',
  goldLight: '#E8C876',
  goldDark: '#B8903A',
  goldMuted: 'rgba(212, 168, 83, 0.12)',
  goldBorder: 'rgba(212, 168, 83, 0.25)',
  goldGlow: 'rgba(212, 168, 83, 0.08)',

  // Text hierarchy
  text: '#F5F5F7',
  textSecondary: '#A1A1A6',
  textTertiary: '#6E6E73',
  textMuted: '#48484A',

  // Borders
  border: 'rgba(255, 255, 255, 0.06)',
  borderLight: 'rgba(255, 255, 255, 0.10)',
  borderGold: 'rgba(212, 168, 83, 0.20)',

  // Status
  success: '#30D158',
  warning: '#FFD60A',
  error: '#FF453A',
  info: '#64D2FF',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.65)',
  overlayLight: 'rgba(0, 0, 0, 0.4)',
  glass: 'rgba(20, 20, 22, 0.85)',
  glassLight: 'rgba(30, 30, 32, 0.7)',

  // Gradients (use with LinearGradient)
  gradientGold: ['#D4A853', '#B8903A'] as const,
  gradientGoldLight: ['#E8C876', '#D4A853'] as const,
  gradientDark: ['#1A1A1C', '#0A0A0A'] as const,
  gradientHero: ['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)', '#000000'] as const,
  gradientCard: ['rgba(212,168,83,0.06)', 'rgba(212,168,83,0)'] as const,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 34,
  '4xl': 42,
  hero: 52,
} as const;
