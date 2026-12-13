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
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
  getTabBarBottomPadding,
} from '../../constants/theme';
import {
  AppBellIcon,
  AppBriefcaseIcon,
  AppGlobeIcon,
  AppHelpIcon,
  AppInfoIcon,
  AppLogOutIcon,
  AppMapPinIcon,
  AppPhoneIcon,
  AppShieldIcon,
  AppUserIcon,
} from '../../components/AppIcons';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { Avatar } from '../../components/ui/Avatar';
import { ListRow } from '../../components/ui/ListRow';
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
  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Allo Rapido User';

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
      value: fullName,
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
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: getTabBarBottomPadding(insets.bottom) }}
      >
        <ScreenHeader
          title={i18n.t('profile.title')}
          bottomExtra={8}
          rightSlot={
            <TouchableOpacity
              style={styles.langPill}
              onPress={toggleLanguage}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Switch language"
            >
              <AppGlobeIcon size={15} color={COLORS.white} />
              <Text style={styles.langPillText}>{currentLang.toUpperCase()}</Text>
            </TouchableOpacity>
          }
        >
          {/* Qwash-style Hero Profile Summary inside Blue-to-Navy Header */}
          <View style={styles.heroIdentity}>
            <Avatar index={0} size={86} ring badgeText={completionPct} />
            <Text style={styles.userName}>{fullName}</Text>
            {user?.email ? <Text style={styles.userEmail}>{user.email}</Text> : null}
            <View style={styles.rolePill}>
              {user?.role === 'VENDOR' ? (
                <AppShieldIcon size={14} color={COLORS.white} />
              ) : (
                <AppUserIcon size={14} color={COLORS.white} />
              )}
              <Text style={styles.roleText}>
                {user?.role === 'VENDOR' ? i18n.t('auth.vendor') : i18n.t('auth.client')}
              </Text>
            </View>
          </View>
        </ScreenHeader>

        <Sheet>
          {/* Account Details Card */}
          <View style={styles.groupCard}>
            <Text style={styles.groupHeading}>Account Details</Text>
            <ListRow
              icon={<AppMapPinIcon size={19} color={COLORS.primary} />}
              iconBg={COLORS.primarySoft}
              title="Service Area"
              subtitle="Allo Rapido Verified Coverage"
              showChevron={false}
              showDivider
            />
            <ListRow
              icon={<AppPhoneIcon size={18} color={COLORS.accent} />}
              iconBg={COLORS.accentSoft}
              title={i18n.t('auth.phone')}
              subtitle={user?.phone || user?.email || 'Verified Member'}
              showChevron={false}
            />
          </View>

          {/* Preferences & Support Card */}
          <View style={styles.groupCard}>
            <Text style={styles.groupHeading}>Preferences</Text>
            {menuItems.map((item, idx) => (
              <ListRow
                key={item.label}
                icon={item.icon}
                iconBg={item.tint}
                title={item.label}
                subtitle={item.value}
                onPress={item.onPress}
                showDivider={idx < menuItems.length - 1}
              />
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
        </Sheet>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  langPill: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langPillText: {
    color: COLORS.white,
    fontSize: 12.5,
    ...FONTS.bold,
  },
  heroIdentity: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  userName: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
    color: COLORS.white,
    marginTop: SPACING.md,
  },
  userEmail: {
    ...TYPOGRAPHY.caption,
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.84)',
    marginTop: 2,
  },
  rolePill: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  roleText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.white,
    ...FONTS.bold,
  },
  groupCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.lg,
    ...SHADOWS.soft,
  },
  groupHeading: {
    ...TYPOGRAPHY.caption,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    color: COLORS.textSecondary,
    ...FONTS.bold,
    marginBottom: SPACING.xs,
  },
  logoutWrap: {
    marginTop: SPACING.xs,
  },
});

export default ProfileScreen;
