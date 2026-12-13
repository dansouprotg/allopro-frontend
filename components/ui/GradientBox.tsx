import React, { useId, useState } from 'react';
import { Dimensions, LayoutChangeEvent, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface GradientBoxProps {
  colors?: readonly [string, string, ...string[]];
  style?: ViewStyle | (ViewStyle | false | null | undefined)[];
  decorCircles?: boolean;
  children?: React.ReactNode;
}

const SCREEN_WIDTH = Dimensions.get('window').width;

/**
 * Pixel-measured pure react-native-svg gradient container (100% Expo OTA safe).
 * Measures exact layout width/height so Android never leaves a right-edge gap or clips SVG fills.
 */
export const GradientBox = ({
  colors = ['#172554', '#1D4ED8', '#3A6DF0'],
  style,
  decorCircles = false,
  children,
}: GradientBoxProps) => {
  const rawId = useId();
  const gradId = `alloGrad_${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [size, setSize] = useState({ width: SCREEN_WIDTH, height: 180 });

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0 && (Math.abs(width - size.width) > 1 || Math.abs(height - size.height) > 1)) {
      setSize({ width, height });
    }
  };

  const stopCount = Math.max(colors.length - 1, 1);

  return (
    <View
      onLayout={handleLayout}
      style={[styles.container, { backgroundColor: colors[0] }, style]}
    >
      <Svg
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        <Defs>
          <LinearGradient id={gradId} x1="0" y1="0" x2={String(size.width)} y2={String(size.height)} gradientUnits="userSpaceOnUse">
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
        <Rect x={0} y={0} width={size.width} height={size.height} fill={`url(#${gradId})`} />
        {decorCircles ? (
          <>
            <Circle cx={size.width * 0.92} cy={size.height * 0.16} r={96} fill="#60A5FA" fillOpacity={0.14} />
            <Circle cx={size.width * 0.12} cy={size.height * 0.82} r={72} fill="#FFFFFF" fillOpacity={0.07} />
          </>
        ) : null}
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
