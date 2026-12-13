import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import i18n from '../utils/i18n';
import { COLORS, SPACING, getTabBarBottomPadding } from '../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Sheet } from '../components/ui/Sheet';
import { SearchBar } from '../components/ui/SearchBar';
import { SectionHeader } from '../components/ui/SectionHeader';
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
  const [hasError, setHasError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setHasError(false);
    try {
      const response = await fetch(createApiUrl(API_ENDPOINTS.VENDORS));
      if (!response.ok) throw new Error('Failed to load');
      const data = await response.json();
      if (data.vendors) {
        setVendors(data.vendors);
      }
    } catch (error) {
      console.log('Error fetching data:', error);
      setHasError(true);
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
          hasSearchOverlap
          title={i18n.t('services.allServices')}
          subtitle={i18n.t('home.whatService')}
          badgeText="12 trades"
        />

        <Sheet>
          <SearchBar
            overlap
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={i18n.t('services.searchPlaceholder')}
          />

          <View style={styles.section}>
            <SectionHeader
              title={i18n.t('services.title')}
              actionLabel={`${filteredCategories.length} trades`}
            />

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
                variant="search"
                title="No matching service"
                subtitle="Try clearing your search to view all 12 home service categories."
                ctaLabel="Show All Services"
                onCtaPress={() => setSearchQuery('')}
              />
            )}
          </View>

          <View style={styles.section}>
            <SectionHeader title={i18n.t('home.topProviders')} />

            {isLoading ? (
              <RowListSkeleton count={3} />
            ) : hasError && vendors.length === 0 ? (
              <EmptyState
                compact
                variant="error"
                title={i18n.t('common.error')}
                subtitle={i18n.t('errors.networkError')}
                ctaLabel={i18n.t('common.retry')}
                onCtaPress={fetchData}
              />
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
                compact
                variant="providers"
                title="No registered professionals found"
                subtitle="Verified Allo Rapido tradespeople will appear here shortly."
              />
            )}
          </View>
        </Sheet>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  section: {
    marginTop: SPACING.lg,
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
