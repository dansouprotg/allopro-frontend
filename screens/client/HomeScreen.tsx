import React, { useEffect, useState } from 'react';
import {
  Animated,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import i18n from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import {
  CATEGORY_COLORS,
  COLORS,
  FONTS,
  RADII,
  SPACING,
  TYPOGRAPHY,
  getTabBarBottomPadding,
} from '../../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../../services/api';
import { CardListSkeleton, RowListSkeleton } from '../../components/SkeletonLoader';
import { AppBellIcon } from '../../components/AppIcons';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { SearchBar } from '../../components/ui/SearchBar';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { CategoryCard } from '../../components/ui/CategoryCard';
import { PromoCard } from '../../components/ui/PromoCard';
import { ServiceCard } from '../../components/ui/ServiceCard';
import { ProviderCard } from '../../components/ui/ProviderCard';
import { BookingCard } from '../../components/ui/BookingCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { useFadeUp } from '../../hooks/useMotion';

const SERVICE_CATEGORIES = [
  { id: '1', key: 'plumbing' },
  { id: '2', key: 'electrical' },
  { id: '3', key: 'carpentry' },
  { id: '4', key: 'painting' },
  { id: '5', key: 'cleaning' },
  { id: '6', key: 'hairBeauty' },
  { id: '7', key: 'mechanic' },
  { id: '8', key: 'acRepair' },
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
};

const FEATURED_TRADES = [
  { id: 'plumbing', key: 'plumbing', badge: 'Top Rated' },
  { id: 'electrical', key: 'electrical', badge: 'Same Day' },
  { id: 'carpentry', key: 'carpentry', badge: 'Verified' },
  { id: 'cleaning', key: 'cleaning', badge: 'Popular' },
];

const HomeScreen = ({ navigation }: any) => {
  const { user, token } = useAuth();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<any[]>([]);
  const [activeBooking, setActiveBooking] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const contentAnim = useFadeUp(60, 12);

  const fetchData = async () => {
    setHasError(false);
    try {
      const vendorsRes = await fetch(createApiUrl(API_ENDPOINTS.VENDORS));
      if (!vendorsRes.ok) {
        throw new Error('Failed to load providers');
      }
      const vendorsData = await vendorsRes.json();
      if (vendorsData.vendors) {
        setVendors(vendorsData.vendors);
      }

      if (token) {
        const bookingsRes = await fetch(createApiUrl(API_ENDPOINTS.BOOKINGS), {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json();
          if (Array.isArray(bookingsData.bookings)) {
            const active = bookingsData.bookings.find(
              (b: any) =>
                b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS' || b.status === 'PENDING'
            );
            setActiveBooking(active || null);
          }
        }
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
  }, [token]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const firstName = user?.firstName?.trim() || 'Guest';

  const filteredVendors = searchQuery.trim()
    ? vendors.filter((v) => {
        const q = searchQuery.toLowerCase();
        const name = `${v.firstName} ${v.lastName}`.toLowerCase();
        const prof = (v.profile?.profession || '').toLowerCase();
        return name.includes(q) || prof.includes(q);
      })
    : vendors;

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
          leftSlot={
            <View style={styles.brandRow}>
              <View style={styles.logoFrame}>
                <Image
                  source={require('../../assets/allo-logo.png')}
                  style={styles.logoImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandText}>{i18n.t('appName')}</Text>
            </View>
          }
          rightSlot={
            <TouchableOpacity
              style={styles.bellBtn}
              onPress={() => navigation.navigate('Bookings')}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <AppBellIcon size={19} color={COLORS.white} />
              {activeBooking ? <View style={styles.notifDot} /> : null}
            </TouchableOpacity>
          }
        >
          <View style={styles.greetingBlock}>
            <Text style={styles.greetingTitle}>
              <Text style={styles.greetingRegular}>{i18n.t('home.hello')}, </Text>
              <Text style={styles.greetingName}>{firstName}</Text>
            </Text>
            <Text style={styles.greetingSub}>{i18n.t('home.whatService')}</Text>
          </View>
        </ScreenHeader>

        <Sheet noPadding style={styles.sheet}>
          {/* SearchBar straddling the header/sheet seam */}
          <View style={styles.padded}>
            <SearchBar
              overlap
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={i18n.t('home.searchPlaceholder')}
              onFilterPress={() => navigation.navigate('Services')}
            />
          </View>

          <Animated.View style={contentAnim}>
            {/* Active Booking Step Tracker Card when user has active order */}
            {activeBooking ? (
              <View style={[styles.sectionPadded, { marginTop: SPACING.xs }]}>
                <SectionHeader
                  title={i18n.t('bookings.title')}
                  actionLabel={i18n.t('home.seeAll')}
                  onActionPress={() => navigation.navigate('Bookings')}
                />
                <BookingCard
                  booking={activeBooking}
                  compact
                  onPress={() => navigation.navigate('Bookings')}
                />
              </View>
            ) : null}

            {/* Categories Carousel */}
            <View style={styles.section}>
              <View style={styles.padded}>
                <SectionHeader
                  title={i18n.t('home.categories')}
                  actionLabel={i18n.t('home.seeAll')}
                  onActionPress={() => navigation.navigate('Services')}
                />
              </View>
              <FlatList
                data={SERVICE_CATEGORIES}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
                renderItem={({ item, index }) => {
                  const colorScheme = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
                  const dbSpecialty = DB_SPECIALTIES[item.key] || item.key;
                  return (
                    <CategoryCard
                      categoryKey={item.key}
                      bgTint={colorScheme.bg}
                      title={i18n.t(`services.${item.key}`)}
                      onPress={() =>
                        navigation.navigate('VendorList', {
                          specialty: dbSpecialty,
                          categoryName: i18n.t(`services.${item.key}`),
                        })
                      }
                    />
                  );
                }}
              />
            </View>

            {/* Transparent Mascot PromoCard */}
            <View style={styles.sectionPadded}>
              <PromoCard
                title={i18n.t('home.whatService')}
                subtitle={i18n.t('tagline')}
                ctaLabel={i18n.t('home.getStarted')}
                onPress={() => navigation.navigate('Services')}
              />
            </View>

            {/* Featured Services Carousel */}
            <View style={styles.section}>
              <View style={styles.padded}>
                <SectionHeader
                  title={i18n.t('home.featuredServices')}
                  actionLabel={i18n.t('home.seeAll')}
                  onActionPress={() => navigation.navigate('Services')}
                />
              </View>
              <FlatList
                data={FEATURED_TRADES}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.horizontalList}
                renderItem={({ item }) => (
                  <ServiceCard
                    compact
                    categoryKey={item.key}
                    badge={item.badge}
                    title={i18n.t(`services.${item.key}`)}
                    subtitle={i18n.t('common.available')}
                    onPress={() =>
                      navigation.navigate('VendorList', {
                        specialty: DB_SPECIALTIES[item.key] || item.key,
                        categoryName: i18n.t(`services.${item.key}`),
                      })
                    }
                  />
                )}
              />
            </View>

            {/* Top Providers */}
            <View style={styles.sectionPadded}>
              <SectionHeader
                title={i18n.t('home.topProviders')}
                actionLabel={i18n.t('home.seeAll')}
                onActionPress={() => navigation.navigate('Services')}
              />

              {isLoading ? (
                <View>
                  <CardListSkeleton />
                  <View style={{ height: 12 }} />
                  <RowListSkeleton count={3} />
                </View>
              ) : hasError && filteredVendors.length === 0 ? (
                <EmptyState
                  compact
                  variant="error"
                  title={i18n.t('common.error')}
                  subtitle={i18n.t('errors.networkError')}
                  ctaLabel={i18n.t('common.retry')}
                  onCtaPress={fetchData}
                />
              ) : filteredVendors.length > 0 ? (
                <View style={styles.providersStack}>
                  {filteredVendors.slice(0, 5).map((vendor, index) => (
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
                  variant={searchQuery.trim() ? 'search' : 'providers'}
                  title={searchQuery.trim() ? 'No matching pros found' : 'No registered pros yet'}
                  subtitle={
                    searchQuery.trim()
                      ? 'Try another keyword or explore all 12 service categories.'
                      : 'Verified Allo Rapido professionals near you will appear here once active.'
                  }
                  ctaLabel={searchQuery.trim() ? 'Clear Search' : i18n.t('services.allServices')}
                  onCtaPress={() =>
                    searchQuery.trim() ? setSearchQuery('') : navigation.navigate('Services')
                  }
                />
              )}
            </View>
          </Animated.View>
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
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoFrame: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImg: {
    width: 28,
    height: 28,
  },
  brandText: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    color: COLORS.white,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  greetingBlock: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  greetingTitle: {
    ...TYPOGRAPHY.display,
    fontSize: 28,
    lineHeight: 34,
    color: COLORS.white,
  },
  greetingRegular: {
    ...FONTS.medium,
    color: 'rgba(255,255,255,0.88)',
  },
  greetingName: {
    ...FONTS.extraBold,
    color: '#BFDBFE',
  },
  greetingSub: {
    ...TYPOGRAPHY.body,
    color: 'rgba(255,255,255,0.86)',
    marginTop: 4,
  },
  sheet: {
    paddingTop: SPACING.lg,
  },
  padded: {
    paddingHorizontal: SPACING.screenPadding,
  },
  section: {
    marginTop: SPACING.xxl,
  },
  sectionPadded: {
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.screenPadding,
  },
  horizontalList: {
    paddingHorizontal: SPACING.screenPadding,
    paddingVertical: 4,
    gap: 12,
  },
  providersStack: {
    gap: 12,
  },
});

export default HomeScreen;
