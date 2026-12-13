import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { COLORS, FONTS, SPACING, TYPOGRAPHY } from '../../constants/theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export const SectionHeader = ({
  title,
  actionLabel,
  onActionPress,
  style,
}: SectionHeaderProps) => {
  return (
    <View style={[styles.row, style]}>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {actionLabel && onActionPress ? (
        <TouchableOpacity
          onPress={onActionPress}
          style={styles.actionBtn}
          activeOpacity={0.75}
          accessibilityRole="button"
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : actionLabel ? (
        <Text style={styles.countText}>{actionLabel}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    flex: 1,
    paddingRight: 8,
  },
  actionBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingLeft: 12,
  },
  actionText: {
    fontSize: 14,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  countText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primaryDeep,
    fontWeight: '700',
  },
});
