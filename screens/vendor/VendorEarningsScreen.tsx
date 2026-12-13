import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowDownLeft, TrendingUp } from 'lucide-react-native';
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
  getTabBarBottomPadding,
} from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { API_BASE_URL } from '../../services/api';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { EmptyState } from '../../components/ui/EmptyState';

const VendorEarningsScreen = () => {
  const { token } = useAuth();
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchEarnings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.bookings) {
        setBookings(data.bookings.filter((b: any) => b.status === 'COMPLETED'));
      }
    } catch (error) {
      console.error('Error fetching earnings bookings:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEarnings();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEarnings();
  };

  const totalEarnings = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: getTabBarBottomPadding(insets.bottom) }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.white}
          />
        }
      >
        <ScreenHeader title="Earnings" subtitle="Completed jobs summary">
          <View style={styles.balanceHero}>
            <Text style={styles.balanceValue}>{totalEarnings.toLocaleString()} CFA</Text>
            <View style={styles.balancePill}>
              <TrendingUp size={15} color={COLORS.successLight} />
              <Text style={styles.balancePillText}>Direct client payments</Text>
            </View>
          </View>
        </ScreenHeader>

        <Sheet>
          <SectionHeader
            title="Recent Transactions"
            actionLabel="Refresh"
            onActionPress={onRefresh}
          />

          {isLoading ? (
            <RowListSkeleton count={3} />
          ) : bookings.length > 0 ? (
            <View style={styles.listStack}>
              {bookings.map((tx) => {
                const clientName = `${tx.client?.firstName || ''} ${tx.client?.lastName || ''}`.trim();
                return (
                  <View key={tx.id} style={styles.transactionItem}>
                    <View style={[styles.iconBox, { backgroundColor: COLORS.successLight }]}>
                      <ArrowDownLeft size={20} color={COLORS.success} />
                    </View>
                    <View style={styles.txInfo}>
                      <Text style={styles.txService}>{clientName}</Text>
                      <Text style={styles.txDate}>
                        {new Date(tx.completedAt || tx.updatedAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <View style={styles.txAmountContainer}>
                      <Text style={styles.txAmount}>
                        +{tx.totalAmount?.toLocaleString()} CFA
                      </Text>
                      <Text style={styles.txStatus}>Completed</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <EmptyState
              variant="bookings"
              title="No transactions yet"
              subtitle="Completed client jobs and payout summaries will appear here."
            />
          )}
        </Sheet>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  balanceHero: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  balanceValue: {
    ...TYPOGRAPHY.display,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.white,
  },
  balancePill: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  balancePillText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.white,
    ...FONTS.bold,
  },
  listStack: {
    gap: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  txInfo: {
    flex: 1,
  },
  txService: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  txDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  txAmountContainer: {
    alignItems: 'flex-end',
  },
  txAmount: {
    fontSize: 15,
    color: COLORS.success,
    ...FONTS.extraBold,
  },
  txStatus: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});

export default VendorEarningsScreen;
