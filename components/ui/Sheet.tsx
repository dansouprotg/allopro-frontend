import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS, RADII, SPACING } from '../../constants/theme';

interface SheetProps {
  children: React.ReactNode;
  style?: ViewStyle;
  noPadding?: boolean;
}

/**
 * Qwash-style white content sheet with 32px top radius overlapping the ScreenHeader by 28px.
 */
export const Sheet = ({ children, style, noPadding = false }: SheetProps) => {
  return (
    <View
      style={[
        styles.sheet,
        !noPadding && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    marginTop: -28,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
  },
  padded: {
    paddingHorizontal: SPACING.screenPadding,
    paddingTop: SPACING.xl,
  },
});
