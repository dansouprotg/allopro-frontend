import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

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
          backgroundColor: '#E1E9EE',
          opacity: pulse,
        },
        style,
      ]}
    />
  );
};

export const CardSkeleton = () => (
  <View style={styles.card}>
    <SkeletonItem width="100%" height={100} borderRadius={8} />
    <View style={styles.cardInfo}>
      <SkeletonItem width="80%" height={16} borderRadius={4} style={{ marginBottom: 6 }} />
      <SkeletonItem width="50%" height={12} borderRadius={4} style={{ marginBottom: 8 }} />
      <SkeletonItem width="30%" height={12} borderRadius={4} />
    </View>
  </View>
);

export const RowSkeleton = () => (
  <View style={styles.row}>
    <SkeletonItem width={50} height={50} borderRadius={25} style={{ marginRight: 12 }} />
    <View style={{ flex: 1 }}>
      <SkeletonItem width="60%" height={16} borderRadius={4} style={{ marginBottom: 6 }} />
      <SkeletonItem width="40%" height={12} borderRadius={4} style={{ marginBottom: 6 }} />
      <SkeletonItem width="30%" height={10} borderRadius={4} />
    </View>
    <SkeletonItem width={60} height={28} borderRadius={14} />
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
    width: 160,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ECECEC',
    padding: 8,
    marginRight: 12,
  },
  cardInfo: {
    paddingTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  category: {
    alignItems: 'center',
    width: 76,
    marginRight: 8,
  },
  horizontalList: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
});
