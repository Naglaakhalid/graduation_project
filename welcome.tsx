import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { Illustration } from '../components/defaa/Illustration';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { ill_welcome, svg_heart_pulse, svg_logo_welcome } from '../components/defaa/figma-assets';
import { colors, fonts } from '../constants/defaa-theme';

// شاشة الفيجما "welcome"
export default function WelcomeScreen() {
  const onStart = () => router.push('/register');
  const onLogin = () => router.push('/login');

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen bottomWave={false}>
        <View style={styles.root}>
          <View style={styles.top}>
            <View style={styles.hero}>
              <View style={styles.brand}>
                <SvgXml xml={svg_logo_welcome} width={138} height={150} />
                <View style={styles.brandTexts}>
                  <View style={styles.textBlock}>
                    <Text style={styles.title}>دفء</Text>
                    <Text style={styles.tagline}>{'نرعى نمو طفلك خطوة\nبخطوة'}</Text>
                  </View>
                  <SvgXml xml={svg_heart_pulse} width={166} height={34} />
                </View>
              </View>
              <Illustration data={ill_welcome} />
            </View>
            <PrimaryButton testID="welcome-start" title="ابدأ الآن" onPress={onStart} lineHeight={27} />
          </View>
          <Text style={styles.link}>
            لديك حساب بالفعل؟
            <Text testID="welcome-login" style={styles.linkAccent} onPress={onLogin} suppressHighlighting accessibilityRole="link">
              تسجيل الدخول
            </Text>
          </Text>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', left: 20, top: 70, width: 350, alignItems: 'center', gap: 24 },
  top: { width: 350, alignItems: 'center', gap: 40 },
  hero: { width: 350, alignItems: 'center' },
  brand: { width: 330, alignItems: 'center', gap: 4 },
  brandTexts: { width: 330, alignItems: 'center', gap: 15 },
  textBlock: { width: 330, gap: 4 },
  title: {
    width: 330,
    height: 62,
    fontFamily: fonts.bold,
    fontSize: 38, // حجم الخط في الفيجما 64 بخط Microsoft Uighur Bold ≈ 38 بخط Noto Sans Arabic Bold
    lineHeight: 62.1,
    color: colors.titleWelcome,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  tagline: {
    width: 330,
    height: 72,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 29.7,
    color: colors.taglineWelcome,
    textAlign: 'center',
    writingDirection: 'rtl',
    paddingVertical: (72 - 2 * 29.7) / 2,
  },
  link: {
    width: 350,
    height: 18,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 16,
    color: colors.black,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  linkAccent: { color: colors.main },
});
