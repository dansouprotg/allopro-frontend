import React, { useEffect, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, GRADIENTS, RADII, SIZES } from '../../constants/theme';
import { API_BASE_URL } from '../../services/api';
import i18n from '../../utils/i18n';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { AppChevronLeftIcon } from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { ProviderCard } from '../../components/ui/ProviderCard';
import { EmptyState } from '../../components/ui/EmptyState';

const VendorListScreen = ({ route, navigation }: any) => {
  const { specialty, categoryName } = route.params;
  const insets = useSafeAreaInsets();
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <GradientBox
        colors={GRADIENTS.header}
        style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 10, 22) }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <AppChevronLeftIcon size={22} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.headerTextCol}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {categoryName || specialty}
            </Text>
            <Text style={styles.headerSub}>Allo Rapido Verified Pros</Text>
          </View>
          <View style={{ width: 44 }} />
        </View>
      </GradientBox>

      <View style={styles.sheet}>
        {isLoading ? (
          <View style={styles.loadingWrap}>
            <RowListSkeleton count={4} />
          </View>
        ) : vendors.length > 0 ? (
          <FlatList
            data={vendors}
            renderItem={({ item, index }) => (
              <ProviderCard
                vendor={item}
                index={index}
                availableLabel={i18n.t('common.available')}
                onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
              />
            )}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyWrap}>
            <EmptyState
              variant="professionals"
              title="No Professionals Found"
              subtitle={`There are currently no pros listed under "${categoryName || specialty}".`}
              ctaLabel="Try Another Category"
              onCtaPress={() => navigation.goBack()}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextCol: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontSize: SIZES.xl,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  headerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.82)',
    marginTop: 2,
  },
  sheet: {
    flex: 1,
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingTop: SIZES.spacing16,
  },
  loadingWrap: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing8,
  },
  listContent: {
    padding: SIZES.spacing20,
    gap: 12,
  },
  emptyWrap: {
    padding: SIZES.spacing20,
  },
});

export default VendorListScreen;
