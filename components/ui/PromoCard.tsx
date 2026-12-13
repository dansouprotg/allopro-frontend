import React from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { usePressScale } from '../../hooks/useMotion';
import { AppArrowRightIcon } from '../AppIcons';
import { GradientBox } from './GradientBox';
import { PromoMascotIllustration } from '../illustrations/MascotIllustrations';

interface PromoCardProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  onPress: () => void;
}

/**
 * Full-bleed gradient promo banner with transparent-background SVG specialist bleeding out seamlessly.
 */
export const PromoCard = ({ title, subtitle, ctaLabel, onPress }: PromoCardProps) => {
  const { scale, onPressIn, onPressOut } = usePressScale(0.98);

  return (
    <Animated.View style={[styles.wrap, { transform: [{ scale }] }]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.92}
        accessibilityRole="button"
      >
        <GradientBox colors={GRADIENTS.promo} decorCircles style={styles.card}>
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle} numberOfLines={2}>
              {subtitle}
            </Text>
            <View style={styles.ctaPill}>
              <Text style={styles.ctaText}>{ctaLabel}</Text>
              <AppArrowRightIcon size={14} color={COLORS.white} />
            </View>
          </View>

          <View style={styles.mascotWrap} pointerEvents="none">
            <PromoMascotIllustration width={144} height={164} />
          </View>
        </GradientBox>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    borderRadius: RADII.card,
    ...SHADOWS.soft,
  },
  card: {
    borderRadius: RADII.card,
    paddingVertical: SPACING.xl,
    paddingLeft: SPACING.xl,
    paddingRight: SPACING.md,
    minHeight: 162,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    paddingRight: 112,
    zIndex: 2,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    fontSize: 13,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 6,
    lineHeight: 18,
  },
  ctaPill: {
    marginTop: SPACING.lg,
    alignSelf: 'flex-start',
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
  ctaText: {
    color: COLORS.white,
    fontSize: 13,
    ...FONTS.bold,
  },
  mascotWrap: {
    position: 'absolute',
    right: -6,
    bottom: -10,
    zIndex: 1,
  },
});
