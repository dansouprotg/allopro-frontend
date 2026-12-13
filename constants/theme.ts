// Allo Rapido Design System — Single Source of Truth (Blue, Red & Navy)
export const COLORS = {
  // Primary Cobalt Blue & Navy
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

  // Backgrounds & Sheets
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

  // Status (derived from brand blue/red + standard semantic)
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
  overlay: 'rgba(15, 23, 42, 0.45)',
  shadow: 'rgba(15, 23, 42, 0.08)',
  tabBarInactive: '#94A3B8',
};

export const GRADIENTS = {
  header: ['#172554', '#1D4ED8', '#3A6DF0'] as const,
  promo: ['#1D4ED8', '#3A6DF0'] as const,
  cta: ['#E54D4B', '#D43D3B'] as const,
  softSurface: ['#F4F7FE', '#FFFFFF'] as const,
};

export const FONTS = {
  regular: { fontWeight: '400' as const },
  medium: { fontWeight: '500' as const },
  semiBold: { fontWeight: '600' as const },
  bold: { fontWeight: '700' as const },
  extraBold: { fontWeight: '800' as const },
};

export const RADII = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  sheet: 28,
  pill: 999,
};

export const SIZES = {
  xs: 11,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  title: 32,

  spacing2: 2,
  spacing4: 4,
  spacing6: 6,
  spacing8: 8,
  spacing10: 10,
  spacing12: 12,
  spacing16: 16,
  spacing20: 20,
  spacing24: 24,
  spacing32: 32,
  spacing40: 40,
  spacing48: 48,

  radiusSm: 12,
  radiusMd: 16,
  radiusLg: 22,
  radiusXl: 28,
  radiusFull: 999,

  iconSm: 18,
  iconMd: 22,
  iconLg: 28,
  iconXl: 48,
};

export const SHADOWS = {
  small: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  large: {
    shadowColor: '#172554',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const MOTION = {
  fast: 150,
  base: 240,
  slow: 380,
};

export const CATEGORY_COLORS = [
  { bg: '#EDF2FE', icon: '#3A6DF0' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#E0E7FF', icon: '#1D4ED8' },
  { bg: '#FFF6F5', icon: '#D43D3B' },
  { bg: '#F1F5F9', icon: '#172554' },
  { bg: '#EDF2FE', icon: '#2563EB' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#F4F7FE', icon: '#3A6DF0' },
];
