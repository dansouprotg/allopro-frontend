import { Platform } from 'react-native';

// Allo Rapido Mobile Design System v2 — Single Source of Truth
export const COLORS = {
  // Brand Cobalt Blue & Navy
  primary: '#3A6DF0',
  primaryDeep: '#1D4ED8',
  primaryDark: '#1E40AF',
  primaryNavy: '#172554',
  primaryLight: '#60A5FA',
  primarySoft: '#EDF2FE',
  primaryUltraLight: '#F4F7FE',

  // Brand Crimson Red (Primary CTA)
  accent: '#E54D4B',
  accentDark: '#D43D3B',
  accentSoft: '#FEF1F1',
  accentLight: '#FFF6F5',

  // Surfaces & Sheets (Light mode only)
  background: '#FFFFFF',
  backgroundSecondary: '#F6F7FA',
  backgroundCard: '#FFFFFF',
  backgroundGray: '#F1F5F9',

  // Text
  textPrimary: '#0F172A',
  textInk: '#1E293B',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textWhite: '#FFFFFF',
  textLink: '#3A6DF0',

  // Borders
  border: '#E5E9F0',
  borderLight: '#EEF2F7',
  borderFocus: '#3A6DF0',

  // Semantic Status
  success: '#10B981',
  successLight: '#D1FAE5',
  error: '#E54D4B',
  errorLight: '#FEF1F1',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3A6DF0',
  infoLight: '#EDF2FE',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(15, 23, 42, 0.48)',
  shadow: 'rgba(23, 37, 84, 0.08)',
  tabBarInactive: '#94A3B8',
};

export const GRADIENTS = {
  header: ['#172554', '#1D4ED8', '#3A6DF0'] as const,
  promo: ['#172554', '#1D4ED8', '#3A6DF0'] as const,
  cta: ['#E54D4B', '#D43D3B'] as const,
  bluePill: ['#1D4ED8', '#3A6DF0'] as const,
  softSurface: ['#F4F7FE', '#FFFFFF'] as const,
};

export const FONTS = {
  regular: { fontWeight: '400' as const },
  medium: { fontWeight: '500' as const },
  semiBold: { fontWeight: '600' as const },
  bold: { fontWeight: '700' as const },
  extraBold: { fontWeight: '800' as const },
};

// Typography scale: display 32/36, h1 26/32, h2 20/26, body 15/22, caption 12/16
export const TYPOGRAPHY = {
  display: {
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.7,
    fontWeight: '800' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  h1: {
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.5,
    fontWeight: '800' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  h2: {
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.3,
    fontWeight: '800' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.15,
    fontWeight: '700' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  bodyMedium: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
    ...(Platform.OS === 'android' ? { includeFontPadding: false } : {}),
  },
};

// Strict Spacing Scale: 4 / 8 / 12 / 16 / 20 / 24 / 32
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  screenPadding: 20,
};

// Standardized Radii: inputs 18, cards 24, nav 28, sheets 32, full pill
export const RADII = {
  sm: 12,
  md: 16,
  input: 18,
  lg: 20,
  card: 24,
  xl: 24,
  nav: 28,
  sheet: 32,
  pill: 999,
};

export const TAB_BAR_HEIGHT = 68;

export function getTabBarBottomPadding(bottomInset: number): number {
  const barBottom = Math.max(bottomInset, 12) + 4;
  return TAB_BAR_HEIGHT + barBottom + 28;
}

// Legacy SIZES keys preserved cleanly for any screen/component compatibility
export const SIZES = {
  xs: 11,
  sm: 12,
  md: 14,
  base: 15,
  lg: 18,
  xl: 20,
  xxl: 26,
  xxxl: 28,
  title: 32,

  spacing2: 4,
  spacing4: 4,
  spacing6: 8,
  spacing8: 8,
  spacing10: 12,
  spacing12: 12,
  spacing16: 16,
  spacing20: 20,
  spacing24: 24,
  spacing32: 32,
  spacing40: 40,
  spacing48: 48,

  radiusSm: 12,
  radiusMd: 18,
  radiusLg: 24,
  radiusXl: 32,
  radiusFull: 999,

  iconSm: 18,
  iconMd: 22,
  iconLg: 28,
  iconXl: 48,
};

// Two-level Shadow System (Soft cards / Float nav & FAB) with navy shadow color
const SOFT_SHADOW = {
  shadowColor: '#172554',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 3,
};

const FLOAT_SHADOW = {
  shadowColor: '#172554',
  shadowOffset: { width: 0, height: 12 },
  shadowOpacity: 0.18,
  shadowRadius: 32,
  elevation: 10,
};

export const SHADOWS = {
  soft: SOFT_SHADOW,
  float: FLOAT_SHADOW,
  small: SOFT_SHADOW,
  medium: SOFT_SHADOW,
  large: FLOAT_SHADOW,
};

export const MOTION = {
  fast: 140,
  base: 240,
  slow: 380,
};

export const CATEGORY_COLORS = [
  { bg: '#EDF2FE', icon: '#3A6DF0' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#E0E7FF', icon: '#1D4ED8' },
  { bg: '#FFF6F5', icon: '#D43D3B' },
  { bg: '#F4F7FE', icon: '#172554' },
  { bg: '#EDF2FE', icon: '#2563EB' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#F4F7FE', icon: '#3A6DF0' },
];
