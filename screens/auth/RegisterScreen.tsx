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
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Languages, Briefcase, User, Mail, Lock, Phone, Eye, EyeOff } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import i18n, { setLanguage, getCurrentLanguage } from '../../utils/i18n';
import { useAuth } from '../../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const RegisterScreen = ({ navigation }: any) => {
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
          text2: i18n.t('auth.createAccount') + ' ✓',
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
    setFormData(prev => ({ ...prev, [field]: value }));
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

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/allo-logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.title}>{i18n.t('auth.createAccount')}</Text>
            <Text style={styles.subtitle}>{i18n.t('auth.joinCommunity')}</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Name Row */}
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>{i18n.t('auth.firstName')}</Text>
                <View style={styles.inputWrapper}>
                  <User size={18} color={COLORS.textMuted} style={styles.inputIcon} />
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
                    style={[styles.input, { paddingLeft: SIZES.spacing12 }]}
                    placeholder={i18n.t('auth.lastNamePlaceholder')}
                    placeholderTextColor={COLORS.textMuted}
                    value={formData.lastName}
                    onChangeText={(v) => updateFormData('lastName', v)}
                  />
                </View>
              </View>
            </View>

            {/* Email */}
            <View style={styles.fullInput}>
              <Text style={styles.label}>{i18n.t('auth.email')} *</Text>
              <View style={styles.inputWrapper}>
                <Mail size={18} color={COLORS.textMuted} style={styles.inputIcon} />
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

            {/* Phone */}
            <View style={styles.fullInput}>
              <Text style={styles.label}>{i18n.t('auth.phone')}</Text>
              <View style={styles.inputWrapper}>
                <Phone size={18} color={COLORS.textMuted} style={styles.inputIcon} />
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

            {/* Password */}
            <View style={styles.fullInput}>
              <Text style={styles.label}>{i18n.t('auth.password')} *</Text>
              <View style={styles.inputWrapper}>
                <Lock size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={i18n.t('auth.passwordPlaceholder')}
                  placeholderTextColor={COLORS.textMuted}
                  value={formData.password}
                  onChangeText={(v) => updateFormData('password', v)}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                  {showPassword ? <EyeOff size={18} color={COLORS.textMuted} /> : <Eye size={18} color={COLORS.textMuted} />}
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirm Password */}
            <View style={styles.fullInput}>
              <Text style={styles.label}>{i18n.t('auth.confirmPassword')} *</Text>
              <View style={styles.inputWrapper}>
                <Lock size={18} color={COLORS.textMuted} style={styles.inputIcon} />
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

            {/* Account Type */}
            <View style={styles.fullInput}>
              <Text style={styles.label}>{i18n.t('auth.accountType')}</Text>
              <View style={styles.roleButtons}>
                <TouchableOpacity
                  style={[
                    styles.roleButton,
                    formData.role === 'CLIENT' && styles.activeRoleButton,
                  ]}
                  onPress={() => updateFormData('role', 'CLIENT')}
                  activeOpacity={0.7}
                >
                  <User
                    size={20}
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
                  activeOpacity={0.7}
                >
                  <Briefcase
                    size={20}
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

            {/* Submit */}
            <TouchableOpacity
              style={[styles.registerBtn, isLoading && styles.disabledButton]}
              onPress={handleRegister}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color={COLORS.white} size="small" />
              ) : (
                <Text style={styles.registerBtnText}>{i18n.t('auth.signUp')}</Text>
              )}
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{i18n.t('auth.or')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => navigation.replace('Login')}
              activeOpacity={0.7}
            >
              <Text style={styles.loginButtonText}>
                {i18n.t('auth.hasAccount')}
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
  header: {
    alignItems: 'center',
    marginTop: SIZES.spacing20,
    marginBottom: SIZES.spacing24,
  },
  logoContainer: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing12,
  },
  logoImage: {
    width: 70,
    height: 70,
  },
  title: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing4,
  },
  subtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  form: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.spacing16,
  },
  halfInput: {
    width: '48%',
  },
  fullInput: {
    marginBottom: SIZES.spacing16,
  },
  label: {
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    ...FONTS.medium,
    marginBottom: SIZES.spacing6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: SIZES.spacing10,
  },
  inputIcon: {
    marginRight: SIZES.spacing6,
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    paddingVertical: SIZES.spacing12,
    fontSize: SIZES.md,
  },
  eyeIcon: {
    padding: SIZES.spacing4,
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  roleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.backgroundGray,
    paddingVertical: SIZES.spacing12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 8,
  },
  activeRoleButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  roleButtonText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.md,
    ...FONTS.medium,
  },
  activeRoleButtonText: {
    color: COLORS.white,
  },
  registerBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    marginTop: SIZES.spacing8,
    ...SHADOWS.medium,
  },
  disabledButton: {
    backgroundColor: COLORS.textMuted,
  },
  registerBtnText: {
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
  loginButton: {
    alignItems: 'center',
    paddingVertical: SIZES.spacing12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  loginButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
});

export default RegisterScreen;
