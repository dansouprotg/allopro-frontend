import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  RefreshControl,
  Image,
  Modal,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarOff, Search, QrCode, X, MessageCircle, Clock, MapPin, CheckCircle2 } from 'lucide-react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import i18n from '../../utils/i18n';
import { API_BASE_URL, API_ENDPOINTS, createApiUrl } from '../../services/api';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { RowListSkeleton } from '../../components/SkeletonLoader';

const TABS = ['all', 'pending', 'confirmed', 'inProgress', 'completed'];

const BookingsScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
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
          'Authorization': `Bearer ${token}`,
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

  const handleBarCodeScanned = async ({ type, data }: any) => {
    setScanned(true);
    setShowScanner(false);
    
    // Logic for start/end
    const nextStatus = currentBooking.status === 'CONFIRMED' ? 'IN_PROGRESS' : 'COMPLETED';
    
    try {
      // Sync with backend
      const response = await fetch(`${API_BASE_URL}/api/bookings/${currentBooking.id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.ok) {
        setBookings(prev => prev.map(b => b.id === currentBooking.id ? { ...b, status: nextStatus } : b));
        setSuccessStatus(nextStatus);
        setShowSuccess(true);
        
        // Auto close success after 3s
        setTimeout(() => {
          setShowSuccess(false);
          setScanned(false);
        }, 3000);
      } else {
        throw new Error('Failed to update status');
      }
    } catch (error) {
      console.log('Error updating status:', error);
      Alert.alert("Error", "Failed to update job status. Please try again.");
      setScanned(false);
    }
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

  // Filter bookings based on active tab
  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'all') return true;
    return booking.status.toLowerCase() === activeTab.toLowerCase();
  });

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
        {isLoading ? (
          <View style={{ paddingTop: 20 }}>
            <RowListSkeleton count={4} />
          </View>
        ) : filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => {
            const isVendor = user?.role === 'VENDOR';
            const displayName = isVendor 
              ? `${booking.client?.firstName} ${booking.client?.lastName}`
              : `${booking.vendor?.firstName} ${booking.vendor?.lastName}`;

            return (
              <View key={booking.id} style={styles.bookingCard}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.vendorName}>{displayName}</Text>
                    <Text style={styles.serviceText}>Order ID: #{booking.id.slice(-6)}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
                    <Text style={styles.statusText}>{booking.status}</Text>
                  </View>
                </View>

                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Clock size={16} color={COLORS.textMuted} />
                    <Text style={styles.detailText}>
                      {new Date(booking.createdAt).toLocaleDateString()} {new Date(booking.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                  <View style={styles.detailItem}>
                    <MapPin size={16} color={COLORS.textMuted} />
                    <Text style={styles.detailText} numberOfLines={1}>{booking.clientAddress}</Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.priceText}>{booking.totalAmount?.toLocaleString()} CFA</Text>
                  <View style={styles.actionButtons}>
                    <TouchableOpacity 
                      style={styles.chatBtn}
                      onPress={() => navigation.navigate('Chat', { 
                        recipientName: displayName,
                        recipientId: isVendor ? booking.clientId : booking.vendorId,
                        bookingId: booking.id 
                      })}
                    >
                      <MessageCircle size={18} color={COLORS.primary} />
                    </TouchableOpacity>
                    
                    {!isVendor && booking.status === 'CONFIRMED' && (
                      <TouchableOpacity 
                        style={styles.scanBtn}
                        onPress={() => handleScanPress(booking)}
                      >
                        <QrCode size={18} color={COLORS.white} />
                        <Text style={styles.scanBtnText}>Start Job</Text>
                      </TouchableOpacity>
                    )}

                    {!isVendor && booking.status === 'IN_PROGRESS' && (
                      <TouchableOpacity 
                        style={[styles.scanBtn, { backgroundColor: COLORS.success }]}
                        onPress={() => handleScanPress(booking)}
                      >
                        <CheckCircle2 size={18} color={COLORS.white} />
                        <Text style={styles.scanBtnText}>End Job</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            );
          })
        ) : (
          /* Empty State */
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <CalendarOff size={64} color={COLORS.primaryLight} />
            </View>
            <Text style={styles.emptyTitle}>{i18n.t('bookings.noBookings')}</Text>
            <Text style={styles.emptySubtitle}>{i18n.t('bookings.noBookingsDesc')}</Text>
            <TouchableOpacity 
              style={styles.emptyButton} 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Home')}
            >
              <Search size={18} color={COLORS.white} />
              <Text style={styles.emptyButtonText}>{i18n.t('home.getStarted')}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Camera Modal */}
        <Modal
          visible={showScanner}
          animationType="slide"
          onRequestClose={() => setShowScanner(false)}
        >
          <View style={styles.scannerContainer}>
            <View style={styles.scannerHeader}>
              <Text style={styles.scannerTitle}>Scan Vendor QR</Text>
              <TouchableOpacity onPress={() => setShowScanner(false)}>
                <X size={24} color={COLORS.white} />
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
                barcodeScannerSettings={{
                  barcodeTypes: ["qr"],
                }}
              >
                <View style={styles.overlay}>
                  <View style={styles.unfocusedContainer}></View>
                  <View style={styles.focusedContainer}>
                    <View style={styles.cornerTopLeft} />
                    <View style={styles.cornerTopRight} />
                    <View style={styles.cornerBottomLeft} />
                    <View style={styles.cornerBottomRight} />
                  </View>
                  <View style={styles.unfocusedContainer}></View>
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
        <Modal
          visible={showSuccess}
          transparent={true}
          animationType="fade"
        >
          <View style={styles.successOverlay}>
            <View style={styles.successContent}>
              <View style={[styles.successIconBox, { backgroundColor: successStatus === 'IN_PROGRESS' ? COLORS.accent : COLORS.success }]}>
                <CheckCircle2 size={50} color={COLORS.white} />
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
  // Booking Card Styles
  bookingCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  vendorName: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  serviceText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.white,
    ...FONTS.bold,
  },
  detailsRow: {
    marginBottom: 16,
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  priceText: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  chatBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: SIZES.radiusSm,
  },
  scanBtnText: {
    color: COLORS.white,
    fontSize: 12,
    ...FONTS.bold,
  },
  // Scanner Styles
  scannerContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  scannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.spacing24,
    paddingTop: SIZES.spacing48,
  },
  scannerTitle: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    ...FONTS.bold,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  unfocusedContainer: {
    flex: 1,
  },
  focusedContainer: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: COLORS.primary,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: COLORS.primary,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: COLORS.primary,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: COLORS.primary,
  },
  scannerFooter: {
    padding: SIZES.spacing24,
    paddingBottom: SIZES.spacing48,
    alignItems: 'center',
  },
  scannerHint: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    textAlign: 'center',
    opacity: 0.8,
  },
  permissionText: {
    color: COLORS.white,
    textAlign: 'center',
    marginTop: 50,
  },
  // Success Overlay Styles
  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  successContent: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    width: '100%',
  },
  successIconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    ...SHADOWS.medium,
  },
  successTitle: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  successMsg: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});

const getStatusColor = (status: string) => {
  switch (status) {
    case 'CONFIRMED': return COLORS.primary;
    case 'IN_PROGRESS': return COLORS.accent;
    case 'COMPLETED': return COLORS.success;
    default: return COLORS.textMuted;
  }
};

export default BookingsScreen;
