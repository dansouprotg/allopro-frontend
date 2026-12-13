import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, GRADIENTS, RADII, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { GradientBox } from './GradientBox';
import { AppChevronLeftIcon } from '../AppIcons';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  onBack?: () => void;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
  hasSearchOverlap?: boolean;
  bottomExtra?: number;
  style?: ViewStyle;
}

/**
 * Full-bleed safe-area aware gradient header that overlaps cleanly into a 32px white Sheet.
 */
export const ScreenHeader = ({
  title,
  subtitle,
  badgeText,
  onBack,
  leftSlot,
  rightSlot,
  children,
  hasSearchOverlap = false,
  bottomExtra = 0,
  style,
}: ScreenHeaderProps) => {
  const insets = useSafeAreaInsets();
  const topPad = Math.max(insets.top, 24) + 12;
  const bottomPad = (hasSearchOverlap ? 54 : 44) + bottomExtra;

  return (
    <GradientBox
      colors={GRADIENTS.header}
      decorCircles
      style={[
        styles.header,
        {
          paddingTop: topPad,
          paddingBottom: bottomPad,
        },
        style,
      ]}
    >
      {(onBack || leftSlot || rightSlot || badgeText) && (
        <View style={styles.topRow}>
          <View style={styles.leftRow}>
            {onBack ? (
              <TouchableOpacity
                onPress={onBack}
                style={styles.iconBtn}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Back"
              >
                <AppChevronLeftIcon size={22} color={COLORS.white} />
              </TouchableOpacity>
            ) : null}
            {leftSlot}
          </View>

          <View style={styles.rightRow}>
            {badgeText ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badgeText}</Text>
              </View>
            ) : null}
            {rightSlot}
          </View>
        </View>
      )}

      {title ? (
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={2}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : null}

      {children}
    </GradientBox>
  );
};

const styles = StyleSheet.create({
  header: {
    width: '100%',
    paddingHorizontal: SPACING.screenPadding,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  badgeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.white,
    fontWeight: '700',
  },
  titleBlock: {
    marginTop: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.white,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: 'rgba(255,255,255,0.84)',
    marginTop: 4,
  },
});
