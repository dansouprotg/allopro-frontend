import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { AppChevronRightIcon } from '../AppIcons';

interface ListRowProps {
  icon: React.ReactNode;
  iconBg?: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showChevron?: boolean;
  showDivider?: boolean;
}

export const ListRow = ({
  icon,
  iconBg = COLORS.primarySoft,
  title,
  subtitle,
  onPress,
  showChevron = true,
  showDivider = false,
}: ListRowProps) => {
  const Container: any = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[styles.row, showDivider && styles.divider]}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <View style={[styles.iconChip, { backgroundColor: iconBg }]}>{icon}</View>
      <View style={styles.textCol}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {showChevron && onPress ? <AppChevronRightIcon size={18} color={COLORS.textMuted} /> : null}
    </Container>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    gap: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  iconChip: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textCol: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    ...FONTS.medium,
    marginTop: 2,
  },
});
