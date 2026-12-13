import React from 'react';
import { Animated, Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { usePressScale } from '../../hooks/useMotion';
import { AppArrowUpRightIcon } from '../AppIcons';

export const TRADE_IMAGES: Record<string, ImageSourcePropType> = {
  plumbing: require('../../assets/illustrations/trade-plumbing.jpg'),
  electrical: require('../../assets/illustrations/trade-electrical.jpg'),
  carpentry: require('../../assets/illustrations/trade-carpentry.jpg'),
  painting: require('../../assets/illustrations/trade-painting.jpg'),
  cleaning: require('../../assets/illustrations/trade-cleaning.jpg'),
  hairBeauty: require('../../assets/illustrations/trade-hair-beauty.jpg'),
  mechanic: require('../../assets/illustrations/trade-mechanic.jpg'),
  acRepair: require('../../assets/illustrations/trade-ac-repair.jpg'),
  gardening: require('../../assets/illustrations/trade-gardening.jpg'),
  moving: require('../../assets/illustrations/trade-moving.jpg'),
  laundry: require('../../assets/illustrations/trade-laundry.jpg'),
  repair: require('../../assets/illustrations/trade-repair.jpg'),
};

interface ServiceCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  categoryKey: string;
  onPress: () => void;
  compact?: boolean;
}

export const ServiceCard = ({
  title,
  subtitle,
  badge,
  categoryKey,
  onPress,
  compact = false,
}: ServiceCardProps) => {
  const { scale, onPressIn, onPressOut } = usePressScale(0.97);
  const source = TRADE_IMAGES[categoryKey] || TRADE_IMAGES.repair;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={[styles.card, compact && styles.compactCard]}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={title}
      >
        <View style={[styles.imageWrap, compact && styles.compactImageWrap]}>
          <Image source={source} style={styles.image} resizeMode="cover" />
          {badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.footer}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
          <View style={styles.arrowCircle}>
            <AppArrowUpRightIcon size={15} color={COLORS.primaryDeep} />
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  compactCard: {
    width: 168,
  },
  imageWrap: {
    width: '100%',
    height: 140,
    backgroundColor: COLORS.primaryUltraLight,
    position: 'relative',
  },
  compactImageWrap: {
    height: 122,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  badgeText: {
    fontSize: 10,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: 8,
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  arrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
