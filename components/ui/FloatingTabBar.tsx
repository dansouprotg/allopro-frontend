import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  COLORS,
  FONTS,
  GRADIENTS,
  RADII,
  SHADOWS,
  TAB_BAR_HEIGHT,
} from '../../constants/theme';
import { useReducedMotion } from '../../hooks/useMotion';
import {
  AppBriefcaseIcon,
  AppCalendarIcon,
  AppChatIcon,
  AppGridIcon,
  AppHomeIcon,
  AppUserIcon,
  AppWalletIcon,
} from '../AppIcons';
import { GradientBox } from './GradientBox';

function getTabIcon(routeName: string, color: string, size: number, filled: boolean) {
  switch (routeName) {
    case 'Home':
      return <AppHomeIcon size={size} color={color} filled={filled} />;
    case 'Services':
      return <AppGridIcon size={size} color={color} filled={filled} />;
    case 'Bookings':
    case 'Calendar':
      return <AppCalendarIcon size={size} color={color} filled={filled} />;
    case 'Messages':
      return <AppChatIcon size={size} color={color} filled={filled} />;
    case 'Dashboard':
      return <AppBriefcaseIcon size={size} color={color} filled={filled} />;
    case 'Earnings':
      return <AppWalletIcon size={size} color={color} filled={filled} />;
    case 'Profile':
    default:
      return <AppUserIcon size={size} color={color} filled={filled} />;
  }
}

const TabSlotButton = ({
  label,
  routeName,
  isFocused,
  onPress,
}: {
  label: string;
  routeName: string;
  isFocused: boolean;
  onPress: () => void;
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();

  const handlePress = () => {
    if (!reduced) {
      Animated.sequence([
        Animated.timing(scale, { toValue: 0.9, duration: 80, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 24, bounciness: 8 }),
      ]).start();
    }
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={styles.tabSlot}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Animated.View
        style={[
          styles.iconPill,
          isFocused && styles.iconPillActive,
          { transform: [{ scale }] },
        ]}
      >
        {getTabIcon(
          routeName,
          isFocused ? COLORS.primaryDeep : COLORS.tabBarInactive,
          20,
          isFocused
        )}
      </Animated.View>
      <Text
        style={[
          styles.label,
          { color: isFocused ? COLORS.primaryDeep : COLORS.tabBarInactive },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

/**
 * Floating rounded bottom nav bar with consistent raised circular brand-red center button.
 */
export const FloatingTabBar = ({
  state,
  descriptors,
  navigation,
  centerRouteName,
}: BottomTabBarProps & { centerRouteName: string }) => {
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, 12) + 4;
  const centerScale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();

  return (
    <View style={[styles.wrapper, { bottom: bottomOffset }]} pointerEvents="box-none">
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title || route.name;
          const isFocused = state.index === index;
          const isCenter = route.name === centerRouteName;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isCenter) {
            const handleCenterPress = () => {
              if (!reduced) {
                Animated.sequence([
                  Animated.timing(centerScale, { toValue: 0.92, duration: 80, useNativeDriver: true }),
                  Animated.spring(centerScale, { toValue: 1, useNativeDriver: true, speed: 22, bounciness: 8 }),
                ]).start();
              }
              onPress();
            };

            return (
              <TouchableOpacity
                key={route.key}
                onPress={handleCenterPress}
                activeOpacity={0.92}
                style={styles.centerSlot}
                accessibilityRole="button"
                accessibilityLabel={label}
              >
                <Animated.View
                  style={[styles.centerOuterRing, { transform: [{ scale: centerScale }] }]}
                >
                  <GradientBox colors={GRADIENTS.cta} style={styles.centerButton}>
                    {getTabIcon(route.name, COLORS.white, 24, true)}
                  </GradientBox>
                </Animated.View>
                <Text
                  style={[
                    styles.centerLabel,
                    { color: isFocused ? COLORS.accentDark : COLORS.textSecondary },
                  ]}
                  numberOfLines={1}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <TabSlotButton
              key={route.key}
              label={label}
              routeName={route.name}
              isFocused={isFocused}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    height: TAB_BAR_HEIGHT,
    backgroundColor: COLORS.white,
    borderRadius: RADII.nav,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
    ...SHADOWS.float,
  },
  tabSlot: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPill: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  iconPillActive: {
    backgroundColor: COLORS.primarySoft,
  },
  centerSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -22,
    paddingBottom: 6,
  },
  centerOuterRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.white,
    padding: 4,
    borderWidth: 2,
    borderColor: 'rgba(229, 77, 75, 0.2)',
    ...SHADOWS.float,
  },
  centerButton: {
    flex: 1,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 10.5,
    marginTop: 2,
    ...FONTS.bold,
  },
  centerLabel: {
    fontSize: 10.5,
    marginTop: 3,
    ...FONTS.bold,
  },
});
