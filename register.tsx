import React, { useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { BackButton } from '../components/defaa/BackButton';
import { TextField, REGISTER_FIELD } from '../components/defaa/TextField';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { FormMessage } from '../components/defaa/FormMessage';
import { LinkLine } from '../components/defaa/LinkLine';
import { svg_checkbox } from '../components/defaa/auth-assets';
import { AuthException, MIN_PASSWORD, isValidEmail, register } from '../services/auth';
import { colors, fonts } from '../constants/defaa-theme';

type Field = 'name' | 'email' | 'password' | 'confirm' | 'terms';
type Errors = Partial<Record<Field, string>>;

// شاشات الفيجما: "register" + "إنشاء الحساب — بريد مسجل"
export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const passRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const clear = (f: Field) => errors[f] && setErrors((e) => ({ ...e, [f]: undefined }));

  const submit = async () => {
    Keyboard.dismiss();
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'أدخلي الاسم الكامل';
    if (!email.trim()) e.email = 'أدخلي البريد الإلكتروني';
    else if (!isValidEmail(email)) e.email = 'البريد الإلكتروني غير صحيح';
    if (password.length < MIN_PASSWORD) e.password = `كلمة المرور لا تقل عن ${MIN_PASSWORD} أحرف`;
    if (!e.password && confirm !== password) e.confirm = 'كلمتا المرور غير متطابقتين';
    if (!agreed) e.terms = 'يجب الموافقة على الشروط والخصوصية';
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;

    setLoading(true);
    try {
      await register(name, email, password);
      router.push({ pathname: '/verify-email', params: { email: email.trim(), flow: 'register' } });
    } catch (err) {
      const code = err instanceof AuthException ? err.code : 'NETWORK';
      if (code === 'EMAIL_EXISTS') setErrors({ email: 'هذا البريد الإلكتروني مسجل بالفعل' });
      else setErrors({ terms: 'تعذر الاتصال، حاولي مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  // في الفيجما رسالة الخطأ بتتحط تحت الخانة بمسافة 8 وطولها 15،
  // والمسافات اللي تحت بتقل بنفس القدر عشان "لديك حساب بالفعل؟" ماتتحركش.
  const msgCount = (['name', 'email', 'password', 'confirm'] as Field[]).filter((f) => errors[f]).length + (errors.terms ? 1 : 0);
  const extra = msgCount * 23; // 8 + 15 لكل رسالة
  const buttonGap = Math.max(16, 32 - Math.min(extra, 8));
  const linkGap = Math.max(24, 96 - Math.max(0, extra - (32 - buttonGap)));

  const field = (f: Field, el: React.ReactNode) => (
    <View style={{ gap: 8 }}>
      {el}
      {errors[f] && <FormMessage testID={`register-${f}-error`} text={errors[f]!} width={363} />}
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen>
        {/* Frame 2087326165: عرض 363، left 13، top 88، gap 29 */}
        <View style={styles.column}>
          <BackButton fallback="/welcome" />
          <View style={[styles.body, { gap: linkGap }]}>
            <View style={styles.top}>
              <View style={styles.heading}>
                <Text style={styles.title}>إنشاء حساب جديد</Text>
                <Text style={styles.subtitle}>أنشىء حسابك للبدء في رعاية طفلك</Text>
              </View>
              <View style={[styles.form, { gap: buttonGap }]}>
                <View style={styles.fieldsAndTerms}>
                  <View style={{ gap: 16, width: 363 }}>
                    {field(
                      'name',
                      <TextField
                        testID="register-name"
                        layout={REGISTER_FIELD}
                        icon="user"
                        placeholder="الاسم الكامل"
                        value={name}
                        onChangeText={(t) => {
                          setName(t);
                          clear('name');
                        }}
                        error={!!errors.name}
                        autoComplete="name"
                        textContentType="name"
                        returnKeyType="next"
                        onSubmitEditing={() => emailRef.current?.focus()}
                      />
                    )}
                    {field(
                      'email',
                      <TextField
                        ref={emailRef}
                        testID="register-email"
                        layout={REGISTER_FIELD}
                        icon="email"
                        latinValue
                        placeholder="البريد الإلكتروني"
                        value={email}
                        onChangeText={(t) => {
                          setEmail(t);
                          clear('email');
                        }}
                        error={!!errors.email}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="email"
                        textContentType="emailAddress"
                        returnKeyType="next"
                        onSubmitEditing={() => passRef.current?.focus()}
                      />
                    )}
                    {field(
                      'password',
                      <TextField
                        ref={passRef}
                        testID="register-password"
                        layout={REGISTER_FIELD}
                        icon="lock"
                        password
                        latinValue
                        placeholder="كلمة المرور"
                        value={password}
                        onChangeText={(t) => {
                          setPassword(t);
                          clear('password');
                        }}
                        error={!!errors.password}
                        autoCapitalize="none"
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="next"
                        onSubmitEditing={() => confirmRef.current?.focus()}
                      />
                    )}
                    {field(
                      'confirm',
                      <TextField
                        ref={confirmRef}
                        testID="register-confirm"
                        layout={REGISTER_FIELD}
                        icon="lock"
                        password
                        latinValue
                        placeholder="تأكيد كلمة المرور"
                        value={confirm}
                        onChangeText={(t) => {
                          setConfirm(t);
                          clear('confirm');
                        }}
                        error={!!errors.confirm}
                        autoCapitalize="none"
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="done"
                        onSubmitEditing={submit}
                      />
                    )}
                  </View>
                  {/* Frame 2087326156: صف 245 × 24، gap 12 – النص 209 + المربع 24 */}
                  <Pressable
                    testID="register-terms"
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: agreed }}
                    onPress={() => {
                      setAgreed((a) => !a);
                      clear('terms');
                    }}
                    hitSlop={8}
                    style={styles.termsRow}
                  >
                    <Text style={styles.termsText}>أوافق على الشروط والخصوصية</Text>
                    <View style={styles.checkbox}>
                      {agreed ? (
                        <Svg width={24} height={24} viewBox="0 0 24 24">
                          <Path d="M0.5 8A7.5 7.5 0 0 1 8 0.5H16A7.5 7.5 0 0 1 23.5 8V16A7.5 7.5 0 0 1 16 23.5H8A7.5 7.5 0 0 1 0.5 16Z" fill={colors.main} stroke={colors.main} />
                          <Path d="M7 12.5L10.5 16L17 9" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </Svg>
                      ) : (
                        <SvgXml xml={svg_checkbox} width={24} height={24} />
                      )}
                    </View>
                  </Pressable>
                  {errors.terms && <FormMessage testID="register-terms-error" text={errors.terms} width={363} />}
                </View>
                <PrimaryButton testID="register-submit" title="إنشاء الحساب" width={363} loading={loading} loadingTitle="جاري إنشاء الحساب..." onPress={submit} />
              </View>
            </View>
            <LinkLine
              testID="go-login"
              text="لديك حساب بالفعل؟"
              link="تسجيل الدخول"
              width={363}
              onPress={() => router.replace('/login')}
            />
          </View>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  column: { position: 'absolute', left: 13, top: 88, width: 363, alignItems: 'flex-end', gap: 29 },
  body: { width: 363, alignItems: 'center' },
  top: { width: 363, alignItems: 'center', gap: 88 },
  heading: { width: 363, gap: 16 },
  title: { width: 363, height: 26, fontFamily: fonts.regular, fontSize: 24, lineHeight: 22, color: colors.black, textAlign: 'center', writingDirection: 'rtl' },
  subtitle: { width: 363, height: 20, fontFamily: fonts.regular, fontSize: 16, lineHeight: 19, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  form: { width: 363 },
  fieldsAndTerms: { width: 363, alignItems: 'flex-end', gap: 16 },
  termsRow: { width: 245, height: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, direction: 'ltr' },
  termsText: { width: 209, height: 19, fontFamily: fonts.regular, fontSize: 16, lineHeight: 19, color: colors.paragraph, textAlign: 'right', writingDirection: 'rtl' },
  checkbox: { width: 24, height: 24 },
});
