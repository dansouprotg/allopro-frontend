import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import i18n from '../utils/i18n';
import { FloatingTabBar } from '../components/ui/FloatingTabBar';

import VendorDashboardScreen from '../screens/vendor/VendorDashboardScreen';
import VendorEarningsScreen from '../screens/vendor/VendorEarningsScreen';
import ProfileScreen from '../screens/client/ProfileScreen';
import BookingsScreen from '../screens/client/BookingsScreen';
import ChatListScreen from '../screens/ChatListScreen';

const Tab = createBottomTabNavigator();

const VendorTabs = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} centerRouteName="Calendar" />}
      screenOptions={{
        headerShown: false,
      }}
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
        component={BookingsScreen}
        options={{ tabBarLabel: 'Schedule' }}
      />
      <Tab.Screen
        name="Messages"
        component={ChatListScreen}
        options={{ tabBarLabel: i18n.t('tabs.messages') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: i18n.t('tabs.profile') }}
      />
    </Tab.Navigator>
  );
};

export default VendorTabs;
