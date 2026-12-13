import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import { Button } from './Button';

const EMPTY_IMAGES = {
  professionals: require('../../assets/illustrations/empty-professionals.png'),
  bookings: require('../../assets/illustrations/empty-bookings.png'),
  messages: require('../../assets/illustrations/empty-messages.png'),
  notifications: require('../../assets/illustrations/empty-notifications.png'),
};

interface EmptyStateProps {
  variant: keyof typeof EMPTY_IMAGES;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  onCtaPress?: () => void;
}

export const EmptyState = ({
  variant,
  title,
  subtitle,
  ctaLabel,
  onCtaPress,
}: EmptyStateProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        <Image source={EMPTY_IMAGES[variant]} style={styles.image} resizeMode="cover" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {ctaLabel && onCtaPress ? (
        <Button title={ctaLabel} onPress={onCtaPress} variant="primary" style={styles.btn} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SIZES.spacing24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  imageBox: {
    width: 168,
    height: 136,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.primaryUltraLight,
    marginBottom: SIZES.spacing16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: SIZES.spacing8,
  },
  btn: {
    marginTop: SIZES.spacing20,
    minWidth: 180,
  },
});
