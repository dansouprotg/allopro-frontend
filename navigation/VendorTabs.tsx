import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { 
  LayoutDashboard, 
  Wallet, 
  CalendarDays, 
  MessageSquare, 
  User as UserIcon,
  Wrench
} from 'lucide-react-native';
import i18n from '../utils/i18n';
import { COLORS, SIZES, FONTS } from '../constants/theme';

import VendorDashboardScreen from '../screens/vendor/VendorDashboardScreen';
import VendorEarningsScreen from '../screens/vendor/VendorEarningsScreen';
import ProfileScreen from '../screens/client/ProfileScreen';
import BookingsScreen from '../screens/client/BookingsScreen';
import ChatListScreen from '../screens/ChatListScreen';

const Tab = createBottomTabNavigator();

const VendorTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.tabBarInactive,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIcon: ({ focused, color, size }) => {
          let IconComponent;

          switch (route.name) {
            case 'Dashboard':
              IconComponent = LayoutDashboard;
              break;
            case 'Earnings':
              IconComponent = Wallet;
              break;
            case 'Services':
              IconComponent = Wrench;
              break;
            case 'Calendar':
              IconComponent = CalendarDays;
              break;
            case 'Messages':
              IconComponent = MessageSquare;
              break;
            case 'Profile':
              IconComponent = UserIcon;
              break;
            default:
              IconComponent = LayoutDashboard;
          }

          return (
            <View style={focused ? styles.activeIconContainer : undefined}>
              <IconComponent size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={VendorDashboardScreen}
        options={{ tabBarLabel: 'Jobs' }}
      />
      <Tab.Screen
        name="Earnings"
        component={VendorEarningsScreen}
        options={{ tabBarLabel: 'Earnings' }}
      />
      <Tab.Screen
        name="Calendar"
        component={BookingsScreen} // Reusing for now or can create specific one
        options={{ tabBarLabel: 'Schedule' }}
      />
      <Tab.Screen
        name="Messages"
        component={ChatListScreen}
        options={{ tabBarLabel: 'Messages' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: Platform.OS === 'android' ? 65 : 85,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'android' ? 10 : 28,
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    ...FONTS.medium,
    marginTop: 2,
  },
  activeIconContainer: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: SIZES.radiusFull,
    padding: 6,
    marginTop: -4,
  },
});

export default VendorTabs;
