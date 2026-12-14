import React, { useRef } from 'react';
import { PanResponder, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { SvgXml } from 'react-native-svg';
import { Screen } from './Screen';
import { Illustration } from './Illustration';
import { PrimaryButton } from './PrimaryButton';
import type { Illustration as Ill } from './figma-assets';
import { colors, fonts } from '../../constants/defaa-theme';

export type OnboardingContent = {
  ill: Ill;
  dots: string;
  title: string;
  titleLineHeight: number;
  desc: string;
  descLineHeight: number;
  descWidth: number;
  button: string;
  width: number; // عرض العمود في الفيجما (358 / 357)
  offsetX: number; // مكان العمود من الشمال في الفيجما (16 / 17)
};

type Props = {
  content: OnboardingContent;
  onSkip: () => void;
  onNext: () => void;
  onBack?: () => void;
};

// تصميم صفحة الـ Onboarding المشترك بين الـ 3 شاشات (Frame 2087326139 في الفيجما)
export function OnboardingPage({ content: c, onSkip, onNext, onBack }: Props) {
  // سحب للتنقل بين الصفحات (RTL: السحب ناحية اليمين = الصفحة اللي بعدها)
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 20 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderRelease: (_, g) => {
        if (g.dx > 60) onNext();
        else if (g.dx < -60) onBack?.();
      },
    })
  ).current;

  return (
    <View style={{ flex: 1 }} {...pan.panHandlers}>
      <Screen>
        <View style={[styles.column, { left: c.offsetX, width: c.width }]}>
          <View style={[styles.upper, { width: c.width }]}>
            <View style={[styles.topBlock, { width: c.width }]}>
              <Pressable testID="onboarding-skip" onPress={onSkip} hitSlop={8} style={{ width: c.width }}>
                <Text style={styles.skip}>تخطي</Text>
              </Pressable>
              <View style={{ width: c.width, height: 325 }}>
                <Illustration data={c.ill} />
              </View>
            </View>
            <View style={[styles.texts, { width: c.width }]}>
              <View style={[styles.titleBox, { width: c.width }]}>
                <Text style={[styles.title, { lineHeight: c.titleLineHeight }]}>{c.title}</Text>
              </View>
              <View style={[styles.descBox, { width: c.descWidth }]}>
                <Text style={[styles.desc, { lineHeight: c.descLineHeight }]}>{c.desc}</Text>
              </View>
            </View>
          </View>
          <View style={styles.bottom}>
            <SvgXml xml={c.dots} width={62} height={12} />
            <PrimaryButton testID="onboarding-next" title={c.button} onPress={onNext} lineHeight={27} />
          </View>
        </View>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { position: 'absolute', top: 48, alignItems: 'center', gap: 56 },
  upper: { gap: 32, alignItems: 'flex-start' },
  topBlock: { gap: 48, alignItems: 'flex-end' },
  skip: {
    height: 35,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 21.75,
    color: colors.paragraph,
    textAlign: 'left',
    paddingVertical: (35 - 21.75) / 2,
  },
  texts: { gap: 8, alignItems: 'center' },
  titleBox: { height: 55, justifyContent: 'center' },
  title: {
    fontFamily: fonts.regular,
    fontSize: 24,
    color: colors.black,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  descBox: { height: 84, justifyContent: 'center' },
  desc: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.paragraph,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  bottom: { width: 171, alignItems: 'center', gap: 32 },
});
