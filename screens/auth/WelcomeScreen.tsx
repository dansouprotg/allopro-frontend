import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18n, { setLanguage, getCurrentLanguage } from '../../utils/i18n';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import {
  AppArrowRightIcon,
  AppGlobeIcon,
  AppQrIcon,
  AppShieldIcon,
  AppStarIcon,
} from '../../components/AppIcons';

const WelcomeScreen = ({ navigation }: any) => {
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateY, {
        toValue: 0,
        duration: 420,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const features = [
    {
      icon: <AppShieldIcon size={22} color={COLORS.primary} />,
      iconBg: COLORS.primarySoft,
      titleKey: 'welcome.featureVerifiedTitle',
      descKey: 'welcome.featureVerifiedDesc',
    },
    {
      icon: <AppStarIcon size={20} color={COLORS.accent} />,
      iconBg: COLORS.accentLight,
      titleKey: 'welcome.featureRatedTitle',
      descKey: 'welcome.featureRatedDesc',
    },
    {
      icon: <AppQrIcon size={20} color={COLORS.primary} />,
      iconBg: COLORS.primarySoft,
      titleKey: 'welcome.featureQuickTitle',
      descKey: 'welcome.featureQuickDesc',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundSecondary} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Row: Brand + Rectangular Language Switch */}
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <Image
              source={require('../../assets/allo-logo.png')}
              style={styles.logoSmall}
              resizeMode="contain"
            />
            <Text style={styles.brandText}>
              Allo <Text style={{ color: COLORS.accent }}>Pro</Text>
            </Text>
          </View>

          <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage} activeOpacity={0.75}>
            <AppGlobeIcon size={16} color={COLORS.primary} />
            <Text style={styles.langToggleText}>
              {currentLang === 'fr' ? 'EN' : 'FR'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Illustrated Hero Card */}
        <Animated.View
          style={[
            styles.heroCard,
            {
              opacity: contentOpacity,
              transform: [{ translateY: contentTranslateY }],
            },
          ]}
        >
          <View style={styles.illustrationFrame}>
            <Image
              source={require('../../assets/illustrations/hero-handyman.png')}
              style={styles.heroIllustration}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.appName}>Allo Pro</Text>
          <Text style={styles.tagline}>{i18n.t('tagline')}</Text>
        </Animated.View>

        {/* Features */}
        <View style={styles.featuresSection}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={[styles.featureIconContainer, { backgroundColor: feature.iconBg }]}>
                {feature.icon}
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>{i18n.t(feature.titleKey)}</Text>
                <Text style={styles.featureDesc}>{i18n.t(feature.descKey)}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>{i18n.t('welcome.getStarted')}</Text>
            <AppArrowRightIcon size={18} color={COLORS.white} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.75}
          >
            <Text style={styles.secondaryButtonText}>{i18n.t('welcome.alreadyHaveAccount')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: SIZES.spacing24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SIZES.spacing12,
    marginBottom: SIZES.spacing16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoSmall: {
    width: 28,
    height: 28,
  },
  brandText: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SIZES.spacing12,
    paddingVertical: SIZES.spacing8,
    borderRadius: SIZES.radiusSm,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  langToggleText: {
    color: COLORS.textPrimary,
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  heroCard: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SIZES.spacing16,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  illustrationFrame: {
    width: '100%',
    height: 190,
    backgroundColor: COLORS.primaryUltraLight,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  heroIllustration: {
    width: '100%',
    height: '100%',
  },
  appName: {
    fontSize: 28,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
    letterSpacing: -0.4,
    marginTop: SIZES.spacing12,
  },
  tagline: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing4,
    textAlign: 'center',
    lineHeight: 20,
  },
  featuresSection: {
    marginTop: SIZES.spacing16,
    gap: 10,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureIconContainer: {
    width: 42,
    height: 42,
    borderRadius: SIZES.radiusSm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  buttonsSection: {
    marginTop: SIZES.spacing20,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    paddingVertical: SIZES.spacing12,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.md,
    ...FONTS.bold,
  },
});

export default WelcomeScreen;
