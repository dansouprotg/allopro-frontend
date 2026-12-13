import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { AppCloseIcon, AppFilterIcon, AppSearchIcon } from '../AppIcons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  onFilterPress?: () => void;
  overlap?: boolean;
  style?: ViewStyle;
}

/**
 * Floating SearchBar that can straddle the header/sheet seam with matching cobalt-blue filter action.
 */
export const SearchBar = ({
  value,
  onChangeText,
  placeholder,
  onFilterPress,
  overlap = false,
  style,
}: SearchBarProps) => {
  return (
    <View style={[styles.row, overlap && styles.overlapRow, style]}>
      <View style={styles.pill}>
        <AppSearchIcon size={19} color={COLORS.primary} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
        />
        {value.length > 0 ? (
          <TouchableOpacity
            onPress={() => onChangeText('')}
            style={styles.clearBtn}
            accessibilityLabel="Clear search"
          >
            <AppCloseIcon size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {onFilterPress ? (
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={onFilterPress}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Browse all services"
        >
          <AppFilterIcon size={20} color={COLORS.white} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  overlapRow: {
    marginTop: -46,
    marginBottom: SPACING.md,
  },
  pill: {
    flex: 1,
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: 10,
  },
  clearBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
});
