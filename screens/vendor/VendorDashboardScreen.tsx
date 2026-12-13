import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Briefcase,
  Clock,
  CheckCircle,
  DollarSign,
  QrCode,
  X
} from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS, RADII } from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { API_BASE_URL, API_ENDPOINTS, createApiUrl } from '../../services/api';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { GradientBox } from '../../components/ui/GradientBox';
import { EmptyState } from '../../components/ui/EmptyState';
import { AppBellIcon } from '../../components/AppIcons';

const VendorDashboardScreen = ({ navigation }: any) => {
  const { user, token } = useAuth();
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  const fetchVendorBookings = async () => {
    try {
      const response = await fetch(createApiUrl(API_ENDPOINTS.BOOKINGS), {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.bookings) {
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error('Error fetching vendor bookings:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchVendorBookings();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchVendorBookings();
  };

  // Calculate dynamic stats
  const activeJobs = bookings.filter(b => b.status === 'IN_PROGRESS');
  const pendingRequests = bookings.filter(b => b.status === 'PENDING' || b.status === 'CONFIRMED');
  const completedJobs = bookings.filter(b => b.status === 'COMPLETED');
  
  const totalEarnings = completedJobs.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const stats = [
    { label: 'Active Jobs', value: activeJobs.length.toString(), icon: Briefcase, color: COLORS.primary },
    { label: 'Requests', value: pendingRequests.length.toString(), icon: Clock, color: COLORS.accent },
    { label: 'Completed', value: completedJobs.length.toString(), icon: CheckCircle, color: COLORS.success },
    { label: 'Earnings', value: `${totalEarnings.toLocaleString()} CFA`, icon: DollarSign, color: COLORS.info },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} tintColor={COLORS.white} />
        }
      >
        <GradientBox
          colors={GRADIENTS.header}
          style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 14, 26) }]}
        >
          <View style={styles.headerTopRow}>
            <View>
              <Text style={styles.greeting}>Allo Rapido Pro</Text>
              <Text style={styles.subGreeting}>Welcome back, {user?.firstName}</Text>
            </View>
            <TouchableOpacity style={styles.notifButton} onPress={() => navigation.navigate('Calendar')}>
              <AppBellIcon size={20} color={COLORS.white} />
              {pendingRequests.length > 0 ? <View style={styles.notifBadge} /> : null}
            </TouchableOpacity>
          </View>
        </GradientBox>

        <View style={styles.sheet}>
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
            <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {isLoading ? (
            <RowListSkeleton count={2} />
          ) : pendingRequests.length > 0 ? (
            pendingRequests.map((req) => {
              const clientName = `${req.client?.firstName} ${req.client?.lastName}`;
              return (
                <TouchableOpacity 
                  key={req.id} 
                  style={styles.requestCard} 
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('Chat', { 
                    recipientName: clientName, 
                    recipientId: req.clientId,
                    bookingId: req.id 
                  })}
                >
                  <View style={styles.requestInfo}>
                    <Text style={styles.clientName}>{clientName}</Text>
                    <Text style={styles.serviceText}>Order ID: #{req.id.slice(-6)}</Text>
                    <View style={styles.timeRow}>
                      <Clock size={14} color={COLORS.textMuted} />
                      <Text style={styles.timeText}>
                        {new Date(req.createdAt).toLocaleDateString()} {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.requestAction}>
                    <Text style={styles.priceText}>{req.totalAmount?.toLocaleString()} CFA</Text>
                    <View style={styles.statusLabelBadge}>
                      <Text style={styles.statusLabelText}>{req.status}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            <EmptyState
              variant="bookings"
              title="No pending requests"
              subtitle="New client booking requests for your trade will show up here automatically."
            />
          )}
        </View>

        {/* Active Jobs / Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Confirmed Orders / Active Jobs</Text>
          {isLoading ? (
            <RowListSkeleton count={1} />
          ) : activeJobs.length > 0 ? (
            activeJobs.map((job) => {
              const clientName = `${job.client?.firstName} ${job.client?.lastName}`;
              return (
                <TouchableOpacity 
                  key={job.id} 
                  style={styles.jobCard}
                  onPress={() => navigation.navigate('Chat', { 
                    recipientName: clientName, 
                    recipientId: job.clientId,
                    bookingId: job.id 
                  })}
                >
                  <View style={styles.jobHeader}>
                    <View>
                      <Text style={styles.jobClient}>{clientName}</Text>
                      <Text style={styles.jobService}>Order ID: #{job.id.slice(-6)}</Text>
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
                    <Text style={styles.priceTextSmall}>{job.totalAmount?.toLocaleString()} CFA</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyCardText}>No active jobs in progress.</Text>
            </View>
          )}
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
                  {selectedBooking && (
                    <QRCode
                      value={selectedBooking.securityCode}
                      size={200}
                      color={COLORS.textPrimary}
                      backgroundColor={COLORS.white}
                    />
                  )}
                </View>
                <Text style={styles.bookingId}>Order ID: #{selectedBooking?.id}</Text>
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

        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 42,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 26,
    ...FONTS.extraBold,
    color: COLORS.white,
  },
  subGreeting: {
    fontSize: SIZES.md,
    color: 'rgba(255,255,255,0.84)',
    marginTop: 2,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  scrollContent: {
    paddingBottom: 114,
  },
  sheet: {
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    padding: SIZES.spacing20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: SIZES.spacing24,
  },
  statCard: {
    width: '48.2%',
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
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
  statusLabelBadge: {
    backgroundColor: COLORS.primaryUltraLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusLabelText: {
    fontSize: 10,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  jobCard: {
    backgroundColor: COLORS.white,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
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
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.accent,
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
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyCardText: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    ...FONTS.medium,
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
