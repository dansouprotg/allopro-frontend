import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import i18n from '../utils/i18n';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import { AppCloseIcon, AppSearchIcon } from '../components/AppIcons';
import { GradientBox } from '../components/ui/GradientBox';
import { ServiceCard } from '../components/ui/ServiceCard';
import { ProviderCard } from '../components/ui/ProviderCard';
import { EmptyState } from '../components/ui/EmptyState';

const ALL_CATEGORIES = [
  { id: '1', key: 'plumbing', badge: 'Fast' },
  { id: '2', key: 'electrical', badge: '24/7' },
  { id: '3', key: 'carpentry', badge: 'Pro' },
  { id: '4', key: 'painting', badge: 'Clean' },
  { id: '5', key: 'cleaning', badge: 'Popular' },
  { id: '6', key: 'hairBeauty', badge: 'Home' },
  { id: '7', key: 'mechanic', badge: 'Mobile' },
  { id: '8', key: 'acRepair', badge: 'Cool' },
  { id: '9', key: 'gardening', badge: 'Care' },
  { id: '10', key: 'moving', badge: 'Safe' },
  { id: '11', key: 'laundry', badge: 'Fresh' },
  { id: '12', key: 'repair', badge: 'All-in' },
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
  const insets = useSafeAreaInsets();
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

  const filteredCategories = searchQuery.trim()
    ? ALL_CATEGORIES.filter((cat) =>
        i18n.t(`services.${cat.key}`).toLowerCase().includes(searchQuery.toLowerCase())
      )
    : ALL_CATEGORIES;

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
          <Text style={styles.headerTitle}>{i18n.t('services.title')}</Text>
          <Text style={styles.headerSub}>{i18n.t('home.whatService')}</Text>
        </GradientBox>

        <View style={styles.sheet}>
          {/* Search Bar */}
          <View style={styles.searchPill}>
            <AppSearchIcon size={18} color={COLORS.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder={i18n.t('services.searchPlaceholder')}
              placeholderTextColor={COLORS.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 ? (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <AppCloseIcon size={16} color={COLORS.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>

          {/* Rich 2-Column Service Grid */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{i18n.t('services.allServices')}</Text>
              <Text style={styles.countText}>{filteredCategories.length} trades</Text>
            </View>

            {filteredCategories.length > 0 ? (
              <View style={styles.grid}>
                {filteredCategories.map((category) => {
                  const dbSpecialtyName = DB_SPECIALTIES[category.key] || category.key;
                  const title = i18n.t(`services.${category.key}`);
                  return (
                    <View key={category.id} style={styles.gridItem}>
                      <ServiceCard
                        categoryKey={category.key}
                        badge={category.badge}
                        title={title}
                        subtitle={i18n.t('common.available')}
                        onPress={() =>
                          navigation.navigate('VendorList', {
                            specialty: dbSpecialtyName,
                            categoryName: title,
                          })
                        }
                      />
                    </View>
                  );
                })}
              </View>
            ) : (
              <EmptyState
                variant="professionals"
                title="No matching service"
                subtitle="Try clearing your search to explore all 12 home service categories."
                ctaLabel="Show All Services"
                onCtaPress={() => setSearchQuery('')}
              />
            )}
          </View>

          {/* Top Providers Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{i18n.t('home.topProviders')}</Text>
            </View>

            {isLoading ? (
              <RowListSkeleton count={3} />
            ) : vendors.length > 0 ? (
              <View style={styles.providersStack}>
                {vendors.map((vendor, index) => (
                  <ProviderCard
                    key={vendor.id}
                    vendor={vendor}
                    index={index}
                    availableLabel={i18n.t('common.available')}
                    onPress={() => navigation.navigate('VendorDetail', { vendorId: vendor.id })}
                  />
                ))}
              </View>
            ) : (
              <EmptyState
                variant="professionals"
                title="No registered professionals found"
                subtitle="Verified Allo Rapido tradespeople will show up here shortly."
              />
            )}
          </View>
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
  scrollContent: {
    paddingBottom: 114,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 42,
  },
  headerTitle: {
    fontSize: 28,
    color: COLORS.white,
    ...FONTS.extraBold,
    letterSpacing: -0.4,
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
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.pill,
    paddingHorizontal: SIZES.spacing16,
    minHeight: 50,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  section: {
    marginTop: SIZES.spacing24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SIZES.spacing12,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  countText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  gridItem: {
    width: '48.2%',
  },
  providersStack: {
    gap: 12,
  },
});

export default ServicesScreen;
