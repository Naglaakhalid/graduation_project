import React, { useRef, useState } from 'react';
import { Keyboard, StyleSheet, TextInput, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { BackButton } from '../components/defaa/BackButton';
import { TextField, NEW_PASSWORD_FIELD } from '../components/defaa/TextField';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { FormMessage } from '../components/defaa/FormMessage';
import { SuccessModal } from '../components/defaa/SuccessModal';
import { svg_ill_lock } from '../components/defaa/auth-assets';
import { MIN_PASSWORD, setNewPassword } from '../services/auth';
import { colors, fonts } from '../constants/defaa-theme';

/**
 * شاشات الفيجما: "تعيين كلمة مرور جديدة" + "كلمة المرور — عدم التطابق"
 * + "V07 · كلمة المرور — تم التعيين" (نافذة نجاح)
 */
export default function NewPasswordScreen() {
  const { email = '' } = useLocalSearchParams<{ email?: string }>();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<{ field: 'password' | 'confirm'; text: string }>();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const confirmRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const submit = async () => {
    Keyboard.dismiss();
    if (password.length < MIN_PASSWORD)
      return setError({ field: 'password', text: `كلمة المرور لا تقل عن ${MIN_PASSWORD} أحرف` });
    if (confirm !== password) return setError({ field: 'confirm', text: 'كلمتا المرور غير متطابقتين' });
    setLoading(true);
    try {
      await setNewPassword(email, password);
      setDone(true);
    } catch {
      setError({ field: 'confirm', text: 'تعذر الاتصال، حاولي مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  const goLogin = () => router.dismissTo('/login');

  return (
    <>
      <Stack.Screen options={{ headerShown: false, gestureEnabled: !done }} />
      <Screen
        modal={
          done ? (
            <SuccessModal
              illustration={svg_ill_lock}
              title="تم إعادة تعيين كلمة المرور"
              description={'تم حفظ كلمة المرور الجديدة بنجاح.\nيمكنك الآن تسجيل الدخول.'}
              onConfirm={goLogin}
              onClose={goLogin}
            />
          ) : undefined
        }
      >
        {/* Frame 2087326183: 358.09 عرض، left 16، في نص الشاشة رأسياً (‎-0.46)، gap 36 */}
        <View style={styles.center} pointerEvents="box-none">
          <View style={styles.column}>
            <BackButton fallback="/login" />
            {/* عند الخطأ: المسافة لتحت 80 → 61 عشان الرسمة ماتتحركش (زي الفيجما) */}
            <View style={[styles.block, { gap: error ? 61 : 80 }]}>
              <View style={styles.formBlock}>
                <View style={styles.heading}>
                  <View style={styles.titleBox}>
                    <Text style={styles.title}>كلمة مرور جديدة</Text>
                  </View>
                  <Text style={styles.desc}>أدخلي كلمة مرور جديدة لحسابك</Text>
                </View>
                <View style={{ width: 358.09, gap: 24 }}>
                  <View style={{ gap: error ? 8 : 24 }}>
                    <View style={{ gap: error ? 16 : 24 }}>
                      <TextField
                        testID="new-password"
                        layout={NEW_PASSWORD_FIELD}
                        icon="lock"
                        password
                        latinValue
                        placeholder="كلمة المرور الجديدة"
                        value={password}
                        onChangeText={(t) => {
                          setPassword(t);
                          setError(undefined);
                        }}
                        error={error?.field === 'password'}
                        autoCapitalize="none"
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="next"
                        onSubmitEditing={() => confirmRef.current?.focus()}
                      />
                      <TextField
                        ref={confirmRef}
                        testID="confirm-password"
                        layout={NEW_PASSWORD_FIELD}
                        icon="lock"
                        password
                        latinValue
                        placeholder="تأكيد كلمة المرور"
                        value={confirm}
                        onChangeText={(t) => {
                          setConfirm(t);
                          setError(undefined);
                        }}
                        error={error?.field === 'confirm'}
                        autoCapitalize="none"
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="done"
                        onSubmitEditing={submit}
                      />
                    </View>
                    {error && <FormMessage testID="new-password-error" text={error.text} width={358.09} height={19} />}
                  </View>
                  <PrimaryButton
                    testID="new-password-submit"
                    title="تعيين كلمة المرور"
                    variant="gradient"
                    width={358.09}
                    loading={loading}
                    loadingTitle="جاري الحفظ..."
                    onPress={submit}
                  />
                </View>
              </View>
              <View style={styles.illustration} pointerEvents="none">
                <SvgXml xml={svg_ill_lock} width={294} height={230} />
              </View>
            </View>
          </View>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', left: 0, top: 0, width: 390, height: 844, justifyContent: 'center' },
  column: { position: 'absolute', left: 16, width: 358.09, alignItems: 'flex-end', gap: 36, transform: [{ translateY: -0.46 }] },
  block: { width: 358.09, alignItems: 'center' },
  formBlock: { width: 358.09, alignItems: 'center', gap: 56 },
  heading: { width: 342, alignItems: 'center', gap: 5 },
  titleBox: { width: 342, height: 48, justifyContent: 'center' },
  title: { fontFamily: fonts.regular, fontSize: 24, lineHeight: 42, color: colors.title, textAlign: 'center', writingDirection: 'rtl' },
  desc: { width: 342, height: 18, fontFamily: fonts.regular, fontSize: 16, lineHeight: 18, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  illustration: { width: 294, height: 230 },
});
