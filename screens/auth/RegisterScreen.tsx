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
import { Briefcase, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react-native';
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

const RegisterScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'CLIENT',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());
  const { register } = useAuth();

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  const handleRegister = async () => {
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName || !lastName || !email || !password) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.fillAllFields'),
      });
      return;
    }

    if (password !== confirmPassword) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.passwordMismatch'),
      });
      return;
    }

    if (password.length < 6) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.passwordTooShort'),
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role,
      });

      if (result.success) {
        Toast.show({
          type: 'success',
          text1: i18n.t('common.success'),
          text2: i18n.t('auth.createAccount'),
        });
        navigation.replace('Login');
      } else {
        Toast.show({
          type: 'error',
          text1: i18n.t('common.error'),
          text2: result.error || i18n.t('errors.registerFailed'),
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: i18n.t('common.error'),
        text2: i18n.t('errors.registerFailed'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
            title={i18n.t('auth.createAccount')}
            subtitle={i18n.t('auth.joinCommunity')}
          />

          <Sheet>
            <View style={styles.formCard}>
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>{i18n.t('auth.firstName')}</Text>
                  <View style={styles.inputWrapper}>
                    <User size={18} color={COLORS.primary} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder={i18n.t('auth.firstNamePlaceholder')}
                      placeholderTextColor={COLORS.textMuted}
                      value={formData.firstName}
                      onChangeText={(v) => updateFormData('firstName', v)}
                    />
                  </View>
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>{i18n.t('auth.lastName')}</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder={i18n.t('auth.lastNamePlaceholder')}
                      placeholderTextColor={COLORS.textMuted}
                      value={formData.lastName}
                      onChangeText={(v) => updateFormData('lastName', v)}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.fullInput}>
                <Text style={styles.label}>{i18n.t('auth.email')} *</Text>
                <View style={styles.inputWrapper}>
                  <Mail size={18} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.emailPlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={formData.email}
                    onChangeText={(v) => updateFormData('email', v)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.fullInput}>
                <Text style={styles.label}>{i18n.t('auth.phone')}</Text>
                <View style={styles.inputWrapper}>
                  <Phone size={18} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.phonePlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={formData.phone}
                    onChangeText={(v) => updateFormData('phone', v)}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              <View style={styles.fullInput}>
                <Text style={styles.label}>{i18n.t('auth.password')} *</Text>
                <View style={styles.inputWrapper}>
                  <Lock size={18} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.passwordPlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={formData.password}
                    onChangeText={(v) => updateFormData('password', v)}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                  >
                    {showPassword ? (
                      <EyeOff size={18} color={COLORS.textMuted} />
                    ) : (
                      <Eye size={18} color={COLORS.textMuted} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.fullInput}>
                <Text style={styles.label}>{i18n.t('auth.confirmPassword')} *</Text>
                <View style={styles.inputWrapper}>
                  <Lock size={18} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.confirmPasswordPlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={formData.confirmPassword}
                    onChangeText={(v) => updateFormData('confirmPassword', v)}
                    secureTextEntry={!showPassword}
                  />
                </View>
              </View>

              <View style={styles.fullInput}>
                <Text style={styles.label}>{i18n.t('auth.accountType')}</Text>
                <View style={styles.roleButtons}>
                  <TouchableOpacity
                    style={[
                      styles.roleButton,
                      formData.role === 'CLIENT' && styles.activeRoleButton,
                    ]}
                    onPress={() => updateFormData('role', 'CLIENT')}
                    activeOpacity={0.8}
                  >
                    <User
                      size={18}
                      color={formData.role === 'CLIENT' ? COLORS.white : COLORS.textSecondary}
                    />
                    <Text
                      style={[
                        styles.roleButtonText,
                        formData.role === 'CLIENT' && styles.activeRoleButtonText,
                      ]}
                    >
                      {i18n.t('auth.client')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.roleButton,
                      formData.role === 'VENDOR' && styles.activeRoleButton,
                    ]}
                    onPress={() => updateFormData('role', 'VENDOR')}
                    activeOpacity={0.8}
                  >
                    <Briefcase
                      size={18}
                      color={formData.role === 'VENDOR' ? COLORS.white : COLORS.textSecondary}
                    />
                    <Text
                      style={[
                        styles.roleButtonText,
                        formData.role === 'VENDOR' && styles.activeRoleButtonText,
                      ]}
                    >
                      {i18n.t('auth.vendor')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Button
                title={isLoading ? i18n.t('auth.creatingAccount') : i18n.t('auth.signUp')}
                onPress={handleRegister}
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
              title={i18n.t('auth.hasAccount')}
              onPress={() => navigation.replace('Login')}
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
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: SPACING.md,
  },
  halfInput: {
    flex: 1,
  },
  fullInput: {
    marginBottom: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.caption,
    fontSize: 13,
    color: COLORS.textInk,
    ...FONTS.bold,
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    minHeight: 50,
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
    paddingVertical: 11,
  },
  eyeIcon: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  roleButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADII.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.backgroundSecondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 10,
  },
  activeRoleButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  roleButtonText: {
    fontSize: 13,
    color: COLORS.textInk,
    ...FONTS.bold,
  },
  activeRoleButtonText: {
    color: COLORS.white,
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

export default RegisterScreen;
