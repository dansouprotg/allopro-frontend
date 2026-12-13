import React, { useEffect, useState } from 'react';
import { StatusBar, View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { initLanguage } from './utils/i18n';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from './store/authStore';
import { COLORS } from './constants/theme';

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ 
        borderLeftWidth: 0, 
        backgroundColor: 'rgba(23, 23, 23, 0.95)', 
        borderRadius: 24, 
        height: 'auto', 
        paddingVertical: 12, 
        paddingHorizontal: 24,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        textAlign: 'center'
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginTop: 4
      }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ 
        borderLeftWidth: 0, 
        backgroundColor: 'rgba(23, 23, 23, 0.95)', 
        borderRadius: 24, 
        height: 'auto', 
        paddingVertical: 12, 
        paddingHorizontal: 24,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#ff6b6b',
        textAlign: 'center'
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginTop: 4
      }}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={{ 
        borderLeftWidth: 0, 
        backgroundColor: 'rgba(23, 23, 23, 0.95)', 
        borderRadius: 24, 
        height: 'auto', 
        paddingVertical: 12, 
        paddingHorizontal: 24,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5
      }}
      contentContainerStyle={{ paddingHorizontal: 0, alignItems: 'center', justifyContent: 'center' }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        textAlign: 'center'
      }}
      text2Style={{
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginTop: 4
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
        <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
          <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
      <Toast config={toastConfig} position={'center' as any} />
    </SafeAreaProvider>
  );
}