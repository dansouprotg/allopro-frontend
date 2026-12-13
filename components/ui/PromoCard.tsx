import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import { AppArrowRightIcon } from '../AppIcons';
import { GradientBox } from './GradientBox';

interface PromoCardProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  onPress: () => void;
}

export const PromoCard = ({ title, subtitle, ctaLabel, onPress }: PromoCardProps) => {
  return (
    <TouchableOpacity style={styles.wrap} onPress={onPress} activeOpacity={0.9}>
      <GradientBox colors={GRADIENTS.promo} style={styles.card}>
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
        <Image
          source={require('../../assets/illustrations/hero-handyman.png')}
          style={styles.mascot}
          resizeMode="cover"
        />
      </GradientBox>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrap: {
    marginTop: SIZES.spacing20,
    borderRadius: RADII.xl,
    ...SHADOWS.medium,
  },
  card: {
    borderRadius: RADII.xl,
    padding: SIZES.spacing20,
    minHeight: 152,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    paddingRight: 110,
    zIndex: 2,
  },
  title: {
    fontSize: SIZES.xl,
    color: COLORS.white,
    ...FONTS.extraBold,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 6,
    lineHeight: 17,
  },
  ctaPill: {
    marginTop: SIZES.spacing12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
  ctaText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  mascot: {
    position: 'absolute',
    right: -12,
    bottom: -10,
    width: 136,
    height: 156,
    borderTopLeftRadius: RADII.lg,
  },
});
