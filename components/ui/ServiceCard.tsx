import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import { AppArrowUpRightIcon } from '../AppIcons';

export const TRADE_IMAGES: Record<string, ImageSourcePropType> = {
  plumbing: require('../../assets/illustrations/trade-plumbing.png'),
  electrical: require('../../assets/illustrations/trade-electrical.png'),
  carpentry: require('../../assets/illustrations/trade-carpentry.png'),
  painting: require('../../assets/illustrations/trade-painting.png'),
  cleaning: require('../../assets/illustrations/trade-cleaning.png'),
  hairBeauty: require('../../assets/illustrations/trade-hair-beauty.png'),
  mechanic: require('../../assets/illustrations/trade-mechanic.png'),
  acRepair: require('../../assets/illustrations/trade-ac-repair.png'),
  gardening: require('../../assets/illustrations/trade-gardening.png'),
  moving: require('../../assets/illustrations/trade-moving.png'),
  laundry: require('../../assets/illustrations/trade-laundry.png'),
  repair: require('../../assets/illustrations/trade-repair.png'),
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
  const source = TRADE_IMAGES[categoryKey] || TRADE_IMAGES.repair;

  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.compactCard]}
      onPress={onPress}
      activeOpacity={0.85}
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
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  compactCard: {
    width: 162,
  },
  imageWrap: {
    width: '100%',
    height: 136,
    backgroundColor: COLORS.primaryUltraLight,
    position: 'relative',
  },
  compactImageWrap: {
    height: 118,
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
    padding: SIZES.spacing12,
    gap: 8,
  },
  title: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  subtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
    ...FONTS.medium,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
