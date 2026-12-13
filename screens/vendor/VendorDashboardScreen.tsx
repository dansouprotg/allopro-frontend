import React, { useEffect, useState } from 'react';
import {
  Modal,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Briefcase, CheckCircle, Clock, DollarSign, QrCode, X } from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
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
import { API_ENDPOINTS, createApiUrl } from '../../services/api';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { SectionHeader } from '../../components/ui/SectionHeader';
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
          Authorization: `Bearer ${token}`,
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

  const activeJobs = bookings.filter((b) => b.status === 'IN_PROGRESS');
  const pendingRequests = bookings.filter(
    (b) => b.status === 'PENDING' || b.status === 'CONFIRMED'
  );
  const completedJobs = bookings.filter((b) => b.status === 'COMPLETED');
  const totalEarnings = completedJobs.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const stats = [
    {
      label: 'Active Jobs',
      value: activeJobs.length.toString(),
      icon: Briefcase,
      color: COLORS.primary,
      bg: COLORS.primarySoft,
    },
    {
      label: 'Requests',
      value: pendingRequests.length.toString(),
      icon: Clock,
      color: COLORS.accent,
      bg: COLORS.accentSoft,
    },
    {
      label: 'Completed',
      value: completedJobs.length.toString(),
      icon: CheckCircle,
      color: COLORS.success,
      bg: COLORS.successLight,
    },
    {
      label: 'Earnings',
      value: `${totalEarnings.toLocaleString()} CFA`,
      icon: DollarSign,
      color: COLORS.primaryDeep,
      bg: COLORS.primaryUltraLight,
    },
  ];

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
        <ScreenHeader
          title="Allo Rapido Pro"
          subtitle={`Welcome back, ${user?.firstName || 'Artisan'}`}
          rightSlot={
            <TouchableOpacity
              style={styles.notifButton}
              onPress={() => navigation.navigate('Calendar')}
            >
              <AppBellIcon size={19} color={COLORS.white} />
              {pendingRequests.length > 0 ? <View style={styles.notifBadge} /> : null}
            </TouchableOpacity>
          }
        />

        <Sheet>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={[styles.statIconContainer, { backgroundColor: stat.bg }]}>
                  <stat.icon size={19} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <SectionHeader
              title="New Requests"
              actionLabel="View All"
              onActionPress={() => navigation.navigate('Calendar')}
            />

            {isLoading ? (
              <RowListSkeleton count={2} />
            ) : pendingRequests.length > 0 ? (
              pendingRequests.map((req) => {
                const clientName = `${req.client?.firstName || ''} ${req.client?.lastName || ''}`.trim();
                return (
                  <TouchableOpacity
                    key={req.id}
                    style={styles.requestCard}
                    activeOpacity={0.85}
                    onPress={() =>
                      navigation.navigate('Chat', {
                        recipientName: clientName,
                        recipientId: req.clientId,
                        bookingId: req.id,
                      })
                    }
                  >
                    <View style={styles.requestInfo}>
                      <Text style={styles.clientName}>{clientName}</Text>
                      <Text style={styles.serviceText}>
                        Order #{String(req.id).slice(-6)}
                      </Text>
                      <View style={styles.timeRow}>
                        <Clock size={13} color={COLORS.textMuted} />
                        <Text style={styles.timeText}>
                          {new Date(req.createdAt).toLocaleDateString()}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.requestAction}>
                      <Text style={styles.priceText}>
                        {req.totalAmount?.toLocaleString()} CFA
                      </Text>
                      <View style={styles.statusLabelBadge}>
                        <Text style={styles.statusLabelText}>{req.status}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
            ) : (
              <EmptyState
                compact
                variant="bookings"
                title="No pending requests"
                subtitle="New client booking requests for your trade will show up here automatically."
              />
            )}
          </View>

          <View style={styles.section}>
            <SectionHeader title="Active Jobs" />
            {isLoading ? (
              <RowListSkeleton count={1} />
            ) : activeJobs.length > 0 ? (
              activeJobs.map((job) => {
                const clientName = `${job.client?.firstName || ''} ${job.client?.lastName || ''}`.trim();
                return (
                  <TouchableOpacity
                    key={job.id}
                    style={styles.jobCard}
                    onPress={() =>
                      navigation.navigate('Chat', {
                        recipientName: clientName,
                        recipientId: job.clientId,
                        bookingId: job.id,
                      })
                    }
                  >
                    <View style={styles.jobHeader}>
                      <View>
                        <Text style={styles.jobClient}>{clientName}</Text>
                        <Text style={styles.jobService}>
                          Order #{String(job.id).slice(-6)}
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={styles.qrBtn}
                        onPress={() => {
                          setSelectedBooking(job);
                          setShowQRModal(true);
                        }}
                      >
                        <QrCode size={18} color={COLORS.primaryDeep} />
                        <Text style={styles.qrBtnText}>Show QR</Text>
                      </TouchableOpacity>
                    </View>
                    <View style={styles.jobFooter}>
                      <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>{job.status}</Text>
                      </View>
                      <Text style={styles.priceTextSmall}>
                        {job.totalAmount?.toLocaleString()} CFA
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })
            ) : (
              <EmptyState
                compact
                variant="providers"
                title="No active jobs in progress"
                subtitle="Confirmed jobs you start via QR scan appear here."
              />
            )}
          </View>
        </Sheet>
      </ScrollView>

      <Modal
        visible={showQRModal}
        transparent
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
                Show this code to the client to start or complete the job.
              </Text>
              <View style={styles.qrWrapper}>
                {selectedBooking ? (
                  <QRCode
                    value={selectedBooking.securityCode}
                    size={200}
                    color={COLORS.textPrimary}
                    backgroundColor={COLORS.white}
                  />
                ) : null}
              </View>
              <Text style={styles.bookingId}>Order #{selectedBooking?.id}</Text>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={() => setShowQRModal(false)}>
              <Text style={styles.closeBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: SPACING.xl,
  },
  statCard: {
    width: '48.2%',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  requestCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 10,
    ...SHADOWS.soft,
  },
  requestInfo: {
    flex: 1,
    paddingRight: 8,
  },
  clientName: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  serviceText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  timeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  requestAction: {
    alignItems: 'flex-end',
    gap: 6,
  },
  priceText: {
    fontSize: 15,
    color: COLORS.primaryDeep,
    ...FONTS.extraBold,
  },
  statusLabelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primarySoft,
  },
  statusLabelText: {
    fontSize: 10,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  jobCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 10,
    ...SHADOWS.soft,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobClient: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  jobService: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  qrBtn: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
  },
  qrBtnText: {
    fontSize: 12.5,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  jobFooter: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.accentSoft,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.accentDark,
    ...FONTS.bold,
  },
  priceTextSmall: {
    fontSize: 15,
    color: COLORS.primaryDeep,
    ...FONTS.extraBold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    padding: SPACING.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },
  qrContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  qrInstruction: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  qrWrapper: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  bookingId: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
  },
  closeBtn: {
    minHeight: 50,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    color: COLORS.white,
    fontSize: 15,
    ...FONTS.bold,
  },
});

export default VendorDashboardScreen;
