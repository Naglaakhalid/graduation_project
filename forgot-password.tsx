import React, { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { BackButton } from '../components/defaa/BackButton';
import { TextField, FORGOT_FIELD } from '../components/defaa/TextField';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { FormMessage } from '../components/defaa/FormMessage';
import { svg_ill_envelope } from '../components/defaa/auth-assets';
import { isValidEmail, requestPasswordReset } from '../services/auth';
import { colors, fonts } from '../constants/defaa-theme';

// شاشة الفيجما: "· استعادة كلمة المرور"
export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    Keyboard.dismiss();
    if (!email.trim()) return setError('أدخلي البريد الإلكتروني');
    if (!isValidEmail(email)) return setError('البريد الإلكتروني غير صحيح');
    setLoading(true);
    try {
      await requestPasswordReset(email);
      router.push({ pathname: '/verify-email', params: { email: email.trim(), flow: 'reset' } });
    } catch {
      setError('تعذر الاتصال، حاولي مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen>
        {/* Frame 2087326170: 358.09 عرض، في نص الشاشة رأسياً (‎-0.46)، gap 40 */}
        <View style={styles.center} pointerEvents="box-none">
          <View style={styles.column}>
            <BackButton fallback="/login" />
            <View style={styles.block}>
              <View style={styles.heading}>
                <View style={styles.titleBox}>
                  <Text style={styles.title}>استعادة كلمة المرور</Text>
                </View>
                <View style={styles.descBox}>
                  <Text style={styles.desc}>{'أدخلي بريدك الإلكتروني لإرسال رمز التحقق وإعادة\nتعيين كلمة المرور'}</Text>
                </View>
              </View>
              <View style={{ gap: error ? 8 : 24, width: 358.09 }}>
                <TextField
                  testID="forgot-email"
                  layout={FORGOT_FIELD}
                  icon="email"
                  latinValue
                  placeholder="البريد الإلكتروني"
                  value={email}
                  onChangeText={(t) => {
                    setEmail(t);
                    setError(undefined);
                  }}
                  error={!!error}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="send"
                  onSubmitEditing={submit}
                />
                {error && <FormMessage testID="forgot-error" text={error} width={358.09} />}
                <PrimaryButton
                  testID="forgot-submit"
                  title="إرسال رمز التحقق"
                  variant="gradient"
                  width={358.09}
                  loading={loading}
                  loadingTitle="جاري الإرسال..."
                  onPress={submit}
                />
              </View>
            </View>
            {/* رسمة الظرف والقفل: 358.09 × 230، الـ SVG 359 × 231 عند top ‎-0.09 */}
            <View style={styles.illustration} pointerEvents="none">
              <SvgXml xml={svg_ill_envelope} width={359} height={231} style={{ position: 'absolute', left: -0.46, top: -0.09 }} />
            </View>
          </View>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', left: 0, top: 0, width: 390, height: 844, justifyContent: 'center', alignItems: 'center' },
  column: { width: 358.09, alignItems: 'flex-end', gap: 40, transform: [{ translateY: -0.46 }, { translateX: 0.04 }] },
  block: { width: 358.09, alignItems: 'center', gap: 72 },
  heading: { width: 342, alignItems: 'center', gap: 5 },
  titleBox: { width: 342, height: 48, justifyContent: 'center' },
  title: { fontFamily: fonts.regular, fontSize: 24, lineHeight: 42, color: colors.title, textAlign: 'center', writingDirection: 'rtl' },
  // الصندوق 51 زي الفيجما، والكلام سطرين × 32 = 64 → بيتوسّط فوق الصندوق (‎-6.5)
  // بارتفاع صريح 64 عشان Android ما يقصّش السطر التاني
  descBox: { width: 342, height: 51 },
  desc: { position: 'absolute', left: 0, right: 0, top: (51 - 64) / 2, height: 64, fontFamily: fonts.regular, fontSize: 16, lineHeight: 32, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  illustration: { width: 358.09, height: 230 },
});
