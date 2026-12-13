import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface GradientBoxProps {
  colors?: readonly [string, string, ...string[]];
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
}

/**
 * Pure react-native-svg gradient container (100% Expo OTA safe, no native linear-gradient dependency).
 */
export const GradientBox = ({
  colors = ['#172554', '#1D4ED8', '#3A6DF0'],
  style,
  children,
}: GradientBoxProps) => {
  const stopCount = Math.max(colors.length - 1, 1);

  return (
    <View style={[styles.container, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="alloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            {colors.map((c, idx) => (
              <Stop
                key={`${c}-${idx}`}
                offset={`${Math.round((idx / stopCount) * 100)}%`}
                stopColor={c}
                stopOpacity="1"
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#alloGrad)" />
      </Svg>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
});
