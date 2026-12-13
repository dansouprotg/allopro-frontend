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
import {
  COLORS,
  FONTS,
  RADII,
  SPACING,
  getTabBarBottomPadding,
} from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { AppCheckIcon, AppCloseIcon } from '../../components/AppIcons';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { Chip } from '../../components/ui/Chip';
import { BookingCard } from '../../components/ui/BookingCard';
import { EmptyState } from '../../components/ui/EmptyState';

const TABS = ['all', 'pending', 'confirmed', 'inProgress', 'completed'];

const BookingsScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successStatus, setSuccessStatus] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);

  const fetchBookings = async () => {
    setHasError(false);
    try {
      const response = await fetch(createApiUrl(API_ENDPOINTS.BOOKINGS), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error('Failed to load bookings');
      const data = await response.json();
      if (data.bookings) {
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setHasError(true);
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
    const mappedStatus = activeTab === 'inProgress' ? 'IN_PROGRESS' : activeTab.toUpperCase();
    return b.status === mappedStatus;
  });

  const getTabLabel = (tab: string) => {
    if (tab === 'all') return 'All';
    return i18n.t(`bookings.${tab}`);
  };

  const isVendor = user?.role === 'VENDOR';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScreenHeader
        title={i18n.t('bookings.title')}
        subtitle="Track arrival, QR check-in, and history"
        badgeText={`${filteredBookings.length} total`}
      />

      <Sheet noPadding style={styles.sheet}>
        {/* Sticky Status Chips */}
        <View style={styles.stickyTabsWrap}>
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
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollList,
            { paddingBottom: getTabBarBottomPadding(insets.bottom) },
          ]}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
            />
          }
        >
          {isLoading ? (
            <RowListSkeleton count={4} />
          ) : hasError && bookings.length === 0 ? (
            <EmptyState
              variant="error"
              title={i18n.t('common.error')}
              subtitle={i18n.t('errors.networkError')}
              ctaLabel={i18n.t('common.retry')}
              onCtaPress={fetchBookings}
            />
          ) : filteredBookings.length > 0 ? (
            <View style={styles.listStack}>
              {filteredBookings.map((booking, index) => {
                const displayName = isVendor
                  ? `${booking.client?.firstName || 'Client'} ${booking.client?.lastName || ''}`.trim()
                  : `${booking.vendor?.firstName || 'Allo Rapido'} ${booking.vendor?.lastName || 'Pro'}`.trim();

                return (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    isVendor={isVendor}
                    index={index}
                    onChatPress={() =>
                      navigation.navigate('Chat', {
                        recipientName: displayName,
                        recipientId: isVendor ? booking.clientId : booking.vendorId,
                        bookingId: booking.id,
                      })
                    }
                    onScanPress={() => handleScanPress(booking)}
                  />
                );
              })}
            </View>
          ) : (
            <EmptyState
              variant="bookings"
              title={i18n.t('bookings.noBookings')}
              subtitle={i18n.t('bookings.noBookingsDesc')}
              ctaLabel={isVendor ? undefined : i18n.t('home.getStarted')}
              onCtaPress={isVendor ? undefined : () => navigation.navigate('Services')}
            />
          )}
        </ScrollView>
      </Sheet>

      {/* Camera Modal */}
      <Modal
        visible={showScanner}
        animationType="slide"
        onRequestClose={() => setShowScanner(false)}
      >
        <View style={styles.scannerContainer}>
          <View style={[styles.scannerHeader, { paddingTop: Math.max(insets.top + 12, 40) }]}>
            <Text style={styles.scannerTitle}>Scan Vendor QR</Text>
            <TouchableOpacity
              onPress={() => setShowScanner(false)}
              style={styles.scannerCloseBtn}
              accessibilityLabel="Close scanner"
            >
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
  sheet: {
    flex: 1,
    paddingTop: SPACING.lg,
  },
  stickyTabsWrap: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingBottom: SPACING.md,
  },
  tabsScroll: {
    paddingHorizontal: SPACING.screenPadding,
    gap: 8,
  },
  scrollList: {
    paddingHorizontal: SPACING.screenPadding,
    paddingTop: SPACING.lg,
  },
  listStack: {
    gap: 14,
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
    backgroundColor: 'rgba(0,0,0,0.78)',
  },
  scannerTitle: {
    color: COLORS.white,
    fontSize: 18,
    ...FONTS.bold,
  },
  scannerCloseBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 14,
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
    borderRadius: RADII.card,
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
    fontSize: 20,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  successMsg: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});

export default BookingsScreen;
