import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import i18n from '../utils/i18n';
import { FloatingTabBar } from '../components/ui/FloatingTabBar';

import HomeScreen from '../screens/client/HomeScreen';
import ServicesScreen from '../screens/ServicesScreen';
import BookingsScreen from '../screens/client/BookingsScreen';
import ProfileScreen from '../screens/client/ProfileScreen';
import ChatListScreen from '../screens/ChatListScreen';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} centerRouteName="Services" />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: i18n.t('tabs.home') }}
      />
      <Tab.Screen
        name="Bookings"
        component={BookingsScreen}
        options={{ tabBarLabel: i18n.t('tabs.bookings') }}
      />
      <Tab.Screen
        name="Services"
        component={ServicesScreen}
        options={{ tabBarLabel: i18n.t('tabs.services') }}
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

export default MainTabs;
