import React, { useEffect, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../../constants/theme';
import { API_BASE_URL } from '../../services/api';
import i18n from '../../utils/i18n';
import { RowListSkeleton } from '../../components/SkeletonLoader';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { ProviderCard } from '../../components/ui/ProviderCard';
import { EmptyState } from '../../components/ui/EmptyState';

const VendorListScreen = ({ route, navigation }: any) => {
  const { specialty, categoryName } = route.params;
  const insets = useSafeAreaInsets();
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetchVendors();
  }, [specialty]);

  const fetchVendors = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const url = `${API_BASE_URL}/api/vendors?specialty=${encodeURIComponent(specialty)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to load');
      const data = await response.json();
      if (data.vendors) {
        setVendors(data.vendors);
      }
    } catch (error) {
      console.error('Error fetching vendors:', error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScreenHeader
        onBack={() => navigation.goBack()}
        title={categoryName || specialty}
        subtitle="Verified Allo Rapido pros near you"
        badgeText={vendors.length > 0 ? `${vendors.length} pros` : undefined}
      />

      <Sheet noPadding style={styles.sheet}>
        {isLoading ? (
          <View style={styles.loadingWrap}>
            <RowListSkeleton count={4} />
          </View>
        ) : hasError && vendors.length === 0 ? (
          <View style={styles.emptyWrap}>
            <EmptyState
              variant="error"
              title={i18n.t('common.error')}
              subtitle={i18n.t('errors.networkError')}
              ctaLabel={i18n.t('common.retry')}
              onCtaPress={fetchVendors}
            />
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
            contentContainerStyle={[
              styles.listContent,
              { paddingBottom: Math.max(insets.bottom, 20) + 12 },
            ]}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyWrap}>
            <EmptyState
              variant="providers"
              title="No Professionals Found"
              subtitle={`There are currently no pros listed under "${categoryName || specialty}".`}
              ctaLabel="Try Another Category"
              onCtaPress={() => navigation.goBack()}
            />
          </View>
        )}
      </Sheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  sheet: {
    flex: 1,
    paddingTop: SPACING.xl,
  },
  loadingWrap: {
    paddingHorizontal: SPACING.screenPadding,
  },
  listContent: {
    paddingHorizontal: SPACING.screenPadding,
    gap: 12,
  },
  emptyWrap: {
    paddingHorizontal: SPACING.screenPadding,
  },
});

export default VendorListScreen;
