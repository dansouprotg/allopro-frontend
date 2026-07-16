import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Star, Briefcase, MapPin, SearchX } from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import { API_BASE_URL } from '../../services/api';
import i18n from '../../utils/i18n';
import { RowListSkeleton } from '../../components/SkeletonLoader';

const VendorListScreen = ({ route, navigation }: any) => {
  const { specialty, categoryName } = route.params;
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchVendors();
  }, [specialty]);

  const fetchVendors = async () => {
    setIsLoading(true);
    try {
      const url = `${API_BASE_URL}/api/vendors?specialty=${encodeURIComponent(specialty)}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.vendors) {
        setVendors(data.vendors);
      }
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderVendorItem = ({ item }: { item: any }) => {
    const profile = item.profile || {};
    return (
      <TouchableOpacity
        style={styles.vendorCard}
        onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
        activeOpacity={0.8}
      >
        <View style={styles.vendorImageContainer}>
          {profile.images && profile.images.length > 0 ? (
            <Image source={{ uri: profile.images[0] }} style={styles.vendorImage} />
          ) : (
            <View style={styles.vendorImagePlaceholder}>
              <Briefcase size={30} color={COLORS.primaryLight} />
            </View>
          )}
        </View>
        <View style={styles.vendorInfo}>
          <Text style={styles.vendorName}>{item.firstName} {item.lastName}</Text>
          <Text style={styles.vendorProfession}>{profile.profession || 'Service Provider'}</Text>
          
          <View style={styles.ratingRow}>
            <Star size={14} color={COLORS.accent} fill={COLORS.accent} />
            <Text style={styles.ratingText}>{profile.averageRating || '5.0'}</Text>
            <Text style={styles.jobsText}>• {profile.totalJobs || '0'} jobs</Text>
          </View>
          
          <View style={styles.locationRow}>
            <MapPin size={14} color={COLORS.textMuted} />
            <Text style={styles.locationText}>{profile.location || 'Local'}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
        >
          <Text style={styles.bookButtonText}>Book</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{categoryName || specialty}</Text>
        <View style={{ width: 24 }} />
      </View>

      {isLoading ? (
        <View style={{ paddingHorizontal: SIZES.spacing20, paddingTop: SIZES.spacing16 }}>
          <RowListSkeleton count={4} />
        </View>
      ) : vendors.length > 0 ? (
        <FlatList
          data={vendors}
          renderItem={renderVendorItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.centerContainer}>
          <View style={styles.emptyIconContainer}>
            <SearchX size={64} color={COLORS.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No Vendors Found</Text>
          <Text style={styles.emptySubtitle}>
            There are currently no vendors available in the "{categoryName || specialty}" category.
          </Text>
          <TouchableOpacity 
            style={styles.backHomeButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backHomeText}>Try Another Category</Text>
          </TouchableOpacity>
        </View>
      )}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  headerTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  backButton: {
    padding: 4,
  },
  listContent: {
    padding: SIZES.spacing20,
  },
  vendorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing12,
    marginBottom: SIZES.spacing16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  vendorImageContainer: {
    width: 70,
    height: 70,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    backgroundColor: COLORS.primaryUltraLight,
  },
  vendorImage: {
    width: '100%',
    height: '100%',
  },
  vendorImagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vendorInfo: {
    flex: 1,
    marginLeft: SIZES.spacing12,
  },
  vendorName: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  vendorProfession: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.medium,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  ratingText: {
    fontSize: SIZES.xs,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  jobsText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  locationText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  bookButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: SIZES.radiusSm,
  },
  bookButtonText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    ...FONTS.bold,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.backgroundGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing24,
  },
  emptyTitle: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.spacing8,
  },
  emptySubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.spacing32,
  },
  backHomeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.spacing24,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusFull,
    ...SHADOWS.medium,
  },
  backHomeText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
});

export default VendorListScreen;
