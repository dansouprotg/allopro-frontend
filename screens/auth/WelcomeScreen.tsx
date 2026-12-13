import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import i18n, { getCurrentLanguage, setLanguage } from '../../utils/i18n';
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../../constants/theme';
import {
  AppArrowRightIcon,
  AppGlobeIcon,
  AppQrIcon,
  AppShieldIcon,
  AppStarIcon,
} from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { Button } from '../../components/ui/Button';

const WelcomeScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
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
      iconBg: COLORS.accentSoft,
      titleKey: 'welcome.featureRatedTitle',
      descKey: 'welcome.featureRatedDesc',
    },
    {
      icon: <AppQrIcon size={20} color={COLORS.primaryDeep} />,
      iconBg: COLORS.primaryUltraLight,
      titleKey: 'welcome.featureQuickTitle',
      descKey: 'welcome.featureQuickDesc',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <GradientBox
          colors={GRADIENTS.header}
          style={[styles.heroHeader, { paddingTop: Math.max(insets.top + 12, 24) }]}
        >
          <View style={styles.topRow}>
            <View style={styles.brandRow}>
              <View style={styles.logoBadge}>
                <Image
                  source={require('../../assets/allo-logo.png')}
                  style={styles.logoSmall}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandText}>Allo Rapido</Text>
            </View>

            <TouchableOpacity
              style={styles.langToggle}
              onPress={toggleLanguage}
              activeOpacity={0.78}
            >
              <AppGlobeIcon size={15} color={COLORS.white} />
              <Text style={styles.langToggleText}>{currentLang === 'fr' ? 'EN' : 'FR'}</Text>
            </TouchableOpacity>
          </View>

          <Animated.View
            style={[
              styles.illustrationCard,
              {
                opacity: contentOpacity,
                transform: [{ translateY: contentTranslateY }],
              },
            ]}
          >
            <Image
              source={require('../../assets/illustrations/hero-handyman.png')}
              style={styles.heroIllustration}
              resizeMode="contain"
            />
          </Animated.View>
        </GradientBox>

        <View style={styles.sheet}>
          <Text style={styles.appName}>{i18n.t('appName')}</Text>
          <Text style={styles.tagline}>{i18n.t('tagline')}</Text>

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

          <View style={styles.buttonsSection}>
            <Button
              title={i18n.t('welcome.getStarted')}
              variant="primary"
              onPress={() => navigation.navigate('Register')}
              icon={<AppArrowRightIcon size={18} color={COLORS.white} />}
            />

            <Button
              title={i18n.t('welcome.alreadyHaveAccount')}
              variant="outline"
              onPress={() => navigation.navigate('Login')}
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
    flexGrow: 1,
    paddingBottom: SIZES.spacing24,
  },
  heroHeader: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 46,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SIZES.spacing16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoSmall: {
    width: 26,
    height: 26,
  },
  brandText: {
    fontSize: SIZES.xl,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  langToggle: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: SIZES.spacing12,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
    gap: 6,
  },
  langToggleText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  illustrationCard: {
    width: '100%',
    height: 220,
    borderRadius: RADII.xl,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIllustration: {
    width: '100%',
    height: '100%',
  },
  sheet: {
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing24,
  },
  appName: {
    fontSize: 30,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 6,
    textAlign: 'center',
    lineHeight: 20,
  },
  featuresSection: {
    marginTop: SIZES.spacing20,
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.xl,
    padding: SIZES.spacing12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADII.sm,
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
    marginTop: SIZES.spacing24,
    gap: 12,
  },
});

export default WelcomeScreen;
