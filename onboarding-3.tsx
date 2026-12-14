import React from 'react';
import { Stack, router } from 'expo-router';
import { OnboardingPage } from '../components/defaa/OnboardingPage';
import { ill_ob3, svg_dots3 } from '../components/defaa/figma-assets';

// شاشة الفيجما "Onboarding3"
export default function Onboarding3() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <OnboardingPage
        content={{
          ill: ill_ob3,
          dots: svg_dots3,
          title: 'التطعيمات والرعاية',
          titleLineHeight: 26,
          desc: 'مواعيد التطعيمات، تسجيل الأعراض،\nومتابعة الحالة الصحية',
          descLineHeight: 16,
          descWidth: 334,
          button: 'ابدأ الأن', // مكتوبة كده في الفيجما
          width: 357,
          offsetX: 17,
        }}
        onSkip={() => router.replace('/welcome')}
        onNext={() => router.replace('/welcome')}
        onBack={() => router.replace('/onboarding-2')}
      />
    </>
  );
}
