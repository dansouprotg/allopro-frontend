import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS } from '../../constants/theme';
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

function getTabIcon(routeName: string, color: string, size: number) {
  switch (routeName) {
    case 'Home':
      return <AppHomeIcon size={size} color={color} />;
    case 'Services':
      return <AppGridIcon size={size} color={color} />;
    case 'Bookings':
    case 'Calendar':
      return <AppCalendarIcon size={size} color={color} />;
    case 'Messages':
      return <AppChatIcon size={size} color={color} />;
    case 'Dashboard':
      return <AppBriefcaseIcon size={size} color={color} />;
    case 'Earnings':
      return <AppWalletIcon size={size} color={color} />;
    case 'Profile':
    default:
      return <AppUserIcon size={size} color={color} />;
  }
}

/**
 * Qwash-style floating rounded bottom navigation bar with a raised circular center CTA tab (Reference A).
 */
export const FloatingTabBar = ({
  state,
  descriptors,
  navigation,
  centerRouteName,
}: BottomTabBarProps & { centerRouteName: string }) => {
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, Platform.OS === 'android' ? 12 : 16);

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
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                activeOpacity={0.9}
                style={styles.centerSlot}
                accessibilityRole="button"
                accessibilityLabel={label}
              >
                <View style={styles.centerOuterRing}>
                  <GradientBox
                    colors={isFocused ? GRADIENTS.cta : GRADIENTS.header}
                    style={styles.centerButton}
                  >
                    {getTabIcon(route.name, COLORS.white, 24)}
                  </GradientBox>
                </View>
                <Text
                  style={[styles.label, { color: isFocused ? COLORS.accent : COLORS.primaryDeep }]}
                  numberOfLines={1}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.75}
              style={styles.tabSlot}
              accessibilityRole="button"
              accessibilityLabel={label}
            >
              <View style={[styles.iconPill, isFocused && styles.iconPillActive]}>
                {getTabIcon(
                  route.name,
                  isFocused ? COLORS.primaryDeep : COLORS.tabBarInactive,
                  20
                )}
              </View>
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
    height: 70,
    backgroundColor: COLORS.white,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    ...SHADOWS.large,
  },
  tabSlot: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPill: {
    paddingHorizontal: 12,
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
    marginTop: -26,
    paddingBottom: 6,
  },
  centerOuterRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.white,
    padding: 4,
    ...SHADOWS.medium,
  },
  centerButton: {
    flex: 1,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 10,
    marginTop: 2,
    ...FONTS.bold,
  },
});
