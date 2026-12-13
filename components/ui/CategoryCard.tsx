import React from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, TYPOGRAPHY } from '../../constants/theme';
import { usePressScale } from '../../hooks/useMotion';
import { TRADE_IMAGES } from './ServiceCard';

interface CategoryCardProps {
  title: string;
  categoryKey: string;
  bgTint?: string;
  onPress: () => void;
}

export const CategoryCard = ({
  title,
  categoryKey,
  bgTint = COLORS.primarySoft,
  onPress,
}: CategoryCardProps) => {
  const { scale, onPressIn, onPressOut } = usePressScale(0.96);
  const source = TRADE_IMAGES[categoryKey] || TRADE_IMAGES.repair;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={title}
      >
        <View style={[styles.imageFrame, { backgroundColor: bgTint }]}>
          <Image source={source} style={styles.image} resizeMode="cover" />
        </View>
        <Text style={styles.label} numberOfLines={1}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 96,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  imageFrame: {
    width: 78,
    height: 70,
    borderRadius: RADII.md,
    overflow: 'hidden',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textInk,
    ...FONTS.bold,
    textAlign: 'center',
  },
});
