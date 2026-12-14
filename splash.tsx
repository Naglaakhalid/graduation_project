import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { svg_loading, svg_logo_splash } from '../components/defaa/figma-assets';
import { colors, fonts } from '../constants/defaa-theme';

// شاشة الفيجما "splash screen"
export default function SplashScreen() {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    const t = setTimeout(() => router.replace('/onboarding-1'), 2500);
    return () => {
      loop.stop();
      clearTimeout(t);
    };
  }, [spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen>
        <View style={styles.column}>
          <View style={styles.full}>
            <SvgXml xml={svg_logo_splash} width={171} height={186} />
            <View style={styles.texts}>
              <Text style={styles.title}>دفء</Text>
              <View style={styles.taglineBox}>
                <Text style={styles.tagline}>متابعة صحة طفلك بطمأنينة أكبر</Text>
              </View>
            </View>
          </View>
          <Animated.View style={{ width: 24, height: 24, transform: [{ rotate }] }}>
            <SvgXml xml={svg_loading} width={24} height={24} />
          </Animated.View>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  column: { position: 'absolute', top: 190, left: 110, width: 171, alignItems: 'center', gap: 128 },
  full: { width: 171, alignItems: 'flex-start' },
  texts: { width: 171, gap: 8, alignItems: 'center' },
  title: {
    width: 171,
    height: 104,
    fontFamily: fonts.regular,
    fontSize: 57, // حجم الخط في الفيجما 96 بخط Microsoft Uighur ≈ 57 بخط Noto Sans Arabic
    lineHeight: 104,
    color: colors.main,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  // الصندوق 171 × 48 زي الفيجما، والسطرين × 32 = 64 → متوسّطين فوقه (‎-8)
  // بارتفاع صريح 64 عشان Android ما يقصّش السطر التاني
  taglineBox: { width: 171, height: 48 },
  tagline: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: (48 - 64) / 2,
    height: 64,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 32,
    color: colors.splashTagline,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});
