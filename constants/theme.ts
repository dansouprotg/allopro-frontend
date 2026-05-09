// Allo Pro Design System — Blue & White Theme
export const COLORS = {
  // Primary Blue Palette
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primaryLight: '#60A5FA',
  primarySoft: '#DBEAFE',
  primaryUltraLight: '#EFF6FF',

  // Accent
  accent: '#F59E0B',
  accentLight: '#FEF3C7',

  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F8FAFC',
  backgroundCard: '#FFFFFF',
  backgroundGray: '#F1F5F9',

  // Text
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textWhite: '#FFFFFF',
  textLink: '#2563EB',

  // Borders
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  borderFocus: '#2563EB',

  // Status
  success: '#10B981',
  successLight: '#D1FAE5',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(37, 99, 235, 0.08)',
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

  // Border radius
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
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Service category colors for variety
export const CATEGORY_COLORS = [
  { bg: '#DBEAFE', icon: '#2563EB' }, // Blue
  { bg: '#D1FAE5', icon: '#059669' }, // Green
  { bg: '#FEF3C7', icon: '#D97706' }, // Amber
  { bg: '#FCE7F3', icon: '#DB2777' }, // Pink
  { bg: '#E0E7FF', icon: '#4F46E5' }, // Indigo
  { bg: '#FEE2E2', icon: '#DC2626' }, // Red
  { bg: '#F3E8FF', icon: '#7C3AED' }, // Purple
  { bg: '#CCFBF1', icon: '#0D9488' }, // Teal
];
