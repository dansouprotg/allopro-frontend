import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  DollarSign,
  ChevronRight,
  Bell,
  QrCode,
  X
} from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
import { Modal } from 'react-native';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import { useAuth } from '../../store/authStore';


const VendorDashboardScreen = ({ navigation }: any) => {
  const { user } = useAuth();

  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  
  const stats = [
    { label: 'Active Jobs', value: '3', icon: Briefcase, color: COLORS.primary },
    { label: 'Requests', value: '5', icon: Clock, color: COLORS.accent },
    { label: 'Completed', value: '28', icon: CheckCircle, color: COLORS.success },
    { label: 'Earnings', value: '45k CFA', icon: DollarSign, color: COLORS.info },
  ];

  const requests = [
    { id: '1', client: 'Chidi Okoro', service: 'Plumbing Repair', time: 'Today, 2:00 PM', price: '5,500 CFA' },
    { id: '2', client: 'Fatima Musa', service: 'Leaking Tap', time: 'Tomorrow, 10:00 AM', price: '3,000 CFA' },
  ];

  const activeJobs = [
    { id: '1', client: 'Ayo Balogun', service: 'Kitchen Sink Installation', status: 'In Progress', progress: 0.6 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Vendor Dashboard</Text>
          <Text style={styles.subGreeting}>Welcome back, {user?.firstName}</Text>
        </View>
        <TouchableOpacity style={styles.notifButton}>
          <Bell size={24} color={COLORS.textPrimary} />
          <View style={styles.notifBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                <stat.icon size={20} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Booking Requests */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Requests</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {requests.map((req) => (
            <TouchableOpacity 
              key={req.id} 
              style={styles.requestCard} 
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Chat', { recipientName: req.client, bookingId: req.id })}
            >
              <View style={styles.requestInfo}>
                <Text style={styles.clientName}>{req.client}</Text>
                <Text style={styles.serviceText}>{req.service}</Text>
                <View style={styles.timeRow}>
                  <Clock size={14} color={COLORS.textMuted} />
                  <Text style={styles.timeText}>{req.time}</Text>
                </View>
              </View>
              <View style={styles.requestAction}>
                <Text style={styles.priceText}>{req.price}</Text>
                <TouchableOpacity style={styles.acceptBtn}>
                  <Text style={styles.acceptBtnText}>Accept</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Active Jobs / Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Confirmed Orders</Text>
          {activeJobs.map((job) => (
            <TouchableOpacity key={job.id} style={styles.jobCard}>
              <View style={styles.jobHeader}>
                <View>
                  <Text style={styles.jobClient}>{job.client}</Text>
                  <Text style={styles.jobService}>{job.service}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.qrBtn}
                  onPress={() => {
                    setSelectedBooking(job);
                    setShowQRModal(true);
                  }}
                >
                  <QrCode size={20} color={COLORS.primary} />
                  <Text style={styles.qrBtnText}>Show QR</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.jobFooter}>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{job.status}</Text>
                </View>
                <Text style={styles.priceTextSmall}>5,500 CFA</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* QR Modal */}
        <Modal
          visible={showQRModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowQRModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Security QR Code</Text>
                <TouchableOpacity onPress={() => setShowQRModal(false)}>
                  <X size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.qrContainer}>
                <Text style={styles.qrInstruction}>
                  Show this code to the client to start/end the job.
                </Text>
                <View style={styles.qrWrapper}>
                  <QRCode
                    value={`allopro-job-${selectedBooking?.id || 'demo'}`}
                    size={200}
                    color={COLORS.textPrimary}
                    backgroundColor={COLORS.white}
                  />
                </View>
                <Text style={styles.bookingId}>Order ID: #{selectedBooking?.id || '2839'}</Text>
              </View>

              <TouchableOpacity 
                style={styles.closeBtn}
                onPress={() => setShowQRModal(false)}
              >
                <Text style={styles.closeBtnText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <View style={{ height: 40 }} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  greeting: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  subGreeting: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.backgroundGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  scrollContent: {
    padding: SIZES.spacing20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: SIZES.spacing24,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  section: {
    marginBottom: SIZES.spacing24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.spacing12,
  },
  sectionTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  seeAllText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.medium,
  },
  requestCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  requestInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  serviceText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginVertical: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  timeText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  requestAction: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.success,
    marginBottom: 8,
  },
  acceptBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusSm,
  },
  acceptBtnText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    ...FONTS.bold,
  },
  jobCard: {
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  jobClient: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  jobService: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  statusBadge: {
    backgroundColor: COLORS.primaryUltraLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  qrBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primaryUltraLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: SIZES.radiusSm,
  },
  qrBtnText: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  priceTextSmall: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
    color: COLORS.success,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: SIZES.spacing24,
    minHeight: 450,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  modalTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  qrContainer: {
    alignItems: 'center',
  },
  qrInstruction: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 30,
  },
  qrWrapper: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    ...SHADOWS.medium,
    marginBottom: 20,
  },
  bookingId: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  closeBtn: {
    backgroundColor: COLORS.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    marginTop: 40,
  },
  closeBtnText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
});

export default VendorDashboardScreen;
