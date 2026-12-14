import React from 'react';
import { StyleSheet } from 'react-native';
import { Text } from './AppText';
import { colors, fonts } from '../../constants/defaa-theme';

type Props = {
  text: string;
  width: number;
  /** ارتفاع الصندوق في الفيجما (15 أو 19 أو 20) */
  height?: number;
  tone?: 'error' | 'success';
  testID?: string;
};

// "رسالة الحالة": 12px، line-height 12، محاذاة يمين، #B83F59 (خطأ) أو #39816D (نجاح)
export function FormMessage({ text, width, height = 15, tone = 'error', testID }: Props) {
  return (
    <Text
      testID={testID}
      accessibilityLiveRegion="polite"
      style={[styles.msg, { width, height, color: tone === 'error' ? colors.errorText : colors.successText }]}
    >
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  msg: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 15,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
