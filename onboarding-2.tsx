import React from 'react';
import { Stack, router } from 'expo-router';
import { OnboardingPage } from '../components/defaa/OnboardingPage';
import { ill_ob2, svg_dots2 } from '../components/defaa/figma-assets';

// شاشة الفيجما "Onboarding2"
export default function Onboarding2() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <OnboardingPage
        content={{
          ill: ill_ob2,
          dots: svg_dots2,
          title: 'التغذية والنوم',
          titleLineHeight: 26,
          desc: 'إرشادات متوازنة لتغذية صحية\nونوم أفضل لطفلك',
          descLineHeight: 26.1,
          descWidth: 358,
          button: 'التالي',
          width: 358,
          offsetX: 16,
        }}
        onSkip={() => router.replace('/welcome')}
        onNext={() => router.replace('/onboarding-3')}
        onBack={() => router.replace('/onboarding-1')}
      />
    </>
  );
}
