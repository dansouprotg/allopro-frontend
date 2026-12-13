import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  RefreshControl,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18n from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS, CATEGORY_COLORS } from '../../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../../services/api';
import { CardListSkeleton, RowListSkeleton } from '../../components/SkeletonLoader';
import {
  AppBellIcon,
  AppBriefcaseIcon,
  AppFilterIcon,
  AppSearchIcon,
  AppStarIcon,
  AppUserIcon,
  ServiceCategoryIcon,
} from '../../components/AppIcons';

const SERVICE_CATEGORIES = [
  { id: '1', key: 'plumbing', icon: 'water-pump' },
  { id: '2', key: 'electrical', icon: 'lightning-bolt' },
  { id: '3', key: 'carpentry', icon: 'hammer-wrench' },
  { id: '4', key: 'painting', icon: 'format-paint' },
  { id: '5', key: 'cleaning', icon: 'broom' },
  { id: '6', key: 'hairBeauty', icon: 'content-cut' },
  { id: '7', key: 'mechanic', icon: 'car-wrench' },
  { id: '8', key: 'acRepair', icon: 'air-conditioner' },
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
  {
    id: 'plumbing',
    key: 'plumbing',
    image: require('../../assets/illustrations/trade-plumbing.png'),
  },
  {
    id: 'electrical',
    key: 'electrical',
    image: require('../../assets/illustrations/trade-electrical.png'),
  },
  {
    id: 'carpentry',
    key: 'carpentry',
    image: require('../../assets/illustrations/trade-carpentry.png'),
  },
  {
    id: 'painting',
    key: 'painting',
    image: require('../../assets/illustrations/trade-painting.png'),
  },
];

const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const vendorsRes = await fetch(createApiUrl(API_ENDPOINTS.VENDORS));
      const vendorsData = await vendorsRes.json();
      if (vendorsData.vendors) {
        setVendors(vendorsData.vendors);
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

  const greeting = user
    ? `${i18n.t('home.hello')}, ${user.firstName}`
    : i18n.t('home.hello');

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
        style={styles.categoryItem}
        activeOpacity={0.75}
        onPress={() =>
          navigation.navigate('VendorList', {
            specialty: dbSpecialtyName,
            categoryName: i18n.t(`services.${item.key}`),
          })
        }
      >
        <View style={[styles.categoryIconContainer, { backgroundColor: colorScheme.bg }]}>
          <ServiceCategoryIcon categoryKey={item.key} size={26} color={colorScheme.icon} />
        </View>
        <Text style={styles.categoryLabel} numberOfLines={1}>
          {i18n.t(`services.${item.key}`)}
        </Text>
      </TouchableOpacity>
    );
  };

  const filteredVendors = searchQuery.trim()
    ? vendors.filter((v) => {
        const q = searchQuery.toLowerCase();
        const name = `${v.firstName} ${v.lastName}`.toLowerCase();
        const prof = (v.profile?.profession || '').toLowerCase();
        return name.includes(q) || prof.includes(q);
      })
    : vendors;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={styles.headerSubtitle}>{i18n.t('home.whatService')}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.notifButton} activeOpacity={0.75}>
            <AppBellIcon size={20} color={COLORS.textPrimary} />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <AppSearchIcon size={19} color={COLORS.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder={i18n.t('home.searchPlaceholder')}
              placeholderTextColor={COLORS.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            style={styles.filterButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Services')}
          >
            <AppFilterIcon size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Service Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{i18n.t('home.categories')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={SERVICE_CATEGORIES}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Illustrated Handyman Banner */}
        <TouchableOpacity
          style={styles.promoBanner}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Services')}
        >
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>{i18n.t('home.whatService')}</Text>
            <Text style={styles.promoSubtitle}>{i18n.t('tagline')}</Text>
            <View style={styles.promoButton}>
              <Text style={styles.promoButtonText}>{i18n.t('home.getStarted')}</Text>
            </View>
          </View>
          <View style={styles.promoIllustrationBox}>
            <Image
              source={require('../../assets/illustrations/hero-handyman.png')}
              style={styles.promoIllustration}
              resizeMode="contain"
            />
          </View>
        </TouchableOpacity>

        {/* Featured Trades */}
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
            contentContainerStyle={styles.featuredList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.featuredCard}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('VendorList', {
                    specialty: DB_SPECIALTIES[item.key] || item.key,
                    categoryName: i18n.t(`services.${item.key}`),
                  })
                }
              >
                <View style={styles.featuredImageWrap}>
                  <Image source={item.image} style={styles.featuredImage} resizeMode="cover" />
                </View>
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredName} numberOfLines={1}>
                    {i18n.t(`services.${item.key}`)}
                  </Text>
                  <Text style={styles.featuredCategory} numberOfLines={1}>
                    {i18n.t('common.available')}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Top Providers */}
        <View style={[styles.section, { marginBottom: SIZES.spacing32 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{i18n.t('home.topProviders')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <View style={{ paddingHorizontal: SIZES.spacing20 }}>
              <CardListSkeleton />
              <View style={{ height: 12 }} />
              <RowListSkeleton count={3} />
            </View>
          ) : filteredVendors.length > 0 ? (
            filteredVendors.slice(0, 5).map((item) => {
              const profile = item.profile || {};
              const imageUrl =
                profile.images && profile.images.length > 0 ? profile.images[0] : null;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.providerCard}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                >
                  <View style={styles.providerAvatar}>
                    {imageUrl ? (
                      <Image source={{ uri: imageUrl }} style={styles.providerAvatarImg} />
                    ) : (
                      <AppBriefcaseIcon size={22} color={COLORS.primary} />
                    )}
                  </View>
                  <View style={styles.providerInfo}>
                    <Text style={styles.providerName}>
                      {item.firstName} {item.lastName}
                    </Text>
                    <Text style={styles.providerService}>
                      {profile.profession || i18n.t('common.available')}
                    </Text>
                    <View style={styles.ratingRow}>
                      <AppStarIcon size={12} color={COLORS.accent} />
                      <Text style={styles.ratingTextSmall}>
                        {profile.averageRating || '5.0'}
                      </Text>
                      <Text style={styles.providerJobs}>• {profile.totalJobs || '0'} jobs</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.bookBtn}
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                  >
                    <Text style={styles.bookBtnText}>{i18n.t('home.bookNow')}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })
          ) : (
            <View style={styles.emptyFeaturedContainer}>
              <View style={styles.emptyAvatar}>
                <AppUserIcon size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.emptyFeaturedText}>No active artisans registered yet</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing16,
    paddingBottom: SIZES.spacing8,
    backgroundColor: COLORS.background,
  },
  greeting: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  headerSubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing2,
  },
  notifButton: {
    width: 42,
    height: 42,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: COLORS.accent,
    borderRadius: 4,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    ...FONTS.bold,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    gap: 10,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    flex: 1,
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
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: SIZES.spacing20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    marginBottom: SIZES.spacing12,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  seeAllText: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    ...FONTS.semiBold,
  },
  categoriesList: {
    paddingHorizontal: SIZES.spacing16,
    gap: 10,
  },
  categoryItem: {
    alignItems: 'center',
    width: 78,
  },
  categoryIconContainer: {
    width: 58,
    height: 58,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing6,
  },
  categoryLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
    textAlign: 'center',
    width: 74,
  },
  promoBanner: {
    marginHorizontal: SIZES.spacing20,
    marginTop: SIZES.spacing20,
    borderRadius: SIZES.radiusLg,
    backgroundColor: COLORS.primary,
    padding: SIZES.spacing16,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  promoContent: {
    flex: 1,
    paddingRight: SIZES.spacing10,
  },
  promoTitle: {
    fontSize: SIZES.lg,
    color: COLORS.white,
    ...FONTS.bold,
    marginBottom: SIZES.spacing4,
  },
  promoSubtitle: {
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.88)',
    marginBottom: SIZES.spacing12,
    lineHeight: 18,
  },
  promoButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: SIZES.spacing8,
    paddingHorizontal: SIZES.spacing16,
    borderRadius: SIZES.radiusSm,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  promoIllustrationBox: {
    width: 96,
    height: 96,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    padding: 4,
  },
  promoIllustration: {
    width: '100%',
    height: '100%',
  },
  featuredList: {
    paddingHorizontal: SIZES.spacing16,
    gap: 12,
  },
  featuredCard: {
    width: 154,
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  featuredImageWrap: {
    width: '100%',
    height: 124,
    backgroundColor: COLORS.backgroundGray,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredInfo: {
    padding: SIZES.spacing10,
  },
  featuredName: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: 2,
  },
  featuredCategory: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.semiBold,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingTextSmall: {
    fontSize: SIZES.xs,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SIZES.spacing20,
    marginBottom: SIZES.spacing10,
    padding: SIZES.spacing12,
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  providerAvatar: {
    width: 50,
    height: 50,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
    backgroundColor: COLORS.primarySoft,
    overflow: 'hidden',
  },
  providerAvatarImg: {
    width: '100%',
    height: '100%',
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  providerService: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.semiBold,
    marginTop: 2,
  },
  providerJobs: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  bookBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: SIZES.spacing8,
    paddingHorizontal: SIZES.spacing12,
    borderRadius: SIZES.radiusSm,
  },
  bookBtnText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    ...FONTS.bold,
  },
  emptyFeaturedContainer: {
    padding: SIZES.spacing16,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    marginHorizontal: SIZES.spacing20,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emptyAvatar: {
    width: 40,
    height: 40,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyFeaturedText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.sm,
    ...FONTS.medium,
  },
});

export default HomeScreen;
