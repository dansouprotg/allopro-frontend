import React, { useEffect, useState } from 'react';
import {
  Alert,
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
import { CameraView, useCameraPermissions } from 'expo-camera';
import i18n from '../../utils/i18n';
import { API_BASE_URL, API_ENDPOINTS, createApiUrl } from '../../services/api';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import {
  AppChatIcon,
  AppCheckIcon,
  AppClockIcon,
  AppCloseIcon,
  AppMapPinIcon,
  AppQrIcon,
} from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { Chip } from '../../components/ui/Chip';
import { ActiveBookingCard } from '../../components/ui/ActiveBookingCard';
import { EmptyState } from '../../components/ui/EmptyState';

const TABS = ['all', 'pending', 'confirmed', 'inProgress', 'completed'];

const BookingsScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showScanner, setShowScanner] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successStatus, setSuccessStatus] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);

  const fetchBookings = async () => {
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
      console.error('Error fetching bookings:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  const handleScanPress = async (booking: any) => {
    setCurrentBooking(booking);
    const { status } = await requestPermission();
    setShowScanner(status === 'granted');
  };

  const handleBarCodeScanned = async () => {
    setScanned(true);
    setShowScanner(false);

    const nextStatus = currentBooking.status === 'CONFIRMED' ? 'IN_PROGRESS' : 'COMPLETED';

    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings/${currentBooking.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === currentBooking.id ? { ...b, status: nextStatus } : b))
        );
        setSuccessStatus(nextStatus);
        setShowSuccess(true);

        setTimeout(() => {
          setShowSuccess(false);
          setScanned(false);
        }, 3000);
      } else {
        Alert.alert('Error', 'Failed to update job status. Please try again.');
        setScanned(false);
      }
    } catch (error) {
      Alert.alert('Error', 'Network error while updating job status.');
      setScanned(false);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'all') return true;
    const mappedStatus =
      activeTab === 'inProgress' ? 'IN_PROGRESS' : activeTab.toUpperCase();
    return b.status === mappedStatus;
  });

  const getTabLabel = (tab: string) => {
    if (tab === 'all') return 'All';
    return i18n.t(`bookings.${tab}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return COLORS.warning;
      case 'CONFIRMED':
        return COLORS.primary;
      case 'IN_PROGRESS':
        return COLORS.accent;
      case 'COMPLETED':
        return COLORS.success;
      default:
        return COLORS.textMuted;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.white}
          />
        }
      >
        <GradientBox
          colors={GRADIENTS.header}
          style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 14, 26) }]}
        >
          <Text style={styles.headerTitle}>{i18n.t('bookings.title')}</Text>
          <Text style={styles.headerSub}>Track arrival, QR check-in, and history</Text>
        </GradientBox>

        <View style={styles.sheet}>
          {/* Filter Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScroll}
          >
            {TABS.map((tab) => (
              <Chip
                key={tab}
                label={getTabLabel(tab)}
                active={activeTab === tab}
                onPress={() => setActiveTab(tab)}
              />
            ))}
          </ScrollView>

          {isLoading ? (
            <View style={{ paddingTop: 16 }}>
              <RowListSkeleton count={4} />
            </View>
          ) : filteredBookings.length > 0 ? (
            <View style={styles.listStack}>
              {filteredBookings.map((booking) => {
                const isVendor = user?.role === 'VENDOR';
                const displayName = isVendor
                  ? `${booking.client?.firstName || 'Client'} ${booking.client?.lastName || ''}`.trim()
                  : `${booking.vendor?.firstName || 'Pro'} ${booking.vendor?.lastName || ''}`.trim();
                const showTracker =
                  booking.status === 'CONFIRMED' || booking.status === 'IN_PROGRESS';

                return (
                  <View key={booking.id} style={styles.bookingCard}>
                    {showTracker ? (
                      <View style={{ marginBottom: 12 }}>
                        <ActiveBookingCard booking={booking} onPress={() => {}} />
                      </View>
                    ) : (
                      <View style={styles.cardHeader}>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.vendorName}>{displayName}</Text>
                          <Text style={styles.serviceText}>
                            Order #{String(booking.id).slice(-6)}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.statusBadge,
                            { backgroundColor: getStatusColor(booking.status) },
                          ]}
                        >
                          <Text style={styles.statusText}>{booking.status}</Text>
                        </View>
                      </View>
                    )}

                    <View style={styles.detailsRow}>
                      <View style={styles.detailItem}>
                        <AppClockIcon size={15} color={COLORS.primary} />
                        <Text style={styles.detailText}>
                          {new Date(booking.createdAt).toLocaleDateString()}{' '}
                          {new Date(booking.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Text>
                      </View>
                      {booking.clientAddress ? (
                        <View style={styles.detailItem}>
                          <AppMapPinIcon size={15} color={COLORS.accent} />
                          <Text style={styles.detailText} numberOfLines={1}>
                            {booking.clientAddress}
                          </Text>
                        </View>
                      ) : null}
                    </View>

                    <View style={styles.cardFooter}>
                      <Text style={styles.priceText}>
                        {booking.totalAmount?.toLocaleString() || '0'} CFA
                      </Text>
                      <View style={styles.actionButtons}>
                        <TouchableOpacity
                          style={styles.chatBtn}
                          onPress={() =>
                            navigation.navigate('Chat', {
                              recipientName: displayName,
                              recipientId: isVendor ? booking.clientId : booking.vendorId,
                              bookingId: booking.id,
                            })
                          }
                        >
                          <AppChatIcon size={18} color={COLORS.primary} />
                        </TouchableOpacity>

                        {!isVendor && booking.status === 'CONFIRMED' && (
                          <TouchableOpacity
                            style={styles.scanBtn}
                            onPress={() => handleScanPress(booking)}
                          >
                            <AppQrIcon size={17} color={COLORS.white} />
                            <Text style={styles.scanBtnText}>Start Job</Text>
                          </TouchableOpacity>
                        )}

                        {!isVendor && booking.status === 'IN_PROGRESS' && (
                          <TouchableOpacity
                            style={[styles.scanBtn, { backgroundColor: COLORS.success }]}
                            onPress={() => handleScanPress(booking)}
                          >
                            <AppCheckIcon size={17} color={COLORS.white} />
                            <Text style={styles.scanBtnText}>End Job</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={{ marginTop: 16 }}>
              <EmptyState
                variant="bookings"
                title={i18n.t('bookings.noBookings')}
                subtitle={i18n.t('bookings.noBookingsDesc')}
                ctaLabel={
                  user?.role === 'VENDOR' ? undefined : i18n.t('home.getStarted')
                }
                onCtaPress={
                  user?.role === 'VENDOR'
                    ? undefined
                    : () => navigation.navigate('Services')
                }
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Camera Modal */}
      <Modal
        visible={showScanner}
        animationType="slide"
        onRequestClose={() => setShowScanner(false)}
      >
        <View style={styles.scannerContainer}>
          <View style={[styles.scannerHeader, { paddingTop: Math.max(insets.top + 12, 40) }]}>
            <Text style={styles.scannerTitle}>Scan Vendor QR</Text>
            <TouchableOpacity onPress={() => setShowScanner(false)}>
              <AppCloseIcon size={24} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {permission === null ? (
            <Text style={styles.permissionText}>Requesting camera permission...</Text>
          ) : permission.granted === false ? (
            <Text style={styles.permissionText}>No access to camera</Text>
          ) : (
            <CameraView
              style={styles.camera}
              onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
              barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            >
              <View style={styles.overlay}>
                <View style={styles.unfocusedContainer} />
                <View style={styles.focusedContainer}>
                  <View style={styles.cornerTopLeft} />
                  <View style={styles.cornerTopRight} />
                  <View style={styles.cornerBottomLeft} />
                  <View style={styles.cornerBottomRight} />
                </View>
                <View style={styles.unfocusedContainer} />
              </View>
            </CameraView>
          )}

          <View style={styles.scannerFooter}>
            <Text style={styles.scannerHint}>
              Align the vendor's QR code within the frame to update job status.
            </Text>
          </View>
        </View>
      </Modal>

      {/* Success Overlay */}
      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.successOverlay}>
          <View style={styles.successContent}>
            <View
              style={[
                styles.successIconBox,
                {
                  backgroundColor:
                    successStatus === 'IN_PROGRESS' ? COLORS.accent : COLORS.success,
                },
              ]}
            >
              <AppCheckIcon size={44} color={COLORS.white} />
            </View>
            <Text style={styles.successTitle}>
              {successStatus === 'IN_PROGRESS' ? 'Job Started!' : 'Job Completed!'}
            </Text>
            <Text style={styles.successMsg}>
              {successStatus === 'IN_PROGRESS'
                ? 'The vendor has officially started the work.'
                : 'Thank you! The job has been marked as finished.'}
            </Text>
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
  scrollContent: {
    paddingBottom: 116,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 42,
  },
  headerTitle: {
    fontSize: 28,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  headerSub: {
    fontSize: SIZES.md,
    color: 'rgba(255,255,255,0.84)',
    marginTop: 4,
  },
  sheet: {
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing20,
  },
  tabsScroll: {
    gap: 8,
    paddingBottom: SIZES.spacing12,
  },
  listStack: {
    gap: 14,
    marginTop: 8,
  },
  bookingCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SIZES.spacing16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  vendorName: {
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  serviceText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.white,
    ...FONTS.bold,
  },
  detailsRow: {
    gap: 6,
    marginBottom: 14,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  priceText: {
    fontSize: SIZES.lg,
    color: COLORS.primaryDeep,
    ...FONTS.extraBold,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chatBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanBtn: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
  },
  scanBtnText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  scannerContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  scannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: 'rgba(0,0,0,0.75)',
  },
  scannerTitle: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    ...FONTS.bold,
  },
  permissionText: {
    color: COLORS.white,
    textAlign: 'center',
    marginTop: 40,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unfocusedContainer: {
    flex: 1,
    width: '100%',
  },
  focusedContainer: {
    width: 240,
    height: 240,
    position: 'relative',
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 36,
    height: 36,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: COLORS.white,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 36,
    height: 36,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: COLORS.white,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 36,
    height: 36,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: COLORS.white,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: COLORS.white,
  },
  scannerFooter: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.78)',
  },
  scannerHint: {
    color: COLORS.white,
    textAlign: 'center',
    fontSize: SIZES.md,
  },
  successOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successContent: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
  },
  successIconBox: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  successTitle: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  successMsg: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});

export default BookingsScreen;
