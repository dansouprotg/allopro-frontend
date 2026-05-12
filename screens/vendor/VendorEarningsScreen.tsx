import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft,
  Calendar,
  Wallet
} from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const VendorEarningsScreen = () => {
  const transactions = [
    { id: '1', type: 'Credit', amount: '5,500 CFA', service: 'Plumbing', date: '2 hours ago', status: 'Completed' },
    { id: '2', type: 'Credit', amount: '12,000 CFA', service: 'Electrical', date: 'Yesterday', status: 'Completed' },
    { id: '3', type: 'Debit', amount: '1,500 CFA', service: 'Matching Fee', date: 'May 8, 2024', status: 'Processed' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Wallet Balance Header */}
      <View style={styles.balanceHeader}>
        <Text style={styles.balanceLabel}>Total Earned Value</Text>
        <Text style={styles.balanceValue}>48,500 CFA</Text>
        <View style={styles.balanceStats}>
          <View style={styles.statItem}>
            <TrendingUp size={16} color={COLORS.success} />
            <Text style={styles.statText}>+12k CFA this week</Text>
          </View>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>Payments are made directly by clients upon job completion.</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Calendar size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {transactions.map((tx) => (
            <View key={tx.id} style={styles.transactionItem}>
              <View style={[
                styles.iconBox, 
                { backgroundColor: tx.type === 'Credit' ? COLORS.successLight : COLORS.errorLight }
              ]}>
                {tx.type === 'Credit' ? (
                  <ArrowDownLeft size={20} color={COLORS.success} />
                ) : (
                  <ArrowUpRight size={20} color={COLORS.error} />
                )}
              </View>
              <View style={styles.txInfo}>
                <Text style={styles.txService}>{tx.service}</Text>
                <Text style={styles.txDate}>{tx.date}</Text>
              </View>
              <View style={styles.txAmountContainer}>
                <Text style={[
                  styles.txAmount,
                  { color: tx.type === 'Credit' ? COLORS.success : COLORS.error }
                ]}>
                  {tx.type === 'Credit' ? '+' : '-'}{tx.amount}
                </Text>
                <Text style={styles.txStatus}>{tx.status}</Text>
              </View>
            </View>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  balanceHeader: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing24,
    paddingBottom: SIZES.spacing32,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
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
  withdrawBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: SIZES.radiusMd,
    gap: 10,
    ...SHADOWS.medium,
  },
  withdrawText: {
    color: COLORS.primary,
    fontSize: SIZES.base,
    ...FONTS.bold,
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
});

export default VendorEarningsScreen;
