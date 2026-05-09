import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarOff, Search } from 'lucide-react-native';
import i18n from '../../utils/i18n';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const TABS = ['all', 'pending', 'confirmed', 'inProgress', 'completed'];

const BookingsScreen = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'all': return i18n.t('services.allServices');
      case 'pending': return i18n.t('bookings.pending');
      case 'confirmed': return i18n.t('bookings.confirmed');
      case 'inProgress': return i18n.t('bookings.inProgress');
      case 'completed': return i18n.t('bookings.completed');
      default: return tab;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('bookings.title')}</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {getTabLabel(tab)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
      >
        {/* Empty State */}
        <View style={styles.emptyState}>
          <View style={styles.emptyIconContainer}>
            <CalendarOff size={64} color={COLORS.primaryLight} />
          </View>
          <Text style={styles.emptyTitle}>{i18n.t('bookings.noBookings')}</Text>
          <Text style={styles.emptySubtitle}>{i18n.t('bookings.noBookingsDesc')}</Text>
          <TouchableOpacity style={styles.emptyButton} activeOpacity={0.8}>
            <Search size={18} color={COLORS.white} />
            <Text style={styles.emptyButtonText}>{i18n.t('home.getStarted')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  header: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing16,
    paddingBottom: SIZES.spacing8,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  tabsContainer: {
    backgroundColor: COLORS.background,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    ...SHADOWS.small,
  },
  tabsScroll: {
    paddingHorizontal: SIZES.spacing16,
    paddingVertical: SIZES.spacing12,
    gap: 8,
  },
  tab: {
    paddingVertical: SIZES.spacing8,
    paddingHorizontal: SIZES.spacing16,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.backgroundGray,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  activeTabText: {
    color: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.spacing20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SIZES.spacing48 * 2,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing24,
  },
  emptyTitle: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing8,
  },
  emptySubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.spacing24,
    paddingHorizontal: SIZES.spacing32,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.spacing12,
    paddingHorizontal: SIZES.spacing24,
    borderRadius: SIZES.radiusFull,
    gap: 8,
    ...SHADOWS.medium,
  },
  emptyButtonText: {
    color: COLORS.white,
    fontSize: SIZES.md,
    ...FONTS.semiBold,
  },
});

export default BookingsScreen;
