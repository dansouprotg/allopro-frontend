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
import { Bell, Search, SlidersHorizontal, Wrench, Briefcase, Star, User } from 'lucide-react-native';
import i18n from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS, CATEGORY_COLORS } from '../../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../../services/api';
import { CardListSkeleton, RowListSkeleton } from '../../components/SkeletonLoader';

// Default service categories with icons
const SERVICE_CATEGORIES = [
  { id: '1', key: 'plumbing', icon: 'water-pump', emoji: '🔧' },
  { id: '2', key: 'electrical', icon: 'lightning-bolt', emoji: '⚡' },
  { id: '3', key: 'carpentry', icon: 'hammer-wrench', emoji: '🔨' },
  { id: '4', key: 'painting', icon: 'format-paint', emoji: '🎨' },
  { id: '5', key: 'cleaning', icon: 'broom', emoji: '🧹' },
  { id: '6', key: 'hairBeauty', icon: 'content-cut', emoji: '💇' },
  { id: '7', key: 'mechanic', icon: 'car-wrench', emoji: '🔩' },
  { id: '8', key: 'acRepair', icon: 'air-conditioner', emoji: '❄️' },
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
    ? `${i18n.t('home.hello')} 👋, ${user.firstName}`
    : `${i18n.t('home.hello')} 👋`;

  const renderCategoryItem = ({ item, index }: { item: typeof SERVICE_CATEGORIES[0]; index: number }) => {
    const colorScheme = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
    
    // Map client category to database specialty name
    const dbSpecialties: Record<string, string> = {
      plumbing: 'Plumbing',
      electrical: 'Electrical',
      carpentry: 'Carpentry',
      painting: 'Painting',
      cleaning: 'Cleaning',
      hairBeauty: 'Hair & Beauty',
      mechanic: 'Mechanic',
      acRepair: 'AC Repair',
    };
    const dbSpecialtyName = dbSpecialties[item.key] || item.key;

    return (
      <TouchableOpacity 
        style={styles.categoryItem} 
        activeOpacity={0.7}
        onPress={() => navigation.navigate('VendorList', { 
          specialty: dbSpecialtyName,
          categoryName: i18n.t(`services.${item.key}`)
        })}
      >
        <View style={[styles.categoryIconContainer, { backgroundColor: colorScheme.bg }]}>
          <Text style={styles.categoryEmoji}>{item.emoji}</Text>
        </View>
        <Text style={styles.categoryLabel} numberOfLines={1}>
          {i18n.t(`services.${item.key}`)}
        </Text>
      </TouchableOpacity>
    );
  };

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
          <TouchableOpacity style={styles.notifButton}>
            <Bell size={24} color={COLORS.textPrimary} />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={22} color={COLORS.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder={i18n.t('home.searchPlaceholder')}
              placeholderTextColor={COLORS.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <SlidersHorizontal size={22} color={COLORS.white} />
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

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>
              {i18n.t('home.whatService')}
            </Text>
            <Text style={styles.promoSubtitle}>
              {i18n.t('tagline')}
            </Text>
            <TouchableOpacity 
              style={styles.promoButton} 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Services')}
            >
              <Text style={styles.promoButtonText}>{i18n.t('home.getStarted')}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.promoIcon}>
            <Wrench size={60} color="rgba(255,255,255,0.3)" />
          </View>
        </View>

        {/* Featured Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{i18n.t('home.featuredServices')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={styles.seeAllText}>{i18n.t('home.seeAll')}</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <CardListSkeleton />
          ) : vendors.length > 0 ? (
            <FlatList
              data={vendors}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.featuredList}
              renderItem={({ item }) => {
                const profile = item.profile || {};
                const imageUrl = profile.images && profile.images.length > 0 ? profile.images[0] : null;
                return (
                  <TouchableOpacity 
                    style={styles.featuredCard} 
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                  >
                    <View style={styles.featuredImagePlaceholder}>
                      {imageUrl ? (
                        <Image source={{ uri: imageUrl }} style={styles.featuredImage} />
                      ) : (
                        <Briefcase size={40} color={COLORS.primaryLight} />
                      )}
                    </View>
                    <View style={styles.featuredInfo}>
                      <Text style={styles.featuredName} numberOfLines={1}>
                        {item.firstName} {item.lastName}
                      </Text>
                      <Text style={styles.featuredCategory} numberOfLines={1}>
                        {profile.profession || i18n.t('common.available')}
                      </Text>
                      <View style={styles.ratingRow}>
                        <Star size={14} color={COLORS.accent} fill={COLORS.accent} />
                        <Text style={styles.ratingText}>{profile.averageRating || '5.0'}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          ) : (
            // Show default service cards when no vendors
            <FlatList
              data={SERVICE_CATEGORIES.slice(0, 4)}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.featuredList}
              renderItem={({ item, index }) => {
                const colorScheme = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
                return (
                  <TouchableOpacity 
                    style={styles.featuredCard} 
                    activeOpacity={0.8}
                    onPress={() => {
                      const dbSpecialties: Record<string, string> = {
                        plumbing: 'Plumbing',
                        electrical: 'Electrical',
                        carpentry: 'Carpentry',
                        painting: 'Painting',
                        cleaning: 'Cleaning',
                        hairBeauty: 'Hair & Beauty',
                        mechanic: 'Mechanic',
                        acRepair: 'AC Repair',
                      };
                      navigation.navigate('VendorList', { 
                        specialty: dbSpecialties[item.key] || item.key,
                        categoryName: i18n.t(`services.${item.key}`)
                      });
                    }}
                  >
                    <View style={[styles.featuredImagePlaceholder, { backgroundColor: colorScheme.bg }]}>
                      <Text style={{ fontSize: 36 }}>{item.emoji}</Text>
                    </View>
                    <View style={styles.featuredInfo}>
                      <Text style={styles.featuredName} numberOfLines={1}>
                        {i18n.t(`services.${item.key}`)}
                      </Text>
                      <Text style={styles.featuredCategory} numberOfLines={1}>
                        {i18n.t('common.available')}
                      </Text>
                      <View style={styles.ratingRow}>
                        <Star size={14} color={COLORS.accent} fill={COLORS.accent} />
                        <Text style={styles.ratingText}>4.{5 + index}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          )}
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
              <RowListSkeleton count={3} />
            </View>
          ) : vendors.length > 0 ? (
            vendors.slice(0, 3).map((item, index) => {
              const profile = item.profile || {};
              const imageUrl = profile.images && profile.images.length > 0 ? profile.images[0] : null;
              return (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.providerCard} 
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                >
                  <View style={styles.providerAvatar}>
                    {imageUrl ? (
                      <Image source={{ uri: imageUrl }} style={styles.providerAvatarImg} />
                    ) : (
                      <User size={28} color={COLORS.primary} />
                    )}
                  </View>
                  <View style={styles.providerInfo}>
                    <Text style={styles.providerName}>{item.firstName} {item.lastName}</Text>
                    <Text style={styles.providerService}>{profile.profession || i18n.t('common.available')}</Text>
                    <View style={styles.ratingRow}>
                      <Star size={12} color={COLORS.accent} />
                      <Text style={styles.ratingTextSmall}>{profile.averageRating || '5.0'}</Text>
                      <Text style={styles.providerJobs}>• {profile.totalJobs || '0'} jobs</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    style={styles.bookBtn} 
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                  >
                    <Text style={styles.bookBtnText}>{i18n.t('home.bookNow')}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })
          ) : (
            // Fallback to mock providers if no vendors
            [1, 2, 3].map((_, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.providerCard} 
                activeOpacity={0.7}
                onPress={() => {
                  const dbSpecialties: Record<string, string> = {
                    plumbing: 'Plumbing',
                    electrical: 'Electrical',
                    carpentry: 'Carpentry',
                    painting: 'Painting',
                    cleaning: 'Cleaning',
                    hairBeauty: 'Hair & Beauty',
                    mechanic: 'Mechanic',
                    acRepair: 'AC Repair',
                  };
                  navigation.navigate('VendorList', { 
                    specialty: dbSpecialties[SERVICE_CATEGORIES[index].key] || SERVICE_CATEGORIES[index].key,
                    categoryName: i18n.t(`services.${SERVICE_CATEGORIES[index].key}`)
                  });
                }}
              >
                <View style={[styles.providerAvatar, { backgroundColor: CATEGORY_COLORS[index].bg }]}>
                  <User size={28} color={CATEGORY_COLORS[index].icon} />
                </View>
                <View style={styles.providerInfo}>
                  <Text style={styles.providerName}>
                    {index === 0 ? 'Kofi Mensah' : index === 1 ? 'Amara Diallo' : 'Yao Koffi'}
                  </Text>
                  <Text style={styles.providerService}>
                    {i18n.t(`services.${SERVICE_CATEGORIES[index].key}`)}
                  </Text>
                  <View style={styles.ratingRow}>
                    <Star size={12} color={COLORS.accent} />
                    <Text style={styles.ratingTextSmall}>4.{7 + index}</Text>
                    <Text style={styles.providerJobs}>• {10 + index * 5} jobs</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.bookBtn} 
                  activeOpacity={0.8}
                >
                  <Text style={styles.bookBtnText}>{i18n.t('home.bookNow')}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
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
    ...FONTS.bold,
  },
  headerSubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing2,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.backgroundGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: COLORS.error,
    borderRadius: SIZES.radiusFull,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    ...FONTS.bold,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    gap: 12,
    backgroundColor: COLORS.background,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    ...SHADOWS.small,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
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
    width: 48,
    height: 48,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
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
    ...FONTS.medium,
  },
  categoriesList: {
    paddingHorizontal: SIZES.spacing16,
    gap: 8,
  },
  categoryItem: {
    alignItems: 'center',
    width: 76,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing6,
    ...SHADOWS.small,
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    ...FONTS.medium,
    textAlign: 'center',
    width: 70,
  },
  promoBanner: {
    marginHorizontal: SIZES.spacing20,
    marginTop: SIZES.spacing20,
    borderRadius: SIZES.radiusLg,
    backgroundColor: COLORS.primary,
    padding: SIZES.spacing20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: SIZES.lg,
    color: COLORS.white,
    ...FONTS.bold,
    marginBottom: SIZES.spacing4,
  },
  promoSubtitle: {
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SIZES.spacing12,
  },
  promoButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: SIZES.spacing8,
    paddingHorizontal: SIZES.spacing16,
    borderRadius: SIZES.radiusFull,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  promoIcon: {
    marginLeft: SIZES.spacing12,
  },
  featuredList: {
    paddingHorizontal: SIZES.spacing16,
    gap: 12,
  },
  featuredCard: {
    width: 160,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  featuredImagePlaceholder: {
    width: '100%',
    height: 100,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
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
    ...FONTS.semiBold,
    marginBottom: SIZES.spacing2,
  },
  featuredCategory: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SIZES.spacing4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  ratingTextSmall: {
    fontSize: SIZES.xs,
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SIZES.spacing20,
    marginBottom: SIZES.spacing10,
    padding: SIZES.spacing12,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  providerAvatar: {
    width: 50,
    height: 50,
    borderRadius: SIZES.radiusFull,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
    backgroundColor: COLORS.primaryUltraLight,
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
    color: COLORS.textSecondary,
    marginBottom: SIZES.spacing2,
  },
  providerJobs: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  bookBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingVertical: SIZES.spacing6,
    paddingHorizontal: SIZES.spacing12,
    borderRadius: SIZES.radiusFull,
  },
  bookBtnText: {
    color: COLORS.primary,
    fontSize: SIZES.xs,
    ...FONTS.semiBold,
  },
});

export default HomeScreen;
