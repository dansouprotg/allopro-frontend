import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { Button } from './Button';
import { EmptyIllustration, EmptyVariant } from '../illustrations/EmptyIllustrations';

interface EmptyStateProps {
  variant: EmptyVariant | 'professionals';
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaVariant?: 'primary' | 'secondary' | 'outline';
  onCtaPress?: () => void;
  compact?: boolean;
}

/**
 * Open, borderless empty state over a soft tinted SVG backdrop (zero white card box).
 */
export const EmptyState = ({
  variant,
  title,
  subtitle,
  ctaLabel,
  ctaVariant = 'primary',
  onCtaPress,
  compact = false,
}: EmptyStateProps) => {
  const mappedVariant: EmptyVariant =
    variant === 'professionals' ? 'providers' : variant;

  return (
    <View style={[styles.wrap, compact && styles.compactWrap]}>
      <EmptyIllustration variant={mappedVariant} size={compact ? 116 : 156} />
      <Text style={[styles.title, compact && styles.compactTitle]}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {ctaLabel && onCtaPress ? (
        <Button
          title={ctaLabel}
          onPress={onCtaPress}
          variant={ctaVariant}
          style={styles.btn}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactWrap: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.card,
    backgroundColor: COLORS.primaryUltraLight,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  compactTitle: {
    fontSize: 17,
    lineHeight: 22,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
    maxWidth: 300,
  },
  btn: {
    marginTop: SPACING.lg,
    minWidth: 180,
  },
});
