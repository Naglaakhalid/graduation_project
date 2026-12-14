import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, NotoSansArabic_400Regular, NotoSansArabic_700Bold } from '@expo-google-fonts/noto-sans-arabic';
import { Cairo_400Regular, Cairo_700Bold } from '@expo-google-fonts/cairo';
import { colors } from '../constants/defaa-theme';

// نخلي الـ splash بتاع النظام ظاهر لحد ما الخطوط تحمل (عشان مايظهرش خط غلط لحظة)
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    NotoSansArabic_400Regular,
    NotoSansArabic_700Bold,
    Cairo_400Regular,
    Cairo_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <>
      {/* الخلفية فاتحة في كل الشاشات، فالـ status bar لازم يكون غامق حتى لو الموبايل Dark mode */}
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_left', // RTL: الشاشة الجديدة بتيجي من الشمال
          contentStyle: { backgroundColor: colors.bgMid },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="splash" options={{ animation: 'fade' }} />
        <Stack.Screen name="onboarding-1" options={{ animation: 'fade' }} />
        <Stack.Screen name="onboarding-2" />
        <Stack.Screen name="onboarding-3" />
        <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="verify-email" />
        <Stack.Screen name="new-password" />
      </Stack>
    </>
  );
}
