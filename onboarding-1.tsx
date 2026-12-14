import React from 'react';
import { Stack, router } from 'expo-router';
import { OnboardingPage } from '../components/defaa/OnboardingPage';
import { ill_ob1, svg_dots1 } from '../components/defaa/figma-assets';

// شاشة الفيجما "Onboarding1"
export default function Onboarding1() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <OnboardingPage
        content={{
          ill: ill_ob1,
          dots: svg_dots1,
          title: 'تابعي نمو طفلك',
          titleLineHeight: 39.15,
          desc: 'سجلي الوزن والطول وراقبي تطور\nطفلك بسهولة',
          descLineHeight: 26.1,
          descWidth: 358,
          button: 'التالي',
          width: 358,
          offsetX: 16,
        }}
        onSkip={() => router.replace('/welcome')}
        onNext={() => router.replace('/onboarding-2')}
      />
    </>
  );
}
