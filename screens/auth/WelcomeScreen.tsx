import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Languages, ArrowRight, Shield, Star, Zap } from 'lucide-react-native';
import i18n, { setLanguage, getCurrentLanguage } from '../../utils/i18n';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }: any) => {
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  // Animations
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(20)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const feature1Opacity = useRef(new Animated.Value(0)).current;
  const feature1TranslateX = useRef(new Animated.Value(-30)).current;
  const feature2Opacity = useRef(new Animated.Value(0)).current;
  const feature2TranslateX = useRef(new Animated.Value(-30)).current;
  const feature3Opacity = useRef(new Animated.Value(0)).current;
  const feature3TranslateX = useRef(new Animated.Value(-30)).current;
  const buttonsOpacity = useRef(new Animated.Value(0)).current;
  const buttonsTranslateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Staggered entrance animation
    Animated.sequence([
      // Logo bounces in
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 4,
          tension: 50,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      // Title slides up
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslateY, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]),
      // Tagline fades in
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      // Features slide in one by one
      Animated.stagger(120, [
        Animated.parallel([
          Animated.timing(feature1Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(feature1TranslateX, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(feature2Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(feature2TranslateX, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(feature3Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(feature3TranslateX, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
      ]),
      // Buttons slide up
      Animated.parallel([
        Animated.timing(buttonsOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(buttonsTranslateY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const features = [
    {
      icon: <Shield size={22} color={COLORS.primary} />,
      titleKey: 'welcome.featureVerifiedTitle',
      descKey: 'welcome.featureVerifiedDesc',
      opacity: feature1Opacity,
      translateX: feature1TranslateX,
    },
    {
      icon: <Star size={22} color={COLORS.accent} />,
      titleKey: 'welcome.featureRatedTitle',
      descKey: 'welcome.featureRatedDesc',
      opacity: feature2Opacity,
      translateX: feature2TranslateX,
    },
    {
      icon: <Zap size={22} color={COLORS.success} />,
      titleKey: 'welcome.featureQuickTitle',
      descKey: 'welcome.featureQuickDesc',
      opacity: feature3Opacity,
      translateX: feature3TranslateX,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Language Toggle */}
      <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
        <Languages size={18} color={COLORS.primary} />
        <Text style={styles.langToggleText}>
          {currentLang === 'fr' ? 'EN' : 'FR'}
        </Text>
      </TouchableOpacity>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        {/* Decorative background circles */}
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />

        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Image
            source={require('../../assets/allo-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </Animated.View>

        {/* App Name */}
        <Animated.Text
          style={[
            styles.appName,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titleTranslateY }],
            },
          ]}
        >
          Allo Pro
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
          {i18n.t('tagline')}
        </Animated.Text>
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        {features.map((feature, index) => (
          <Animated.View
            key={index}
            style={[
              styles.featureRow,
              {
                opacity: feature.opacity,
                transform: [{ translateX: feature.translateX }],
              },
            ]}
          >
            <View style={styles.featureIconContainer}>
              {feature.icon}
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>{i18n.t(feature.titleKey)}</Text>
              <Text style={styles.featureDesc}>{i18n.t(feature.descKey)}</Text>
            </View>
          </Animated.View>
        ))}
      </View>

      {/* Action Buttons */}
      <Animated.View
        style={[
          styles.buttonsSection,
          {
            opacity: buttonsOpacity,
            transform: [{ translateY: buttonsTranslateY }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Register')}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>{i18n.t('welcome.getStarted')}</Text>
          <ArrowRight size={20} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.7}
        >
          <Text style={styles.secondaryButtonText}>{i18n.t('welcome.alreadyHaveAccount')}</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SIZES.spacing24,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SIZES.spacing12,
    paddingVertical: SIZES.spacing6,
    borderRadius: SIZES.radiusFull,
    marginTop: SIZES.spacing12,
    gap: 4,
  },
  langToggleText: {
    color: COLORS.primary,
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  heroSection: {
    alignItems: 'center',
    marginTop: SIZES.spacing32,
    position: 'relative',
  },
  bgCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryUltraLight,
    top: -20,
    opacity: 0.6,
  },
  bgCircle2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.primarySoft,
    top: 10,
    opacity: 0.4,
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  logoImage: {
    width: 120,
    height: 120,
  },
  appName: {
    fontSize: 36,
    color: COLORS.primary,
    ...FONTS.extraBold,
    letterSpacing: -0.5,
    marginTop: SIZES.spacing8,
  },
  tagline: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing8,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: SIZES.spacing16,
  },
  featuresSection: {
    marginTop: SIZES.spacing40,
    gap: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
    ...SHADOWS.small,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  buttonsSection: {
    marginTop: 'auto',
    paddingBottom: SIZES.spacing32,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...SHADOWS.medium,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    ...FONTS.semiBold,
  },
  secondaryButton: {
    paddingVertical: SIZES.spacing12,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
});

export default WelcomeScreen;
