import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import i18n, { getCurrentLanguage, setLanguage } from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { Button } from '../../components/ui/Button';
import { AppGlobeIcon } from '../../components/AppIcons';

const LoginScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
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
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 12 },
          ]}
        >
          <ScreenHeader
            onBack={() => navigation.goBack()}
            leftSlot={
              <View style={styles.brandRow}>
                <View style={styles.logoBadge}>
                  <Image
                    source={require('../../assets/allo-logo.png')}
                    style={styles.logoSmall}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.brandName}>{i18n.t('appName')}</Text>
              </View>
            }
            rightSlot={
              <TouchableOpacity
                style={styles.langToggle}
                onPress={toggleLanguage}
                activeOpacity={0.8}
              >
                <AppGlobeIcon size={15} color={COLORS.white} />
                <Text style={styles.langToggleText}>
                  {currentLang === 'fr' ? 'EN' : 'FR'}
                </Text>
              </TouchableOpacity>
            }
            title={i18n.t('auth.welcomeBack')}
            subtitle={i18n.t('auth.signInSubtitle')}
          />

          <Sheet>
            <View style={styles.formCard}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>{i18n.t('auth.email')}</Text>
                <View style={styles.inputWrapper}>
                  <Mail size={19} color={COLORS.primary} style={styles.inputIcon} />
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
                  <Lock size={19} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.passwordPlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                    accessibilityLabel="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={19} color={COLORS.textMuted} />
                    ) : (
                      <Eye size={19} color={COLORS.textMuted} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>
                  {i18n.t('auth.forgotPassword')}
                </Text>
              </TouchableOpacity>

              <Button
                title={isLoading ? i18n.t('auth.signingIn') : i18n.t('auth.signIn')}
                onPress={handleLogin}
                loading={isLoading}
                variant="primary"
              />
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{i18n.t('auth.or')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title={i18n.t('auth.noAccount')}
              onPress={() => navigation.replace('Register')}
              variant="outline"
            />
          </Sheet>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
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
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoSmall: {
    width: 24,
    height: 24,
  },
  brandName: {
    ...TYPOGRAPHY.title,
    color: COLORS.white,
  },
  langToggle: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
    gap: 6,
  },
  langToggleText: {
    color: COLORS.white,
    fontSize: 12.5,
    ...FONTS.bold,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  inputContainer: {
    marginBottom: SPACING.lg,
  },
  label: {
    ...TYPOGRAPHY.caption,
    fontSize: 13,
    color: COLORS.textInk,
    ...FONTS.bold,
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: 12,
  },
  eyeIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    minHeight: 36,
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  forgotPasswordText: {
    fontSize: 13.5,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.borderLight,
  },
  dividerText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.md,
    ...FONTS.bold,
  },
});

export default LoginScreen;
