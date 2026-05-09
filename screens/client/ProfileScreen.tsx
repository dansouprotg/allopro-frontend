import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  UserCog, 
  Languages, 
  ShieldCheck, 
  Bell, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Briefcase,
  User,
  Info
} from 'lucide-react-native';
import i18n, { setLanguage, getCurrentLanguage } from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const ProfileScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const handleLogout = () => {
    Alert.alert(
      i18n.t('profile.logout'),
      i18n.t('profile.logoutConfirm'),
      [
        { text: i18n.t('profile.cancel'), style: 'cancel' },
        {
          text: i18n.t('profile.confirm'),
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : 'AP';

  const menuItems = [
    {
      IconComponent: UserCog,
      label: i18n.t('profile.editProfile'),
      onPress: () => {},
      color: COLORS.primary,
    },
    ...(user?.role === 'VENDOR' ? [{
      IconComponent: Briefcase,
      label: 'Edit Business Profile',
      onPress: () => navigation.navigate('EditVendorProfile'),
      color: COLORS.success,
    }] : []),
    {
      IconComponent: Languages,
      label: i18n.t('profile.language'),
      value: currentLang === 'fr' ? i18n.t('profile.french') : i18n.t('profile.english'),
      onPress: toggleLanguage,
      color: COLORS.info,
    },
    {
      IconComponent: Bell,
      label: i18n.t('profile.notifications'),
      onPress: () => {},
      color: COLORS.accent,
    },
    {
      IconComponent: HelpCircle,
      label: i18n.t('profile.helpSupport'),
      onPress: () => {},
      color: COLORS.success,
    },
    {
      IconComponent: Info,
      label: i18n.t('profile.about'),
      value: i18n.t('profile.version') + ' 1.0.0',
      onPress: () => {},
      color: COLORS.textSecondary,
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{i18n.t('profile.title')}</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.userName}>
            {user ? `${user.firstName} ${user.lastName}` : 'Allo Pro User'}
          </Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
          <View style={styles.roleBadge}>
            {user?.role === 'VENDOR' ? (
              <Briefcase size={14} color={COLORS.primary} />
            ) : (
              <User size={14} color={COLORS.primary} />
            )}
            <Text style={styles.roleText}>
              {user?.role === 'VENDOR' ? i18n.t('auth.vendor') : i18n.t('auth.client')}
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIconBox, { backgroundColor: `${item.color}15` }]}>
                <item.IconComponent size={22} color={item.color} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.value && <Text style={styles.menuValue}>{item.value}</Text>}
              </View>
              <ChevronRight size={22} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
          <LogOut size={22} color={COLORS.error} />
          <Text style={styles.logoutText}>{i18n.t('profile.logout')}</Text>
        </TouchableOpacity>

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
    paddingTop: SIZES.spacing16,
    paddingBottom: SIZES.spacing8,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: SIZES.spacing24,
    paddingHorizontal: SIZES.spacing20,
    backgroundColor: COLORS.background,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    ...SHADOWS.small,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing12,
    ...SHADOWS.medium,
  },
  avatarText: {
    fontSize: SIZES.xxxl,
    color: COLORS.white,
    ...FONTS.bold,
  },
  userName: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing4,
  },
  userEmail: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SIZES.spacing10,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingVertical: SIZES.spacing4,
    paddingHorizontal: SIZES.spacing12,
    borderRadius: SIZES.radiusFull,
    gap: 4,
  },
  roleText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.medium,
  },
  menuSection: {
    marginTop: SIZES.spacing20,
    marginHorizontal: SIZES.spacing20,
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.spacing16,
    paddingHorizontal: SIZES.spacing16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: SIZES.radiusSm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  menuValue: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SIZES.spacing20,
    marginHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    backgroundColor: COLORS.errorLight,
    borderRadius: SIZES.radiusMd,
    gap: 8,
  },
  logoutText: {
    fontSize: SIZES.base,
    color: COLORS.error,
    ...FONTS.semiBold,
  },
});

export default ProfileScreen;
