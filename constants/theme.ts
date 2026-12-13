// Allo Pro Design System — Soft Blue, Red & White Theme
export const COLORS = {
  // Primary Cobalt Blue Palette (softened)
  primary: '#3A6DF0',
  primaryDark: '#2E5EDB',
  primaryLight: '#7BA0F7',
  primarySoft: '#EDF2FE',
  primaryUltraLight: '#F4F7FE',

  // Brand Crimson Red Accent
  accent: '#E54D4B',
  accentDark: '#D43D3B',
  accentSoft: '#FEF1F1',
  accentLight: '#FEF1F1',

  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F6F7FA',
  backgroundCard: '#FFFFFF',
  backgroundGray: '#F1F4F9',

  // Text
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textWhite: '#FFFFFF',
  textLink: '#3A6DF0',

  // Borders
  border: '#E5E9F0',
  borderLight: '#EEF1F6',
  borderFocus: '#3A6DF0',

  // Status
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
  shadow: 'rgba(15, 23, 42, 0.05)',
  tabBarInactive: '#94A3B8',
};

export const FONTS = {
  regular: {
    fontWeight: '400' as const,
  },
  medium: {
    fontWeight: '500' as const,
  },
  semiBold: {
    fontWeight: '600' as const,
  },
  bold: {
    fontWeight: '700' as const,
  },
  extraBold: {
    fontWeight: '800' as const,
  },
};

export const SIZES = {
  // Font sizes
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  title: 32,

  // Spacing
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

  // Border radius (clean architectural corners)
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
  radiusFull: 999,

  // Icon sizes
  iconSm: 18,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,
};

export const SHADOWS = {
  small: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  large: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 5,
  },
};

// Soft service category tints aligned to Blue / Red / Neutral theme
export const CATEGORY_COLORS = [
  { bg: '#EDF2FE', icon: '#3A6DF0' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#EDF2FE', icon: '#2E5EDB' },
  { bg: '#FEF1F1', icon: '#D43D3B' },
  { bg: '#F1F4F9', icon: '#3A6DF0' },
  { bg: '#FEF1F1', icon: '#E54D4B' },
  { bg: '#EDF2FE', icon: '#3A6DF0' },
  { bg: '#F1F4F9', icon: '#1E293B' },
];
