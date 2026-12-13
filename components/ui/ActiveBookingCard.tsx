import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SIZES } from '../../constants/theme';

const STEPS = [
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'ON_THE_WAY', label: 'On the way' },
  { key: 'IN_PROGRESS', label: 'Started' },
  { key: 'COMPLETED', label: 'Completed' },
];

function getStepIndex(status: string): number {
  switch (status) {
    case 'COMPLETED':
      return 3;
    case 'IN_PROGRESS':
      return 2;
    case 'CONFIRMED':
      return 1;
    default:
      return 0;
  }
}

interface ActiveBookingCardProps {
  booking: any;
  onPress: () => void;
}

/**
 * Qwash-inspired active booking tracker card (Reference A).
 */
export const ActiveBookingCard = ({ booking, onPress }: ActiveBookingCardProps) => {
  const activeStep = getStepIndex(booking?.status || 'CONFIRMED');
  const vendorName = booking?.vendor
    ? `${booking.vendor.firstName} ${booking.vendor.lastName}`
    : booking?.vendorName || 'Assigned Pro';
  const orderCode = booking?.securityCode || `#${String(booking?.id || '1024').slice(-5)}`;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>
            {vendorName}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            Code {orderCode} • {booking?.clientAddress || 'Confirmed booking'}
          </Text>
        </View>
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{booking?.status || 'CONFIRMED'}</Text>
        </View>
      </View>

      {/* Progress Track */}
      <View style={styles.trackWrap}>
        <View style={styles.trackBg} />
        <View
          style={[
            styles.trackFill,
            { width: `${Math.round((activeStep / (STEPS.length - 1)) * 100)}%` },
          ]}
        />
        <View style={styles.dotsRow}>
          {STEPS.map((s, idx) => {
            const reached = idx <= activeStep;
            return (
              <View key={s.key} style={styles.stepCol}>
                <View style={[styles.dot, reached ? styles.dotActive : styles.dotInactive]} />
                <Text style={[styles.stepLabel, reached && styles.stepLabelActive]} numberOfLines={1}>
                  {s.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SIZES.spacing16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  sub: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
    ...FONTS.medium,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primarySoft,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  trackWrap: {
    marginTop: SIZES.spacing16,
    position: 'relative',
  },
  trackBg: {
    position: 'absolute',
    top: 5,
    left: 16,
    right: 16,
    height: 3,
    backgroundColor: COLORS.borderLight,
    borderRadius: 2,
  },
  trackFill: {
    position: 'absolute',
    top: 5,
    left: 16,
    height: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepCol: {
    alignItems: 'center',
    width: '24%',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  dotActive: {
    backgroundColor: COLORS.accent,
  },
  dotInactive: {
    backgroundColor: COLORS.border,
  },
  stepLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 5,
    ...FONTS.medium,
  },
  stepLabelActive: {
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
});
