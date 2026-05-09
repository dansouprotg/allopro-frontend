import React, { useEffect, useState } from 'react';
import { StatusBar, View, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import i18n, { initLanguage } from './utils/i18n';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        await initLanguage();
        setIsLanguageLoaded(true);
      } catch (error) {
        console.error('Language initialization failed:', error);
        setIsLanguageLoaded(true); // Continue even if language fails
      }
    };
    loadLanguage();
  }, []);

  if (!isLanguageLoaded) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' }}>
          <StatusBar barStyle="light-content" backgroundColor="#121212" />
          <Text style={{ color: '#FFFFFF', fontSize: 18 }}>Chargement...</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}