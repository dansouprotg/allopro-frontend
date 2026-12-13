import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  TrendingUp,
  ArrowDownLeft,
  Calendar,
} from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS, RADII } from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { API_BASE_URL } from '../../services/api';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { GradientBox } from '../../components/ui/GradientBox';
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
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.bookings) {
        // Only focus on completed bookings for earnings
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
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <GradientBox
        colors={GRADIENTS.header}
        style={[styles.balanceHeader, { paddingTop: Math.max(insets.top + 16, 28) }]}
      >
        <Text style={styles.balanceLabel}>Total Earned Value</Text>
        <Text style={styles.balanceValue}>{totalEarnings.toLocaleString()} CFA</Text>
        <View style={styles.balanceStats}>
          <View style={styles.statItem}>
            <TrendingUp size={16} color={COLORS.success} />
            <Text style={styles.statText}>Direct client payments</Text>
          </View>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>Payments are made directly by clients upon job completion.</Text>
        </View>
      </GradientBox>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity onPress={onRefresh}>
            <Calendar size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <RowListSkeleton count={3} />
        ) : bookings.length > 0 ? (
          <ScrollView 
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
            }
          >
            {bookings.map((tx) => {
              const clientName = `${tx.client?.firstName} ${tx.client?.lastName}`;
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
                    <Text style={[styles.txAmount, { color: COLORS.success }]}>
                      +{tx.totalAmount?.toLocaleString()} CFA
                    </Text>
                    <Text style={styles.txStatus}>Completed</Text>
                  </View>
                </View>
              );
            })}
            <View style={{ height: 112 }} />
          </ScrollView>
        ) : (
          <EmptyState
            variant="bookings"
            title="No transactions yet"
            subtitle="Completed client jobs and payout summaries will appear here."
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  balanceHeader: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 46,
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: SIZES.sm,
    ...FONTS.medium,
  },
  balanceValue: {
    color: COLORS.white,
    fontSize: 36,
    ...FONTS.bold,
    marginVertical: 8,
  },
  balanceStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: COLORS.white,
    fontSize: 12,
    ...FONTS.medium,
  },
  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: SIZES.radiusMd,
    marginTop: 10,
  },
  infoText: {
    color: COLORS.white,
    fontSize: 11,
    textAlign: 'center',
    ...FONTS.medium,
  },
  content: {
    flex: 1,
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    padding: SIZES.spacing20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.spacing20,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    marginBottom: 12,
    ...SHADOWS.small,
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
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  txDate: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  txAmountContainer: {
    alignItems: 'flex-end',
  },
  txAmount: {
    fontSize: SIZES.md,
    ...FONTS.bold,
  },
  txStatus: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
});

export default VendorEarningsScreen;
