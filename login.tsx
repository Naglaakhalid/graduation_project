import React, { useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router } from 'expo-router';
import { Screen } from '../components/defaa/Screen';
import { BackButton } from '../components/defaa/BackButton';
import { TextField, LOGIN_FIELD } from '../components/defaa/TextField';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { FormMessage } from '../components/defaa/FormMessage';
import { LinkLine } from '../components/defaa/LinkLine';
import { AuthException, MIN_PASSWORD, isValidEmail, login } from '../services/auth';
import { colors, fonts } from '../constants/defaa-theme';

type Errors = { email?: string; password?: string };

// شاشات الفيجما: "Log in" + "تسجيل الدخول — كلمة مرور خاطئة"
export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const submit = async () => {
    Keyboard.dismiss();
    const e: Errors = {};
    if (!email.trim()) e.email = 'أدخلي البريد الإلكتروني';
    else if (!isValidEmail(email)) e.email = 'البريد الإلكتروني غير صحيح';
    if (!password) e.password = 'أدخلي كلمة المرور';
    else if (password.length < MIN_PASSWORD) e.password = `كلمة المرور لا تقل عن ${MIN_PASSWORD} أحرف`;
    setErrors(e);
    if (e.email || e.password) return;

    setLoading(true);
    try {
      await login(email, password);
      // TODO: غيّريها لأول شاشة بعد الدخول (الرئيسية) لما تتعمل
      router.replace('/welcome');
    } catch (err) {
      const code = err instanceof AuthException ? err.code : 'NETWORK';
      if (code === 'WRONG_PASSWORD') setErrors({ password: 'كلمة المرور غير صحيحة' });
      else if (code === 'EMAIL_NOT_FOUND') setErrors({ email: 'لا يوجد حساب بهذا البريد الإلكتروني' });
      else setErrors({ password: 'تعذر الاتصال، حاولي مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  const message = errors.email ?? errors.password;
  const hasError = !!message;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen>
        {/* Frame 2087326155: 360 عرض، في نص الشاشة رأسياً (‎-0.46)، gap 80 */}
        <View style={styles.center} pointerEvents="box-none">
          <View style={styles.column}>
            <BackButton fallback="/welcome" />
            <View style={[styles.body, { gap: hasError ? 129 : 128 }]}>
              <View style={styles.top}>
                {/* Frame 73 */}
                <View style={styles.heading}>
                  <Text style={styles.title}>مرحبًا بعودتك</Text>
                  <Text style={styles.subtitle}>سجلي الدخول لمتابعة صحة طفلك</Text>
                </View>
                <View style={[styles.form, { gap: hasError ? 16 : 32 }]}>
                  <View style={{ gap: hasError ? 8 : 16 }}>
                    <View style={{ gap: 8 }}>
                      <View style={{ gap: 24 }}>
                        <TextField
                          testID="login-email"
                          layout={LOGIN_FIELD}
                          icon="email"
                          latinValue
                          placeholder="البريد الإلكتروني"
                          value={email}
                          onChangeText={(t) => {
                            setEmail(t);
                            if (errors.email) setErrors({});
                          }}
                          error={!!errors.email}
                          keyboardType="email-address"
                          autoCapitalize="none"
                          autoCorrect={false}
                          autoComplete="email"
                          textContentType="emailAddress"
                          returnKeyType="next"
                          onSubmitEditing={() => passwordRef.current?.focus()}
                        />
                        <TextField
                          ref={passwordRef}
                          testID="login-password"
                          layout={LOGIN_FIELD}
                          icon="lock"
                          password
                          latinValue
                          placeholder="كلمة المرور"
                          value={password}
                          onChangeText={(t) => {
                            setPassword(t);
                            if (errors.password) setErrors({});
                          }}
                          error={!!errors.password}
                          autoCapitalize="none"
                          autoComplete="password"
                          textContentType="password"
                          returnKeyType="done"
                          onSubmitEditing={submit}
                        />
                      </View>
                      {hasError && <FormMessage testID="login-error" text={message!} width={360} />}
                    </View>
                    <Pressable testID="forgot-link" onPress={() => router.push('/forgot-password')} hitSlop={8}>
                      <Text style={styles.forgot}>نسيت كلمة المرور؟</Text>
                    </Pressable>
                  </View>
                  <PrimaryButton testID="login-submit" title="تسجيل الدخول" width={360} loading={loading} loadingTitle="جاري تسجيل الدخول..." onPress={submit} />
                </View>
              </View>
              <LinkLine
                testID="go-register"
                text="ليس لديك حساب؟"
                link="إنشاء حساب"
                width={360}
                onPress={() => router.replace('/register')}
              />
            </View>
          </View>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', left: 0, top: 0, width: 390, height: 844, justifyContent: 'center', alignItems: 'center' },
  column: { width: 360, alignItems: 'flex-end', gap: 80, transform: [{ translateY: -0.46 }] },
  body: { width: 360, alignItems: 'flex-start' },
  top: { width: 360, alignItems: 'center', gap: 88 },
  heading: { width: 285, alignItems: 'center', gap: 16 },
  title: { width: 285, height: 29, fontFamily: fonts.regular, fontSize: 24, lineHeight: 29, color: colors.black, textAlign: 'center', writingDirection: 'rtl' },
  subtitle: { width: 285, height: 18, fontFamily: fonts.regular, fontSize: 16, lineHeight: 19, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  form: { width: 360 },
  forgot: { width: 360, height: 19, fontFamily: fonts.regular, fontSize: 16, lineHeight: 19, color: colors.paragraph, textAlign: 'right', writingDirection: 'rtl' },
});
