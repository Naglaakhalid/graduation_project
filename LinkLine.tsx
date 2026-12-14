import React from 'react';
import { StyleSheet, TextStyle } from 'react-native';
import { Text } from './AppText';
import { colors, fonts } from '../../constants/defaa-theme';

type Props = {
  /** الجزء العادي (بلون الفقرة) */
  text: string;
  /** الجزء اللي بيتداس عليه (بلون main color) */
  link: string;
  onPress: () => void;
  width: number;
  /** لون الجزء العادي – في الترحيب أسود، في باقي الشاشات #637077 */
  color?: string;
  /** في الترحيب مفيش مسافة بين ؟ واللينك */
  space?: boolean;
  style?: TextStyle;
  testID?: string;
};

// "ليس لديك حساب؟ إنشاء حساب" / "لديك حساب بالفعل؟ تسجيل الدخول"
export function LinkLine({ text, link, onPress, width, color = colors.paragraph, space = true, style, testID }: Props) {
  return (
    <Text style={[styles.line, { width, color }, style]}>
      {text}
      {space ? ' ' : ''}
      <Text testID={testID} style={styles.link} onPress={onPress} suppressHighlighting accessibilityRole="link">
        {link}
      </Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  line: {
    height: 19,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  link: { color: colors.main },
});
