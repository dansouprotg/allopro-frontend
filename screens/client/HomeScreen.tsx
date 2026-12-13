import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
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
import i18n from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { CATEGORY_COLORS, COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../../services/api';
import { CardListSkeleton, RowListSkeleton } from '../../components/SkeletonLoader';
import {
  AppBellIcon,
  AppCloseIcon,
  AppFilterIcon,
  AppSearchIcon,
} from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { Chip } from '../../components/ui/Chip';
import { PromoCard } from '../../components/ui/PromoCard';
import { ServiceCard, TRADE_IMAGES } from '../../components/ui/ServiceCard';
import { ProviderCard } from '../../components/ui/ProviderCard';
import { ActiveBookingCard } from '../../components/ui/ActiveBookingCard';
import { EmptyState } from '../../components/ui/EmptyState';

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

const SUGGESTION_KEYS = ['plumbing', 'electrical', 'cleaning', 'acRepair', 'painting'] as const;

const HomeScreen = ({ navigation }: any) => {
  const { user, token } = useAuth();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<any[]>([]);
  const [activeBooking, setActiveBooking] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const vendorsRes = await fetch(createApiUrl(API_ENDPOINTS.VENDORS));
      const vendorsData = await vendorsRes.json();
      if (vendorsData.vendors) {
        setVendors(vendorsData.vendors);
      }

      if (token) {
        const bookingsRes = await fetch(createApiUrl(API_ENDPOINTS.BOOKINGS), {
          headers: { Authorization: `Bearer ${token}` },
        });
        const bookingsData = await bookingsRes.json();
        if (Array.isArray(bookingsData.bookings)) {
          const active = bookingsData.bookings.find(
            (b: any) => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS' || b.status === 'PENDING'
          );
          setActiveBooking(active || null);
        }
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
  }, [token]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const firstName = user?.firstName || 'Guest';

  const filteredVendors = searchQuery.trim()
    ? vendors.filter((v) => {
        const q = searchQuery.toLowerCase();
        const name = `${v.firstName} ${v.lastName}`.toLowerCase();
        const prof = (v.profile?.profession || '').toLowerCase();
        return name.includes(q) || prof.includes(q);
      })
    : vendors;

  const renderCategoryItem = ({
    item,
    index,
  }: {
    item: (typeof SERVICE_CATEGORIES)[0];
    index: number;
  }) => {
    const colorScheme = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
    const dbSpecialtyName = DB_SPECIALTIES[item.key] || item.key;

    return (
      <TouchableOpacity
        style={styles.categoryCard}
        activeOpacity={0.82}
        onPress={() =>
          navigation.navigate('VendorList', {
            specialty: dbSpecialtyName,
            categoryName: i18n.t(`services.${item.key}`),
          })
        }
      >
        <View style={[styles.categoryImageWrap, { backgroundColor: colorScheme.bg }]}>
          <Image
            source={TRADE_IMAGES[item.key] || TRADE_IMAGES.repair}
            style={styles.categoryImage}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.categoryLabel} numberOfLines={1}>
          {i18n.t(`services.${item.key}`)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <ScrollView
        style={styles.scrollView}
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
        {/* Qwash-style Deep Blue Gradient Header */}
        <GradientBox
          colors={GRADIENTS.header}
          style={[styles.heroHeader, { paddingTop: Math.max(insets.top + 12, 24) }]}
        >
          <View style={styles.topActionBar}>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <Image
                  source={require('../../assets/allo-logo.png')}
                  style={styles.brandLogo}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandName}>{i18n.t('appName')}</Text>
            </View>

            <View style={styles.headerButtons}>
              <TouchableOpacity
                style={styles.headerCircleBtn}
                onPress={() => navigation.navigate('Services')}
                activeOpacity={0.8}
                accessibilityLabel="Search services"
              >
                <AppSearchIcon size={18} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.headerCircleBtn}
                onPress={() => navigation.navigate('Bookings')}
                activeOpacity={0.8}
                accessibilityLabel="Notifications"
              >
                <AppBellIcon size={18} color={COLORS.white} />
                {activeBooking ? <View style={styles.notifDot} /> : null}
              </TouchableOpacity>
            </View>
          </View>
        </GradientBox>

        {/* Sliding Rounded White Sheet */}
        <View style={styles.sheet}>
          {/* Mixed-Weight Greeting */}
          <View style={styles.greetingBlock}>
            <Text style={styles.greetingTitle}>
              {i18n.t('home.hello')} <Text style={styles.greetingName}>{firstName},</Text>{' '}
              <Text style={styles.greetingLight}>ready?</Text>
            </Text>
            <Text style={styles.greetingSub}>{i18n.t('home.whatService')}</Text>
          </View>

          {/* Floating Pill Search Bar */}
          <View style={styles.searchRow}>
            <View style={styles.searchPill}>
              <AppSearchIcon size={18} color={COLORS.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder={i18n.t('home.searchPlaceholder')}
                placeholderTextColor={COLORS.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 ? (
                <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <AppCloseIcon size={16} color={COLORS.textMuted} />
                </TouchableOpacity>
              ) : null}
            </View>
            <TouchableOpacity
              style={styles.filterCircleBtn}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Services')}
              accessibilityLabel="Filter services"
            >
              <AppFilterIcon size={19} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Suggestion Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsRow}
          >
            {SUGGESTION_KEYS.map((key) => {
              const label = i18n.t(`services.${key}`);
              return (
                <Chip
                  key={key}
                  label={label}
                  onPress={() =>
                    navigation.navigate('VendorList', {
                      specialty: DB_SPECIALTIES[key] || key,
                      categoryName: label,
                    })
                  }
                />
              );
            })}
          </ScrollView>

          {/* Horizontally Scrollable Illustrated Categories */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{i18n.t('home.categories')}</Text>
              <TouchableOpacity
                style={styles.seeAllBtn}
                onPress={() => navigation.navigate('Services')}
              >
                <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={SERVICE_CATEGORIES}
              renderItem={renderCategoryItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </View>

          {/* Active Booking Step Tracker Card (Qwash style when present) */}
          {activeBooking ? (
            <View style={styles.sectionPadded}>
              <View style={styles.sectionHeaderNoPad}>
                <Text style={styles.sectionTitle}>{i18n.t('bookings.title')}</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Bookings')}>
                  <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
                </TouchableOpacity>
              </View>
              <ActiveBookingCard
                booking={activeBooking}
                onPress={() => navigation.navigate('Bookings')}
              />
            </View>
          ) : null}

          {/* Bleeding-Mascot Promo Card */}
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
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{i18n.t('home.featuredServices')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Services')}>
                <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
              </TouchableOpacity>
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
            <View style={styles.sectionHeaderNoPad}>
              <Text style={styles.sectionTitle}>{i18n.t('home.topProviders')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Services')}>
                <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
              </TouchableOpacity>
            </View>

            {isLoading ? (
              <View style={{ marginTop: 12 }}>
                <CardListSkeleton />
                <View style={{ height: 12 }} />
                <RowListSkeleton count={3} />
              </View>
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
              <View style={{ marginTop: 12 }}>
                <EmptyState
                  variant="professionals"
                  title="No matching pros yet"
                  subtitle={
                    searchQuery.trim()
                      ? 'Try another search term or browse all 12 service categories.'
                      : 'Verified Allo Rapido professionals near you will appear here once registered.'
                  }
                  ctaLabel={i18n.t('services.allServices')}
                  onCtaPress={() => navigation.navigate('Services')}
                />
              </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 112,
  },
  heroHeader: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 42,
  },
  topActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  brandLogo: {
    width: 30,
    height: 30,
  },
  brandName: {
    fontSize: SIZES.lg,
    color: COLORS.white,
    ...FONTS.extraBold,
    letterSpacing: -0.3,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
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
  sheet: {
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingTop: SIZES.spacing24,
  },
  greetingBlock: {
    paddingHorizontal: SIZES.spacing20,
  },
  greetingTitle: {
    fontSize: 25,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
    letterSpacing: -0.4,
  },
  greetingName: {
    color: COLORS.primary,
  },
  greetingLight: {
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  greetingSub: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    marginTop: SIZES.spacing16,
    gap: 10,
  },
  searchPill: {
    flex: 1,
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
  filterCircleBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  suggestionsRow: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing12,
    gap: 8,
  },
  section: {
    marginTop: SIZES.spacing24,
  },
  sectionPadded: {
    marginTop: SIZES.spacing24,
    paddingHorizontal: SIZES.spacing20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.spacing20,
    marginBottom: SIZES.spacing12,
  },
  sectionHeaderNoPad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SIZES.spacing12,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingLeft: 12,
  },
  seeAllText: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  horizontalList: {
    paddingHorizontal: SIZES.spacing20,
    gap: 12,
  },
  categoryCard: {
    width: 92,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  categoryImageWrap: {
    width: 74,
    height: 68,
    borderRadius: RADII.md,
    overflow: 'hidden',
    marginBottom: 8,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryLabel: {
    fontSize: 12,
    color: COLORS.textInk,
    ...FONTS.bold,
    textAlign: 'center',
  },
  providersStack: {
    gap: 12,
  },
});

export default HomeScreen;
