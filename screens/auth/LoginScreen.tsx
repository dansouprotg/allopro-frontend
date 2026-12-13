import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Languages, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import i18n, { setLanguage, getCurrentLanguage } from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());
  const { login } = useAuth();

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.fillAllFields'),
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await login(email, password);

      if (!result.success) {
        Toast.show({
          type: 'error',
          text1: i18n.t('common.error'),
          text2: i18n.t('errors.loginFailed'),
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.loginFailed'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Language Toggle */}
          <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
            <Languages size={18} color={COLORS.primary} />
            <Text style={styles.langToggleText}>
              {currentLang === 'fr' ? 'EN' : 'FR'}
            </Text>
          </TouchableOpacity>

          {/* Logo & Branding */}
          <View style={styles.brandSection}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/allo-logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.appName}>{i18n.t('appName')}</Text>
            <Text style={styles.tagline}>{i18n.t('tagline')}</Text>
          </View>

          {/* Welcome Text */}
          <View style={styles.welcomeSection}>
            <Text style={styles.title}>{i18n.t('auth.welcomeBack')}</Text>
            <Text style={styles.subtitle}>{i18n.t('auth.signInSubtitle')}</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{i18n.t('auth.email')}</Text>
              <View style={styles.inputWrapper}>
                <Mail size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={i18n.t('auth.emailPlaceholder')}
                  placeholderTextColor={COLORS.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>{i18n.t('auth.password')}</Text>
              <View style={styles.inputWrapper}>
                <Lock size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={i18n.t('auth.passwordPlaceholder')}
                  placeholderTextColor={COLORS.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                  {showPassword ? (
                    <EyeOff size={20} color={COLORS.textMuted} />
                  ) : (
                    <Eye size={20} color={COLORS.textMuted} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>{i18n.t('auth.forgotPassword')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.disabledButton]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color={COLORS.white} size="small" />
              ) : (
                <Text style={styles.loginButtonText}>{i18n.t('auth.signIn')}</Text>
              )}
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{i18n.t('auth.or')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={() => navigation.replace('Register')}
              activeOpacity={0.7}
            >
              <Text style={styles.registerButtonText}>
                {i18n.t('auth.noAccount')}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SIZES.spacing24,
    paddingBottom: SIZES.spacing32,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: COLORS.background,
    paddingHorizontal: SIZES.spacing12,
    paddingVertical: SIZES.spacing6,
    borderRadius: SIZES.radiusSm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SIZES.spacing12,
    gap: 4,
  },
  langToggleText: {
    color: COLORS.primary,
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  brandSection: {
    alignItems: 'center',
    marginTop: SIZES.spacing32,
    marginBottom: SIZES.spacing24,
  },
  logoContainer: {
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing12,
  },
  logoImage: {
    width: 90,
    height: 90,
  },
  appName: {
    fontSize: SIZES.title,
    color: COLORS.primary,
    ...FONTS.extraBold,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SIZES.spacing4,
    textAlign: 'center',
  },
  welcomeSection: {
    marginBottom: SIZES.spacing24,
  },
  title: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing4,
  },
  subtitle: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: SIZES.spacing16,
  },
  label: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.medium,
    marginBottom: SIZES.spacing8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: SIZES.spacing12,
  },
  inputIcon: {
    marginRight: SIZES.spacing8,
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    paddingVertical: SIZES.spacing16,
    fontSize: SIZES.base,
  },
  eyeIcon: {
    padding: SIZES.spacing4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: SIZES.spacing24,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: SIZES.md,
    ...FONTS.medium,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    marginBottom: SIZES.spacing20,
    ...SHADOWS.medium,
  },
  disabledButton: {
    backgroundColor: COLORS.textMuted,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SIZES.spacing16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    color: COLORS.textMuted,
    paddingHorizontal: SIZES.spacing16,
    fontSize: SIZES.md,
  },
  registerButton: {
    alignItems: 'center',
    paddingVertical: SIZES.spacing12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  registerButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
});

export default LoginScreen;