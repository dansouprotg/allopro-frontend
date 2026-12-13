import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ScrollView } from 'react-native';
import { COLORS, RADII } from '../constants/theme';

export const SkeletonItem = ({ width, height, borderRadius = 8, style }: any) => {
  const pulse = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const startPulse = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 0.7,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };
    startPulse();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: COLORS.primarySoft,
          opacity: pulse,
        },
        style,
      ]}
    />
  );
};

export const CardSkeleton = () => (
  <View style={styles.card}>
    <SkeletonItem width="100%" height={116} borderRadius={16} />
    <View style={styles.cardInfo}>
      <SkeletonItem width="78%" height={15} borderRadius={6} style={{ marginBottom: 6 }} />
      <SkeletonItem width="48%" height={12} borderRadius={6} />
    </View>
  </View>
);

export const RowSkeleton = () => (
  <View style={styles.row}>
    <SkeletonItem width={54} height={54} borderRadius={27} style={{ marginRight: 12 }} />
    <View style={{ flex: 1 }}>
      <SkeletonItem width="62%" height={15} borderRadius={6} style={{ marginBottom: 8 }} />
      <SkeletonItem width="42%" height={12} borderRadius={6} style={{ marginBottom: 6 }} />
      <SkeletonItem width="28%" height={10} borderRadius={6} />
    </View>
    <SkeletonItem width={40} height={40} borderRadius={20} />
  </View>
);

export const CategorySkeleton = () => (
  <View style={styles.category}>
    <SkeletonItem width={60} height={60} borderRadius={12} style={{ marginBottom: 6 }} />
    <SkeletonItem width={50} height={10} borderRadius={4} />
  </View>
);

export const CategoryListSkeleton = () => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
    {[1, 2, 3, 4, 5].map((i) => (
      <CategorySkeleton key={i} />
    ))}
  </ScrollView>
);

export const CardListSkeleton = () => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
    {[1, 2, 3].map((i) => (
      <CardSkeleton key={i} />
    ))}
  </ScrollView>
);

export const RowListSkeleton = ({ count = 3 }: { count?: number }) => (
  <View style={{ width: '100%' }}>
    {Array.from({ length: count }).map((_, i) => (
      <RowSkeleton key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: 168,
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 10,
    marginRight: 12,
  },
  cardInfo: {
    paddingTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  category: {
    alignItems: 'center',
    width: 96,
    marginRight: 12,
  },
  horizontalList: {
    paddingVertical: 6,
  },
});
