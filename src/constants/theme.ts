/**
 * AR-SEC Military/Tactical HUD Theme
 * Dark olive + amber accent color system
 */

export const Colors = {
  // Base backgrounds
  background: '#0a0f0a',
  surface: '#141f14',
  surfaceLight: '#1e2e1e',
  surfaceElevated: '#243424',

  // Borders
  border: '#2a3f2a',
  borderLight: '#3a5a3a',
  borderAmber: 'rgba(212, 164, 38, 0.3)',

  // Primary accent (Amber)
  primary: '#d4a426',
  primaryBright: '#f0c040',
  primaryDim: '#8a6b18',
  primaryMuted: 'rgba(212, 164, 38, 0.15)',

  // Semantic colors
  success: '#2ecc40',
  successDim: 'rgba(46, 204, 64, 0.2)',
  warning: '#ff8c00',
  warningDim: 'rgba(255, 140, 0, 0.2)',
  danger: '#ff4136',
  dangerDim: 'rgba(255, 65, 54, 0.2)',
  dangerBright: '#ff6b63',
  info: '#7fdbca',
  infoDim: 'rgba(127, 219, 202, 0.2)',

  // Text
  text: '#e0e8d0',
  textSecondary: '#a0b090',
  textDim: '#6b7a5a',
  textAmber: '#d4a426',

  // Effects
  scanline: 'rgba(212, 164, 38, 0.03)',
  glow: 'rgba(212, 164, 38, 0.4)',
  glowStrong: 'rgba(212, 164, 38, 0.7)',
  vignette: 'rgba(10, 15, 10, 0.8)',
  overlay: 'rgba(10, 15, 10, 0.6)',

  // Network visualization
  encrypted: '#2ecc40',
  unencrypted: '#ff4136',
  dataFlow: '#7fdbca',
  signalStrong: '#4a90d9',
  signalMedium: '#f5a623',
  signalWeak: '#ff4136',

  // Transparent
  transparent: 'transparent',
  white: '#ffffff',
  black: '#000000',

  // Aliases (used across screens)
  accent: '#d4a426',
  textMuted: '#6b7a5a',
} as const;

export const Fonts = {
  mono: 'ShareTechMono',
  heading: 'Rajdhani-Bold',
  headingMedium: 'Rajdhani-Medium',
  headingSemiBold: 'Rajdhani-SemiBold',
  body: 'Rajdhani-Regular',
  bodyLight: 'Rajdhani-Light',
} as const;

export const FontSizes = {
  xxs: 8,
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  '2xl': 22,
  '3xl': 28,
  '4xl': 36,
  '5xl': 48,
  display: 64,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const Shadows = {
  glow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  glowDanger: {
    shadowColor: Colors.danger,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  glowSuccess: {
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  surface: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
} as const;

export const Animation = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000,
  scanlineSpeed: 8000,
  pulseSpeed: 2000,
  typewriterDelay: 50,
  staggerDelay: 100,
  radarSpeed: 3000,
} as const;
