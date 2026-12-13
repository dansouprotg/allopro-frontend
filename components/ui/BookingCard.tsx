import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { AppChatIcon, AppCheckIcon, AppClockIcon, AppMapPinIcon, AppQrIcon } from '../AppIcons';
import { Avatar } from './Avatar';

const STEPS = [
  { key: 'PENDING', label: 'Pending' },
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'IN_PROGRESS', label: 'In Progress' },
  { key: 'COMPLETED', label: 'Completed' },
];

function getStepIndex(status?: string): number {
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

function getStatusColors(status?: string) {
  switch (status) {
    case 'CONFIRMED':
      return { bg: COLORS.primarySoft, text: COLORS.primaryDeep };
    case 'IN_PROGRESS':
      return { bg: COLORS.accentSoft, text: COLORS.accentDark };
    case 'COMPLETED':
      return { bg: COLORS.successLight, text: '#047857' };
    case 'CANCELLED':
      return { bg: COLORS.backgroundGray, text: COLORS.textSecondary };
    default:
      return { bg: COLORS.warningLight, text: '#B45309' };
  }
}

interface BookingCardProps {
  booking: any;
  isVendor?: boolean;
  index?: number;
  compact?: boolean;
  onPress?: () => void;
  onChatPress?: () => void;
  onScanPress?: () => void;
}

export const BookingCard = ({
  booking,
  isVendor = false,
  index = 0,
  compact = false,
  onPress,
  onChatPress,
  onScanPress,
}: BookingCardProps) => {
  const activeStep = getStepIndex(booking?.status);
  const badgeColors = getStatusColors(booking?.status);
  const displayName = isVendor
    ? `${booking?.client?.firstName || 'Client'} ${booking?.client?.lastName || ''}`.trim()
    : `${booking?.vendor?.firstName || 'Allo Rapido'} ${booking?.vendor?.lastName || 'Pro'}`.trim();
  const orderCode = booking?.securityCode || `#${String(booking?.id || '1024').slice(-6)}`;

  const showTracker = booking?.status !== 'CANCELLED';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.9 : 1}
    >
      {/* Top Row */}
      <View style={styles.topRow}>
        <Avatar index={index} size={46} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name} numberOfLines={1}>
            {displayName}
          </Text>
          <Text style={styles.codeText} numberOfLines={1}>
            Order {orderCode}
          </Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: badgeColors.bg }]}>
          <Text style={[styles.statusText, { color: badgeColors.text }]}>
            {booking?.status || 'PENDING'}
          </Text>
        </View>
      </View>

      {/* 4-Step Progress Tracker (Pending, Confirmed, In Progress, Completed) */}
      {showTracker ? (
        <View style={styles.trackWrap}>
          <View style={styles.trackRail} />
          <View
            style={[
              styles.trackFill,
              { width: `${Math.round((activeStep / (STEPS.length - 1)) * 100)}%` },
            ]}
          />
          <View style={styles.stepsRow}>
            {STEPS.map((s, idx) => {
              const reached = idx <= activeStep;
              return (
                <View key={s.key} style={styles.stepCol}>
                  <View style={[styles.dot, reached ? styles.dotActive : styles.dotInactive]} />
                  <Text
                    style={[styles.stepLabel, reached && styles.stepLabelActive]}
                    numberOfLines={1}
                  >
                    {s.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}

      {/* Details & Actions */}
      {!compact ? (
        <>
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <AppClockIcon size={15} color={COLORS.primary} />
              <Text style={styles.detailText}>
                {booking?.createdAt
                  ? `${new Date(booking.createdAt).toLocaleDateString()} ${new Date(
                      booking.createdAt
                    ).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                  : 'Scheduled'}
              </Text>
            </View>
            {booking?.clientAddress ? (
              <View style={styles.detailItem}>
                <AppMapPinIcon size={15} color={COLORS.accent} />
                <Text style={styles.detailText} numberOfLines={1}>
                  {booking.clientAddress}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.footer}>
            <Text style={styles.price}>
              {(booking?.totalAmount ?? 0).toLocaleString()} CFA
            </Text>

            <View style={styles.actions}>
              {onChatPress ? (
                <TouchableOpacity
                  style={styles.chatBtn}
                  onPress={onChatPress}
                  accessibilityRole="button"
                  accessibilityLabel="Message"
                >
                  <AppChatIcon size={18} color={COLORS.primaryDeep} />
                </TouchableOpacity>
              ) : null}

              {!isVendor && onScanPress && booking?.status === 'CONFIRMED' ? (
                <TouchableOpacity
                  style={styles.scanBtn}
                  onPress={onScanPress}
                  accessibilityRole="button"
                >
                  <AppQrIcon size={17} color={COLORS.white} />
                  <Text style={styles.scanBtnText}>Start Job</Text>
                </TouchableOpacity>
              ) : null}

              {!isVendor && onScanPress && booking?.status === 'IN_PROGRESS' ? (
                <TouchableOpacity
                  style={[styles.scanBtn, { backgroundColor: COLORS.success }]}
                  onPress={onScanPress}
                  accessibilityRole="button"
                >
                  <AppCheckIcon size={17} color={COLORS.white} />
                  <Text style={styles.scanBtnText}>End Job</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        </>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  name: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  codeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  statusText: {
    fontSize: 10,
    ...FONTS.bold,
  },
  trackWrap: {
    marginTop: SPACING.lg,
    position: 'relative',
    paddingTop: 5,
  },
  trackRail: {
    position: 'absolute',
    top: 10,
    left: '12%',
    right: '12%',
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.borderLight,
  },
  trackFill: {
    position: 'absolute',
    top: 10,
    left: '12%',
    maxWidth: '76%',
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepCol: {
    alignItems: 'center',
    width: '25%',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    marginBottom: 6,
  },
  dotActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.white,
  },
  dotInactive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },
  stepLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  stepLabelActive: {
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  detailsRow: {
    marginTop: SPACING.md,
    gap: 6,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    ...TYPOGRAPHY.caption,
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  footer: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 18,
    color: COLORS.primaryDeep,
    ...FONTS.extraBold,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chatBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanBtn: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
  },
  scanBtnText: {
    color: COLORS.white,
    fontSize: 13,
    ...FONTS.bold,
  },
});
