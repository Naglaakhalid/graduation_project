import React from 'react';
import { Pressable } from 'react-native';
import { router, type Href } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { svg_back } from './auth-assets';

type Props = {
  /** لو مفيش شاشة قبلها في الـ stack نروح هنا */
  fallback?: Href;
  onPress?: () => void;
};

// eva:arrow-ios-back-fill — 24 × 24، متلفة 179.79° (السهم بيشاور يمين عشان RTL)
export function BackButton({ fallback = '/welcome', onPress }: Props) {
  return (
    <Pressable
      testID="back-button"
      accessibilityRole="button"
      accessibilityLabel="رجوع"
      hitSlop={14}
      onPress={() => {
        if (onPress) return onPress();
        if (router.canGoBack()) router.back();
        else router.replace(fallback);
      }}
      style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}
    >
      {/* الـ SVG المتصدّر من الفيجما 25 × 25 لأنه شامل اللفّة */}
      <SvgXml xml={svg_back} width={24.09} height={24.09} />
    </Pressable>
  );
}
