import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { COLORS, FONTS, RADII } from '../../constants/theme';

const AVATARS = [
  { bg: '#EDF2FE', skin: '#8D5524', cap: '#E54D4B', shirt: '#3A6DF0', hair: false },
  { bg: '#FEF1F1', skin: '#C68642', cap: '#1D4ED8', shirt: '#E54D4B', hair: true },
  { bg: '#EDF2FE', skin: '#5C3818', cap: '#E54D4B', shirt: '#1D4ED8', hair: false },
  { bg: '#FFF6F5', skin: '#A5693D', cap: '#3A6DF0', shirt: '#172554', hair: true },
  { bg: '#F4F7FE', skin: '#7A4924', cap: '#E54D4B', shirt: '#2563EB', hair: false },
  { bg: '#FEF1F1', skin: '#B87A4B', cap: '#E54D4B', shirt: '#1D4ED8', hair: true },
];

/**
 * 6 diverse flat-vector illustrated avatars (1:1) matching the Allo Rapido mascot family.
 */
export const Avatar = ({
  index = 0,
  size = 54,
  ring = false,
  badgeText,
}: {
  index?: number;
  size?: number;
  ring?: boolean;
  badgeText?: string;
}) => {
  const c = AVATARS[Math.abs(index) % AVATARS.length];
  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
          ring && styles.ring,
        ]}
      >
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="32" fill={c.bg} />
          <Path d="M12 64C12 50 20 44 32 44C44 44 52 50 52 64H12Z" fill="#FFFFFF" />
          <Path d="M18 64C18 52 24 46 32 46C40 46 46 52 46 64H18Z" fill={c.shirt} />
          <Rect x="27" y="36" width="10" height="9" rx="4" fill={c.skin} />
          {c.hair ? (
            <Path
              d="M17 32C17 22 23 16 32 16C41 16 47 22 47 32C47 38 44 42 40 42H24C20 42 17 38 17 32Z"
              fill="#2A1B12"
            />
          ) : null}
          <Circle cx="32" cy="28" r="12" fill={c.skin} />
          <Path d="M20 24C20 16.5 25.4 12 32 12C38.6 12 44 16.5 44 24H20Z" fill={c.cap} />
          <Rect x="18" y="22" width="28" height="4" rx="2" fill={c.cap} />
          <Circle cx="27.5" cy="29" r="1.6" fill="#0F172A" />
          <Circle cx="36.5" cy="29" r="1.6" fill="#0F172A" />
          <Path
            d="M28.5 33.5C30 35.5 34 35.5 35.5 33.5"
            stroke="#0F172A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </Svg>
      </View>
      {badgeText ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    overflow: 'hidden',
    backgroundColor: COLORS.primarySoft,
  },
  ring: {
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  badge: {
    marginTop: -12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  badgeText: {
    fontSize: 10,
    color: COLORS.white,
    ...FONTS.bold,
  },
});
