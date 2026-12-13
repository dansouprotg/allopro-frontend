import React, { useState } from 'react';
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
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { useFadeUp } from '../../hooks/useMotion';
import {
  AppArrowRightIcon,
  AppGlobeIcon,
  AppQrIcon,
  AppShieldIcon,
  AppStarIcon,
} from '../../components/AppIcons';
import { GradientBox } from '../../components/ui/GradientBox';
import { Sheet } from '../../components/ui/Sheet';
import { Button } from '../../components/ui/Button';
import { WelcomeHeroIllustration } from '../../components/illustrations/MascotIllustrations';

const WelcomeScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());
  const heroMotion = useFadeUp(40, 14);
  const listMotion = useFadeUp(120, 14);

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const features = [
    {
      icon: <AppShieldIcon size={20} color={COLORS.primary} />,
      iconBg: COLORS.primarySoft,
      titleKey: 'welcome.featureVerifiedTitle',
      descKey: 'welcome.featureVerifiedDesc',
    },
    {
      icon: <AppStarIcon size={19} color={COLORS.accent} />,
      iconBg: COLORS.accentSoft,
      titleKey: 'welcome.featureRatedTitle',
      descKey: 'welcome.featureRatedDesc',
    },
    {
      icon: <AppQrIcon size={19} color={COLORS.primaryDeep} />,
      iconBg: COLORS.primaryUltraLight,
      titleKey: 'welcome.featureQuickTitle',
      descKey: 'welcome.featureQuickDesc',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 16) + 8 },
        ]}
      >
        <GradientBox
          colors={GRADIENTS.header}
          decorCircles
          style={[styles.heroHeader, { paddingTop: Math.max(insets.top, 24) + 12 }]}
        >
          {/* Safe Brand + Language Bar (guaranteed inside safe area) */}
          <View style={styles.topRow}>
            <View style={styles.brandRow}>
              <View style={styles.logoBadge}>
                <Image
                  source={require('../../assets/allo-logo.png')}
                  style={styles.logoSmall}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandText}>{i18n.t('appName')}</Text>
            </View>

            <TouchableOpacity
              style={styles.langToggle}
              onPress={toggleLanguage}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Switch language"
            >
              <AppGlobeIcon size={15} color={COLORS.white} />
              <Text style={styles.langToggleText}>{currentLang === 'fr' ? 'EN' : 'FR'}</Text>
            </TouchableOpacity>
          </View>

          {/* Transparent-background SVG hero mascot overlapping white sheet below */}
          <Animated.View style={[styles.heroCharacterWrap, heroMotion]}>
            <WelcomeHeroIllustration width={210} height={184} />
          </Animated.View>
        </GradientBox>

        <Sheet style={styles.sheet}>
          <Text style={styles.appName}>{i18n.t('appName')}</Text>
          <Text style={styles.tagline}>{i18n.t('tagline')}</Text>

          <Animated.View style={[styles.featuresSection, listMotion]}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <View style={[styles.featureIconContainer, { backgroundColor: feature.iconBg }]}>
                  {feature.icon}
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>{i18n.t(feature.titleKey)}</Text>
                  <Text style={styles.featureDesc} numberOfLines={2}>
                    {i18n.t(feature.descKey)}
                  </Text>
                </View>
              </View>
            ))}
          </Animated.View>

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
  scrollContent: {
    flexGrow: 1,
  },
  heroHeader: {
    width: '100%',
    paddingHorizontal: SPACING.screenPadding,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoSmall: {
    width: 28,
    height: 28,
  },
  brandText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
  },
  langToggle: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langToggleText: {
    color: COLORS.white,
    fontSize: 13,
    ...FONTS.bold,
  },
  heroCharacterWrap: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: SPACING.sm,
    marginBottom: -14,
  },
  sheet: {
    paddingTop: SPACING.xl,
  },
  appName: {
    ...TYPOGRAPHY.display,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  tagline: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
  featuresSection: {
    marginTop: SPACING.lg,
    gap: 10,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.card,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  featureIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 14.5,
    color: COLORS.textPrimary,
  },
  featureDesc: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  buttonsSection: {
    marginTop: SPACING.xl,
    gap: 10,
  },
});

export default WelcomeScreen;
