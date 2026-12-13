import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { initLanguage } from './utils/i18n';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from './store/authStore';
import { COLORS, RADII } from './constants/theme';

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftWidth: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.94)',
        borderRadius: RADII.card,
        height: 'auto',
        paddingVertical: 12,
        paddingHorizontal: 24,
        alignSelf: 'center',
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.white,
        textAlign: 'center',
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.82)',
        textAlign: 'center',
        marginTop: 4,
      }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftWidth: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.94)',
        borderRadius: RADII.card,
        height: 'auto',
        paddingVertical: 12,
        paddingHorizontal: 24,
        alignSelf: 'center',
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.accent,
        textAlign: 'center',
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.82)',
        textAlign: 'center',
        marginTop: 4,
      }}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftWidth: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.94)',
        borderRadius: RADII.card,
        height: 'auto',
        paddingVertical: 12,
        paddingHorizontal: 24,
        alignSelf: 'center',
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.white,
        textAlign: 'center',
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.82)',
        textAlign: 'center',
        marginTop: 4,
      }}
    />
  ),
};

export default function App() {
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        await initLanguage();
      } catch (error) {
        console.error('Language initialization failed:', error);
      } finally {
        setIsLanguageLoaded(true);
      }
    };
    loadLanguage();
  }, []);

  if (!isLanguageLoaded) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.primaryNavy,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color={COLORS.white} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
      <Toast config={toastConfig} position={'center' as any} />
    </SafeAreaProvider>
  );
}
