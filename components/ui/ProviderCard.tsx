import React from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { usePressScale } from '../../hooks/useMotion';
import { AppArrowUpRightIcon, AppShieldIcon, AppStarIcon } from '../AppIcons';
import { Avatar } from './Avatar';

interface ProviderCardProps {
  vendor: any;
  index: number;
  onPress: () => void;
  availableLabel: string;
}

export const ProviderCard = ({
  vendor,
  index,
  onPress,
  availableLabel,
}: ProviderCardProps) => {
  const { scale, onPressIn, onPressOut } = usePressScale(0.98);
  const profile = vendor.profile || {};
  const rating = profile.averageRating || '5.0';
  const jobs = profile.totalJobs || 0;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.9}
        accessibilityRole="button"
      >
        <Avatar index={index} size={56} />
        <View style={styles.info}>
          <View style={styles.topRow}>
            <Text style={styles.name} numberOfLines={1}>
              {vendor.firstName} {vendor.lastName}
            </Text>
            {profile.ninVerified ? <AppShieldIcon size={15} color={COLORS.primary} /> : null}
          </View>
          <Text style={styles.profession} numberOfLines={1}>
            {profile.profession || availableLabel}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.ratingPill}>
              <AppStarIcon size={12} color={COLORS.accent} />
              <Text style={styles.ratingText}>{rating}</Text>
            </View>
            <Text style={styles.jobsText}>{jobs} jobs</Text>
          </View>
        </View>
        <View style={styles.ctaCircle}>
          <AppArrowUpRightIcon size={16} color={COLORS.white} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: 12,
    ...SHADOWS.soft,
  },
  info: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  profession: {
    fontSize: 13,
    color: COLORS.primary,
    ...FONTS.semiBold,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.accentSoft,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.accentDark,
    ...FONTS.bold,
  },
  jobsText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  ctaCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
