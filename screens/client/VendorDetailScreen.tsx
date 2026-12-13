import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Star, Clock, Phone, MapPin, Briefcase, CheckCircle, MessageSquare } from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, FONTS, RADII } from '../../constants/theme';
import { API_BASE_URL } from '../../services/api';
import i18n from '../../utils/i18n';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');

const VendorDetailScreen = ({ route, navigation }: any) => {
  const { vendorId } = route.params;
  const [vendor, setVendor] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    fetchVendorDetails();
  }, []);

  const fetchVendorDetails = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${vendorId}`);
      const data = await response.json();
      if (data.user) {
        setVendor(data.user);
      }
    } catch (error) {
      console.error('Error fetching vendor:', error);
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
    // Dummy payment processing
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowPaymentModal(false);
      Toast.show({ 
        type: 'success', 
        text1: 'Booking Confirmed!', 
        text2: 'You can now chat with the vendor.' 
      });
      // In a real app, this would create a booking in the DB
      // navigation.navigate('Chat', { vendorId: vendor.id });
    }, 2000);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!vendor) return null;

  const profile = vendor.profile || {};

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header / Images */}
        <View style={styles.imageHeader}>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {profile.images && profile.images.length > 0 ? (
              profile.images.map((img: string, index: number) => (
                <Image key={index} source={{ uri: img }} style={styles.headerImage} />
              ))
            ) : (
              <Image
                source={require('../../assets/illustrations/why-handyman.png')}
                style={styles.headerImage}
                resizeMode="cover"
              />
            )}
          </ScrollView>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Main Info */}
          <View style={styles.mainInfo}>
            <Text style={styles.name}>{vendor.firstName} {vendor.lastName}</Text>
            <Text style={styles.profession}>{profile.profession || 'Service Provider'}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Star size={16} color={COLORS.accent} fill={COLORS.accent} />
                <Text style={styles.statText}>{profile.averageRating || '5.0'}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.stat}>
                <Briefcase size={16} color={COLORS.primary} />
                <Text style={styles.statText}>{profile.yearsOfExperience || '0'}+ Years</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.stat}>
                <CheckCircle size={16} color={COLORS.success} />
                <Text style={styles.statText}>{profile.totalJobs || '0'} Jobs</Text>
              </View>
            </View>
          </View>

          {/* Specialties */}
          {profile.specialties && profile.specialties.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Specialties</Text>
              <View style={styles.chipContainer}>
                {profile.specialties.map((s: string, i: number) => (
                  <View key={i} style={styles.chip}>
                    <Text style={styles.chipText}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* About */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.aboutText}>
              {profile.description || 'No description provided.'}
            </Text>
          </View>

          {/* Other Details */}
          <View style={styles.detailsList}>
            <View style={styles.detailItem}>
              <Clock size={20} color={COLORS.textMuted} />
              <View style={styles.detailTextContent}>
                <Text style={styles.detailLabel}>Working Hours</Text>
                <Text style={styles.detailValue}>{profile.workHours || 'Available'}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Phone size={20} color={COLORS.textMuted} />
              <View style={styles.detailTextContent}>
                <Text style={styles.detailLabel}>Business Contact</Text>
                <Text style={styles.detailValue}>{profile.businessPhone || vendor.phone || 'N/A'}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <MapPin size={20} color={COLORS.textMuted} />
              <View style={styles.detailTextContent}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{profile.location || 'Local area'}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Footer / CTA */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.chatButton}
          onPress={() => navigation.navigate('Chat', {
            recipientName: `${vendor.firstName} ${vendor.lastName}`,
            recipientId: vendor.id,
          })}
        >
          <MessageSquare size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
          <Text style={styles.bookButtonText}>Book Vendor</Text>
        </TouchableOpacity>
      </View>

      {/* Dummy Payment Modal */}
      <Modal visible={showPaymentModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Payment Required</Text>
            <Text style={styles.modalSubtitle}>Please pay the matching fee to confirm your booking and start chatting with {vendor.firstName}.</Text>
            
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

            <TouchableOpacity 
              style={styles.payButton} 
              onPress={handleProcessPayment}
              disabled={isProcessingPayment}
            >
              {isProcessingPayment ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.payButtonText}>Pay Now</Text>
              )}
            </TouchableOpacity>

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
    backgroundColor: COLORS.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageHeader: {
    width: width,
    height: 300,
    backgroundColor: COLORS.backgroundGray,
  },
  headerImage: {
    width: width,
    height: 300,
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: SIZES.spacing20,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    backgroundColor: COLORS.white,
    marginTop: -28,
  },
  mainInfo: {
    marginBottom: SIZES.spacing24,
  },
  name: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  profession: {
    fontSize: SIZES.lg,
    color: COLORS.primary,
    ...FONTS.medium,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SIZES.spacing16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: SIZES.md,
    ...FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  divider: {
    width: 1,
    height: 15,
    backgroundColor: COLORS.border,
    marginHorizontal: 15,
  },
  section: {
    marginBottom: SIZES.spacing24,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.spacing12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primaryUltraLight,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
  },
  chipText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.medium,
  },
  aboutText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  detailsList: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusLg,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.spacing16,
    gap: 12,
  },
  detailTextContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  detailValue: {
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
    marginTop: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing16,
    paddingBottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },
  chatButton: {
    width: 56,
    height: 56,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
  },
  bookButton: {
    flex: 1,
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  bookButtonText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: SIZES.spacing24,
  },
  modalTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SIZES.spacing10,
    marginBottom: SIZES.spacing24,
  },
  paymentSummary: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SIZES.spacing20,
    borderRadius: SIZES.radiusLg,
    marginBottom: SIZES.spacing24,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  paymentLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.md,
  },
  paymentValue: {
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  payButton: {
    height: 56,
    backgroundColor: COLORS.success,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  payButtonText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  cancelButton: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.textMuted,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
});

export default VendorDetailScreen;
