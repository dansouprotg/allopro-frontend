import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import i18n, { getCurrentLanguage, setLanguage } from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import {
  AppBellIcon,
  AppBriefcaseIcon,
  AppChevronRightIcon,
  AppGlobeIcon,
  AppHelpIcon,
  AppInfoIcon,
  AppLogOutIcon,
  AppMapPinIcon,
  AppPhoneIcon,
  AppShieldIcon,
  AppUserIcon,
} from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';

const ProfileScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const handleLogout = () => {
    Alert.alert(i18n.t('profile.logout'), i18n.t('profile.logoutConfirm'), [
      { text: i18n.t('profile.cancel'), style: 'cancel' },
      {
        text: i18n.t('profile.confirm'),
        style: 'destructive',
        onPress: () => logout(),
      },
    ]);
  };

  const completionPct = user?.phone && user?.email ? '100% Complete' : '80% Complete';

  const menuItems = [
    ...(user?.role === 'VENDOR'
      ? [
          {
            icon: <AppBriefcaseIcon size={20} color={COLORS.primaryDeep} />,
            tint: COLORS.primarySoft,
            label: 'Edit Business Profile',
            value: 'Services & NIN status',
            onPress: () => navigation.navigate('EditVendorProfile'),
          },
        ]
      : []),
    {
      icon: <AppUserIcon size={20} color={COLORS.primary} />,
      tint: COLORS.primarySoft,
      label: i18n.t('profile.editProfile'),
      value: `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || undefined,
      onPress: () =>
        Alert.alert(i18n.t('profile.editProfile'), 'Account details synced with Allo Rapido.'),
    },
    {
      icon: <AppGlobeIcon size={20} color={COLORS.primaryDeep} />,
      tint: COLORS.primaryUltraLight,
      label: i18n.t('profile.language'),
      value: currentLang === 'fr' ? i18n.t('profile.french') : i18n.t('profile.english'),
      onPress: toggleLanguage,
    },
    {
      icon: <AppBellIcon size={20} color={COLORS.accent} />,
      tint: COLORS.accentSoft,
      label: i18n.t('profile.notifications'),
      value: 'Booking & chat alerts on',
      onPress: () => navigation.navigate(user?.role === 'VENDOR' ? 'Calendar' : 'Bookings'),
    },
    {
      icon: <AppHelpIcon size={20} color={COLORS.primary} />,
      tint: COLORS.primarySoft,
      label: i18n.t('profile.helpSupport'),
      onPress: () =>
        Alert.alert(i18n.t('profile.helpSupport'), 'Contact Allo Rapido support via chat or bookings.'),
    },
    {
      icon: <AppInfoIcon size={20} color={COLORS.textSecondary} />,
      tint: COLORS.backgroundGray,
      label: i18n.t('profile.about'),
      value: `${i18n.t('profile.version')} 1.0.0`,
      onPress: () => {},
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Gradient Header */}
        <GradientBox
          colors={GRADIENTS.header}
          style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 14, 26) }]}
        >
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>{i18n.t('profile.title')}</Text>
            <TouchableOpacity
              style={styles.langPill}
              onPress={toggleLanguage}
              activeOpacity={0.8}
            >
              <AppGlobeIcon size={15} color={COLORS.white} />
              <Text style={styles.langPillText}>{currentLang.toUpperCase()}</Text>
            </TouchableOpacity>
          </View>
        </GradientBox>

        {/* Overlapping White Sheet */}
        <View style={styles.sheet}>
          {/* Avatar + Ring + Completion Badge + Identity */}
          <View style={styles.profileTop}>
            <View style={styles.avatarOverlap}>
              <Avatar index={0} size={88} ring badgeText={completionPct} />
            </View>
            <Text style={styles.userName}>
              {user ? `${user.firstName} ${user.lastName}` : 'Allo Rapido User'}
            </Text>
            {user?.email ? <Text style={styles.userEmail}>{user.email}</Text> : null}

            <View style={styles.rolePill}>
              {user?.role === 'VENDOR' ? (
                <AppShieldIcon size={15} color={COLORS.primary} />
              ) : (
                <AppUserIcon size={15} color={COLORS.primary} />
              )}
              <Text style={styles.roleText}>
                {user?.role === 'VENDOR' ? i18n.t('auth.vendor') : i18n.t('auth.client')}
              </Text>
            </View>
          </View>

          {/* Saved Details / Address-Style Card (Qwash style) */}
          <View style={styles.savedCard}>
            <Text style={styles.groupTitle}>Account Details</Text>
            <View style={styles.savedRow}>
              <View style={[styles.iconChip, { backgroundColor: COLORS.primarySoft }]}>
                <AppMapPinIcon size={18} color={COLORS.primary} />
              </View>
              <View style={styles.savedInfo}>
                <Text style={styles.savedLabel}>Service Area</Text>
                <Text style={styles.savedValue} numberOfLines={1}>
                  Allo Rapido Verified Coverage
                </Text>
              </View>
            </View>
            <View style={styles.rowDivider} />
            <View style={styles.savedRow}>
              <View style={[styles.iconChip, { backgroundColor: COLORS.accentSoft }]}>
                <AppPhoneIcon size={18} color={COLORS.accent} />
              </View>
              <View style={styles.savedInfo}>
                <Text style={styles.savedLabel}>{i18n.t('auth.phone')}</Text>
                <Text style={styles.savedValue} numberOfLines={1}>
                  {user?.phone || user?.email || 'Verified Member'}
                </Text>
              </View>
            </View>
          </View>

          {/* Grouped Settings Card */}
          <View style={styles.menuCard}>
            {menuItems.map((item, idx) => (
              <TouchableOpacity
                key={item.label}
                style={[styles.menuRow, idx < menuItems.length - 1 && styles.menuBorder]}
                onPress={item.onPress}
                activeOpacity={0.75}
              >
                <View style={[styles.iconChip, { backgroundColor: item.tint }]}>{item.icon}</View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.value ? <Text style={styles.menuValue}>{item.value}</Text> : null}
                </View>
                <AppChevronRightIcon size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Outlined Destructive Log Out Button */}
          <View style={styles.logoutWrap}>
            <Button
              title={i18n.t('profile.logout')}
              variant="dangerOutline"
              onPress={handleLogout}
              icon={<AppLogOutIcon size={18} color={COLORS.error} />}
            />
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
  scrollContent: {
    paddingBottom: 116,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 64,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 28,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  langPill: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langPillText: {
    color: COLORS.white,
    fontSize: 12,
    ...FONTS.bold,
  },
  sheet: {
    marginTop: -26,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: SIZES.spacing20,
  },
  profileTop: {
    alignItems: 'center',
    marginTop: -44,
    marginBottom: SIZES.spacing20,
  },
  avatarOverlap: {
    marginBottom: 10,
  },
  userName: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  userEmail: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rolePill: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  roleText: {
    fontSize: SIZES.sm,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  savedCard: {
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.xl,
    padding: SIZES.spacing16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SIZES.spacing16,
  },
  groupTitle: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
    marginBottom: SIZES.spacing12,
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowDivider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SIZES.spacing12,
  },
  savedInfo: {
    flex: 1,
  },
  savedLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  savedValue: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    paddingHorizontal: SIZES.spacing12,
    ...SHADOWS.small,
  },
  menuRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  iconChip: {
    width: 40,
    height: 40,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextCol: {
    flex: 1,
  },
  menuLabel: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  menuValue: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  logoutWrap: {
    marginTop: SIZES.spacing20,
  },
});

export default ProfileScreen;
