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
import { Search, XCircle, Briefcase, ChevronRight, Star } from 'lucide-react-native';
import i18n from '../utils/i18n';
import { COLORS, SIZES, SHADOWS, FONTS, CATEGORY_COLORS } from '../constants/theme';
import { API_ENDPOINTS, createApiUrl } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';

const ALL_CATEGORIES = [
  { id: '1', key: 'plumbing', icon: 'water-pump', emoji: '🔧' },
  { id: '2', key: 'electrical', icon: 'lightning-bolt', emoji: '⚡' },
  { id: '3', key: 'carpentry', icon: 'hammer-wrench', emoji: '🔨' },
  { id: '4', key: 'painting', icon: 'format-paint', emoji: '🎨' },
  { id: '5', key: 'cleaning', icon: 'broom', emoji: '🧹' },
  { id: '6', key: 'hairBeauty', icon: 'content-cut', emoji: '💇' },
  { id: '7', key: 'mechanic', icon: 'car-wrench', emoji: '🔩' },
  { id: '8', key: 'acRepair', icon: 'air-conditioner', emoji: '❄️' },
  { id: '9', key: 'gardening', icon: 'flower', emoji: '🌱' },
  { id: '10', key: 'moving', icon: 'truck', emoji: '📦' },
  { id: '11', key: 'laundry', icon: 'washing-machine', emoji: '👔' },
  { id: '12', key: 'repair', icon: 'wrench', emoji: '🛠️' },
];

const ServicesScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
          <Search size={22} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder={i18n.t('services.searchPlaceholder')}
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <XCircle size={18} color={COLORS.textMuted} />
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
              const isSelected = selectedCategory === category.id;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryCard,
                    isSelected && { borderColor: COLORS.primary, borderWidth: 2 },
                  ]}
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
                      gardening: 'Gardening',
                      moving: 'Moving',
                      laundry: 'Laundry',
                      repair: 'Repair',
                    };
                    const dbSpecialtyName = dbSpecialties[category.key] || category.key;
                    navigation.navigate('VendorList', { 
                      specialty: dbSpecialtyName,
                      categoryName: i18n.t(`services.${category.key}`)
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <View style={[styles.categoryIconBox, { backgroundColor: colorScheme.bg }]}>
                    <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                  </View>
                  <Text style={styles.categoryName}>{i18n.t(`services.${category.key}`)}</Text>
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
            <Text style={styles.sectionTitle}>Recommended Professionals</Text>
            {vendors.map((item) => {
              const profile = item.profile || {};
              const imageUrl = profile.images && profile.images.length > 0 ? profile.images[0] : null;
              return (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.serviceCard} 
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
                >
                  <View style={styles.serviceIcon}>
                    {imageUrl ? (
                      <Image source={{ uri: imageUrl }} style={styles.serviceImage} />
                    ) : (
                      <View style={[styles.serviceIconPlaceholder, { backgroundColor: COLORS.primarySoft }]}>
                        <Briefcase size={28} color={COLORS.primary} />
                      </View>
                    )}
                  </View>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceName}>{item.firstName} {item.lastName}</Text>
                    <Text style={styles.serviceCategory}>{profile.profession || 'Professional'}</Text>
                    <View style={styles.ratingRow}>
                      <Star size={14} color={COLORS.accent} fill={COLORS.accent} />
                      <Text style={styles.ratingText}>{profile.averageRating || '5.0'}</Text>
                    </View>
                  </View>
                  <ChevronRight size={24} color={COLORS.textMuted} />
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
    ...FONTS.bold,
  },
  searchContainer: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
    backgroundColor: COLORS.background,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    ...SHADOWS.small,
  },
  searchBar: {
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
    gap: 12,
  },
  categoryCard: {
    width: '30%',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  categoryIconBox: {
    width: 52,
    height: 52,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing8,
  },
  categoryEmoji: {
    fontSize: 26,
  },
  categoryName: {
    fontSize: SIZES.xs,
    color: COLORS.textPrimary,
    ...FONTS.medium,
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
    ...FONTS.semiBold,
  },
  serviceCategory: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.medium,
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
