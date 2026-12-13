import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { COLORS, FONTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { API_BASE_URL } from '../../services/api';
import {
  AppBriefcaseIcon,
  AppChatIcon,
  AppCheckIcon,
  AppChevronLeftIcon,
  AppClockIcon,
  AppMapPinIcon,
  AppPhoneIcon,
  AppShieldIcon,
  AppStarIcon,
} from '../../components/AppIcons';
import { Sheet } from '../../components/ui/Sheet';
import { Chip } from '../../components/ui/Chip';
import { ListRow } from '../../components/ui/ListRow';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

const { width } = Dimensions.get('window');

const VendorDetailScreen = ({ route, navigation }: any) => {
  const { vendorId } = route.params;
  const insets = useSafeAreaInsets();
  const [vendor, setVendor] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    fetchVendorDetails();
  }, []);

  const fetchVendorDetails = async () => {
    setHasError(false);
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${vendorId}`);
      if (!response.ok) throw new Error('Failed to load vendor');
      const data = await response.json();
      if (data.user) {
        setVendor(data.user);
      }
    } catch (error) {
      console.error('Error fetching vendor:', error);
      setHasError(true);
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to load vendor details' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookNow = () => {
    setShowPaymentModal(true);
  };

  const handleProcessPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowPaymentModal(false);
      Toast.show({
        type: 'success',
        text1: 'Booking Confirmed!',
        text2: 'You can now chat with the vendor.',
      });
    }, 2000);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (hasError || !vendor) {
    return (
      <View style={[styles.loadingContainer, { paddingHorizontal: SPACING.screenPadding }]}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <EmptyState
          variant={hasError ? 'error' : 'providers'}
          title={hasError ? 'Unable to load provider' : 'Provider not found'}
          subtitle="Check your connection or return to browse other verified pros."
          ctaLabel={hasError ? 'Retry' : 'Go Back'}
          onCtaPress={hasError ? fetchVendorDetails : () => navigation.goBack()}
        />
      </View>
    );
  }

  const profile = vendor.profile || {};

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 112 + Math.max(insets.bottom, 12) }}
      >
        {/* Photo / Illustrated Header */}
        <View style={styles.imageHeader}>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {profile.images && profile.images.length > 0 ? (
              profile.images.map((img: string, index: number) => (
                <Image key={index} source={{ uri: img }} style={styles.headerImage} resizeMode="cover" />
              ))
            ) : (
              <Image
                source={require('../../assets/illustrations/why-handyman.jpg')}
                style={styles.headerImage}
                resizeMode="cover"
              />
            )}
          </ScrollView>

          <TouchableOpacity
            style={[styles.backButton, { top: Math.max(insets.top, 24) + 10 }]}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <AppChevronLeftIcon size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <Sheet>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <View style={styles.nameLine}>
                <Text style={styles.name}>
                  {vendor.firstName} {vendor.lastName}
                </Text>
                {profile.ninVerified ? <AppShieldIcon size={18} color={COLORS.primary} /> : null}
              </View>
              <Text style={styles.profession}>
                {profile.profession || 'Allo Rapido Verified Pro'}
              </Text>
            </View>
          </View>

          <View style={styles.statsCard}>
            <View style={styles.statCol}>
              <View style={styles.statTop}>
                <AppStarIcon size={16} color={COLORS.accent} />
                <Text style={styles.statValue}>{profile.averageRating || '5.0'}</Text>
              </View>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statCol}>
              <View style={styles.statTop}>
                <AppBriefcaseIcon size={16} color={COLORS.primary} />
                <Text style={styles.statValue}>{profile.yearsOfExperience || '0'}+ yrs</Text>
              </View>
              <Text style={styles.statLabel}>Experience</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statCol}>
              <View style={styles.statTop}>
                <AppCheckIcon size={16} color={COLORS.success} />
                <Text style={styles.statValue}>{profile.totalJobs || '0'}</Text>
              </View>
              <Text style={styles.statLabel}>Jobs Done</Text>
            </View>
          </View>

          {profile.specialties && profile.specialties.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Specialties</Text>
              <View style={styles.chipContainer}>
                {profile.specialties.map((s: string, i: number) => (
                  <Chip key={i} label={s} />
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.aboutText}>
              {profile.description || 'Verified local professional available via Allo Rapido.'}
            </Text>
          </View>

          <View style={styles.detailsCard}>
            <ListRow
              icon={<AppClockIcon size={18} color={COLORS.primary} />}
              iconBg={COLORS.primarySoft}
              title="Working Hours"
              subtitle={profile.workHours || 'Available daily'}
              showChevron={false}
              showDivider
            />
            <ListRow
              icon={<AppPhoneIcon size={18} color={COLORS.accent} />}
              iconBg={COLORS.accentSoft}
              title="Business Contact"
              subtitle={profile.businessPhone || vendor.phone || 'Available in chat'}
              showChevron={false}
              showDivider
            />
            <ListRow
              icon={<AppMapPinIcon size={18} color={COLORS.primaryDeep} />}
              iconBg={COLORS.primaryUltraLight}
              title="Location"
              subtitle={profile.location || 'Local coverage area'}
              showChevron={false}
            />
          </View>
        </Sheet>
      </ScrollView>

      {/* Fixed Bottom CTA Bar */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() =>
            navigation.navigate('Chat', {
              recipientName: `${vendor.firstName} ${vendor.lastName}`,
              recipientId: vendor.id,
            })
          }
          accessibilityRole="button"
          accessibilityLabel="Chat with professional"
        >
          <AppChatIcon size={22} color={COLORS.primaryDeep} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Button title="Book Vendor" variant="primary" onPress={handleBookNow} />
        </View>
      </View>

      {/* Matching Fee Modal */}
      <Modal visible={showPaymentModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { paddingBottom: Math.max(insets.bottom, 20) + 8 },
            ]}
          >
            <Text style={styles.modalTitle}>Payment Required</Text>
            <Text style={styles.modalSubtitle}>
              Pay the matching fee to confirm your booking and unlock direct chat with {vendor.firstName}.
            </Text>

            <View style={styles.paymentSummary}>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Service Matching Fee</Text>
                <Text style={styles.paymentValue}>1,500 CFA</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>VAT</Text>
                <Text style={styles.paymentValue}>112 CFA</Text>
              </View>
              <View style={[styles.paymentRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>1,612 CFA</Text>
              </View>
            </View>

            <Button
              title="Pay Now"
              variant="primary"
              loading={isProcessingPayment}
              onPress={handleProcessPayment}
            />

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowPaymentModal(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  imageHeader: {
    width,
    height: 300,
    backgroundColor: COLORS.primaryNavy,
  },
  headerImage: {
    width,
    height: 300,
  },
  backButton: {
    position: 'absolute',
    left: SPACING.screenPadding,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleRow: {
    marginBottom: SPACING.lg,
  },
  nameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  profession: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    ...FONTS.bold,
    marginTop: 4,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.card,
    paddingVertical: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.xl,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statValue: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  aboutText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.screenPadding,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.float,
  },
  chatButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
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
  modalTitle: {
    ...TYPOGRAPHY.h1,
    fontSize: 22,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  modalSubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  paymentSummary: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.lg,
    borderRadius: RADII.card,
    marginBottom: SPACING.xl,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  paymentLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  paymentValue: {
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  totalValue: {
    ...TYPOGRAPHY.title,
    color: COLORS.primaryDeep,
  },
  cancelButton: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  cancelButtonText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    ...FONTS.bold,
  },
});

export default VendorDetailScreen;
