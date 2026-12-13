import React from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '../../constants/theme';
import { usePressScale } from '../../hooks/useMotion';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'dangerOutline';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  style,
}: ButtonProps) => {
  const { scale, onPressIn, onPressOut } = usePressScale(0.97);
  const isOutline = variant === 'outline' || variant === 'dangerOutline';

  const containerStyle = [
    styles.base,
    variant === 'primary' && styles.primary,
    variant === 'secondary' && styles.secondary,
    variant === 'outline' && styles.outline,
    variant === 'dangerOutline' && styles.dangerOutline,
    (disabled || loading) && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.text,
    !isOutline && styles.textLight,
    variant === 'outline' && { color: COLORS.primaryDeep },
    variant === 'dangerOutline' && { color: COLORS.error },
  ];

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={containerStyle}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled || loading}
        activeOpacity={0.88}
        accessibilityRole="button"
        accessibilityLabel={title}
      >
        {loading ? (
          <ActivityIndicator color={isOutline ? COLORS.primary : COLORS.white} size="small" />
        ) : (
          <>
            {icon}
            <Text style={textStyle}>{title}</Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primary: {
    backgroundColor: COLORS.accent,
    ...SHADOWS.soft,
  },
  secondary: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.soft,
  },
  outline: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  dangerOutline: {
    backgroundColor: COLORS.accentLight,
    borderWidth: 1.5,
    borderColor: 'rgba(229, 77, 75, 0.45)',
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 15,
    ...FONTS.bold,
  },
  textLight: {
    color: COLORS.white,
  },
});
