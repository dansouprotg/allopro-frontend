import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  RefreshControl,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18n from '../utils/i18n';
import { COLORS, SIZES, SHADOWS, FONTS, CATEGORY_COLORS } from '../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import {
  AppBriefcaseIcon,
  AppChevronRightIcon,
  AppCloseIcon,
  AppSearchIcon,
  AppStarIcon,
  ServiceCategoryIcon,
} from '../components/AppIcons';

const ALL_CATEGORIES = [
  { id: '1', key: 'plumbing', icon: 'water-pump' },
  { id: '2', key: 'electrical', icon: 'lightning-bolt' },
  { id: '3', key: 'carpentry', icon: 'hammer-wrench' },
  { id: '4', key: 'painting', icon: 'format-paint' },
  { id: '5', key: 'cleaning', icon: 'broom' },
  { id: '6', key: 'hairBeauty', icon: 'content-cut' },
  { id: '7', key: 'mechanic', icon: 'car-wrench' },
  { id: '8', key: 'acRepair', icon: 'air-conditioner' },
  { id: '9', key: 'gardening', icon: 'flower' },
  { id: '10', key: 'moving', icon: 'truck' },
  { id: '11', key: 'laundry', icon: 'washing-machine' },
  { id: '12', key: 'repair', icon: 'wrench' },
];

const DB_SPECIALTIES: Record<string, string> = {
  plumbing: 'Plumbing',
  electrical: 'Electrical',
  carpentry: 'Carpentry',
  painting: 'Painting',
  cleaning: 'Cleaning',
  hairBeauty: 'Hair & Beauty',
  mechanic: 'Mechanic',
  acRepair: 'AC Repair',
  gardening: 'Gardening',
  moving: 'Moving',
  laundry: 'Laundry',
  repair: 'Repair',
};

const ServicesScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const response = await fetch(createApiUrl(API_ENDPOINTS.VENDORS));
      const data = await response.json();
      if (data.vendors) {
        setVendors(data.vendors);
      }
    } catch (error) {
      console.log('Error fetching data:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const filteredCategories = searchQuery
    ? ALL_CATEGORIES.filter((cat) =>
        i18n.t(`services.${cat.key}`).toLowerCase().includes(searchQuery.toLowerCase())
      )
    : ALL_CATEGORIES;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('services.title')}</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <AppSearchIcon size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder={i18n.t('services.searchPlaceholder')}
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <AppCloseIcon size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* All Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{i18n.t('services.allServices')}</Text>
          <View style={styles.categoriesGrid}>
            {filteredCategories.map((category, index) => {
              const colorScheme = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
              const dbSpecialtyName = DB_SPECIALTIES[category.key] || category.key;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={styles.categoryCard}
                  onPress={() =>
                    navigation.navigate('VendorList', {
                      specialty: dbSpecialtyName,
                      categoryName: i18n.t(`services.${category.key}`),
                    })
                  }
                  activeOpacity={0.75}
                >
                  <View style={[styles.categoryIconBox, { backgroundColor: colorScheme.bg }]}>
                    <ServiceCategoryIcon
                      categoryKey={category.key}
                      size={24}
                      color={colorScheme.icon}
                    />
                  </View>
                  <Text style={styles.categoryName} numberOfLines={2}>
                    {i18n.t(`services.${category.key}`)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Dynamic Vendors Section */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <RowListSkeleton count={3} />
          </View>
        ) : vendors.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{i18n.t('home.topProviders')}</Text>
            {vendors.map((item) => {
              const profile = item.profile || {};
              const imageUrl =
                profile.images && profile.images.length > 0 ? profile.images[0] : null;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.serviceCard}
                  activeOpacity={0.75}
                  onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                >
                  <View style={styles.serviceIcon}>
                    {imageUrl ? (
                      <Image source={{ uri: imageUrl }} style={styles.serviceImage} />
                    ) : (
                      <View
                        style={[
                          styles.serviceIconPlaceholder,
                          { backgroundColor: COLORS.primarySoft },
                        ]}
                      >
                        <AppBriefcaseIcon size={24} color={COLORS.primary} />
                      </View>
                    )}
                  </View>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceName}>
                      {item.firstName} {item.lastName}
                    </Text>
                    <Text style={styles.serviceCategory}>
                      {profile.profession || i18n.t('common.available')}
                    </Text>
                    <View style={styles.ratingRow}>
                      <AppStarIcon size={13} color={COLORS.accent} />
                      <Text style={styles.ratingText}>{profile.averageRating || '5.0'}</Text>
                    </View>
                  </View>
                  <AppChevronRightIcon size={20} color={COLORS.textMuted} />
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyFeaturedContainer}>
            <Text style={styles.emptyFeaturedText}>No registered professionals found</Text>
          </View>
        )}

        <View style={{ height: SIZES.spacing32 }} />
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
    paddingVertical: SIZES.spacing16,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  searchContainer: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SIZES.spacing12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SIZES.spacing12,
    paddingLeft: SIZES.spacing8,
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
  },
  section: {
    paddingHorizontal: SIZES.spacing20,
    marginTop: SIZES.spacing20,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing12,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryCard: {
    width: '31%',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  categoryIconBox: {
    width: 48,
    height: 48,
    borderRadius: SIZES.radiusSm,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing8,
  },
  categoryName: {
    fontSize: SIZES.xs,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
    textAlign: 'center',
  },
  loadingContainer: {
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing12,
    marginBottom: SIZES.spacing10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  serviceIcon: {
    width: 52,
    height: 52,
    borderRadius: SIZES.radiusMd,
    marginRight: SIZES.spacing12,
    overflow: 'hidden',
  },
  serviceIconPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceImage: {
    width: '100%',
    height: '100%',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: SIZES.xs,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  serviceCategory: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.semiBold,
    marginTop: SIZES.spacing2,
  },
  emptyFeaturedContainer: {
    padding: SIZES.spacing20,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    marginHorizontal: SIZES.spacing20,
    marginTop: SIZES.spacing20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyFeaturedText: {
    color: COLORS.textMuted,
    fontSize: SIZES.sm,
    ...FONTS.medium,
  },
});

export default ServicesScreen;
