import React, { useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Text } from './AppText';
import { colors, fonts } from '../../constants/defaa-theme';
import { useScreenFocus } from './Screen';

type Props = {
  value: string;
  onChange: (v: string) => void;
  length?: number;
  /** حالة الخطأ / انتهاء الصلاحية: border: 1.2px solid #D85D73 */
  error?: boolean;
  editable?: boolean;
  onComplete?: (v: string) => void;
};

/**
 * خانات الرمز: 6 × (49 × 62)، المسافة 10، radius 14،
 * خلفية #FEFAFD و border: 1px solid #DDD2E2، والرقم Cairo Bold 26 بلون #28223E.
 * فيه TextInput واحد مخفي بياخد الأرقام (بيدعم اللصق والـ autofill من الرسائل).
 */
export function OtpInput({ value, onChange, length = 6, error = false, editable = true, onComplete }: Props) {
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const row = useRef<React.ComponentRef<typeof View>>(null);
  const { onFieldFocus } = useScreenFocus();

  const handle = (t: string) => {
    // نقبل الأرقام العربية والإنجليزي، ونحوّلها لإنجليزي
    const digits = t
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/\D/g, '')
      .slice(0, length);
    onChange(digits);
    if (digits.length === length) onComplete?.(digits);
  };

  return (
    <Pressable
      testID="otp-input"
      onPress={() => editable && input.current?.focus()}
      accessibilityLabel="رمز التحقق"
    >
      <View ref={row} style={styles.row}>
        {Array.from({ length }).map((_, i) => (
          <View
            key={i}
            style={[styles.cell, error && { borderWidth: 1.2, borderColor: colors.errorBorder }]}
          >
            <Text style={styles.digit}>{value[i] ?? ''}</Text>
          </View>
        ))}
      </View>
      <TextInput
        testID="otp-hidden-input"
        ref={input}
        value={value}
        onChangeText={handle}
        onFocus={() => onFieldFocus(row.current)}
        editable={editable}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        maxLength={length}
        caretHidden
        style={styles.hidden}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, width: 344, height: 62, direction: 'ltr' },
  cell: {
    width: 49,
    height: 62,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.otpBorder,
    backgroundColor: colors.otpBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: {
    fontFamily: fonts.cairoBold,
    fontSize: 26,
    lineHeight: 38,
    color: colors.title,
    textAlign: 'center',
  },
  // مخفي بس لسه بيستقبل الكيبورد
  hidden: { position: 'absolute', width: 1, height: 1, opacity: 0, left: 0, top: 0 },
});
