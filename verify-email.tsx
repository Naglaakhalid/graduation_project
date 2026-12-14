import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { Text } from '../components/defaa/AppText';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../components/defaa/Screen';
import { BackButton } from '../components/defaa/BackButton';
import { OtpInput } from '../components/defaa/OtpInput';
import { PrimaryButton } from '../components/defaa/PrimaryButton';
import { FormMessage } from '../components/defaa/FormMessage';
import { SuccessModal } from '../components/defaa/SuccessModal';
import { svg_ill_shield } from '../components/defaa/auth-assets';
import { AuthException, CODE_TTL_SECONDS, resendCode, verifyCode } from '../services/auth';
import { colors, fonts } from '../constants/defaa-theme';

const CODE_LENGTH = 6;

/**
 * حالات الشاشة (كل حالة فريم في الفيجما):
 *   idle      → "التحقق — إدخال الرمز"         (الزرار معطل لحد ما الـ 6 أرقام تكتمل → "A05b")
 *   loading   → "التحقق — جاري التحقق"
 *   invalid   → "التحقق — رمز غير صحيح"
 *   expired   → "التحقق — انتهاء صلاحية الرمز"
 *   resent    → "V05 · التحقق — إعادة الإرسال"
 *   success   → "V06 · التحقق — تم تأكيد البريد" (نافذة نجاح – في حالة إنشاء الحساب)
 */
type Status = 'idle' | 'loading' | 'invalid' | 'expired' | 'resent' | 'success';

const fmt = (s: number) => `00:${String(Math.max(0, s)).padStart(2, '0')}`;

export default function VerifyEmailScreen() {
  const params = useLocalSearchParams<{ email?: string; flow?: 'register' | 'reset' }>();
  const email = params.email || 'example@email.com';
  const flow = params.flow === 'reset' ? 'reset' : 'register';

  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [seconds, setSeconds] = useState(CODE_TTL_SECONDS);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    setSeconds(CODE_TTL_SECONDS);
    timer.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1 && timer.current) clearInterval(timer.current);
        return Math.max(0, s - 1);
      });
    }, 1000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [startTimer]);

  const verify = async (value = code) => {
    if (value.length !== CODE_LENGTH || status === 'loading') return;
    Keyboard.dismiss();
    setStatus('loading');
    try {
      await verifyCode(email, value);
      if (timer.current) clearInterval(timer.current);
      if (flow === 'reset') {
        router.replace({ pathname: '/new-password', params: { email } });
      } else {
        setStatus('success');
      }
    } catch (err) {
      const c = err instanceof AuthException ? err.code : 'NETWORK';
      setStatus(c === 'CODE_EXPIRED' ? 'expired' : 'invalid');
    }
  };

  const resend = async () => {
    if (seconds > 0 && status !== 'expired') return;
    setCode('');
    await resendCode(email);
    setStatus('resent');
    startTimer();
  };

  const canResend = seconds === 0 || status === 'expired';
  const error = status === 'invalid' || status === 'expired';
  const ready = code.length === CODE_LENGTH && !error;

  // بعد تفعيل الحساب: نرجع لأول الـ stack (الترحيب) ونفتح تسجيل الدخول، عشان زرار الرجوع مايرجعش للتحقق
  const goLogin = () => {
    if (router.canDismiss()) router.dismissAll();
    router.push('/login');
  };

  // سطر "لم يصلك الرمز؟ ..." بيتغير حسب الحالة زي الفيجما
  const resendLine = () => {
    if (status === 'resent' && !canResend) {
      return (
        <Text style={styles.resend}>
          يمكن إعادة الإرسال خلال <Text style={styles.timer}>{fmt(seconds)}</Text>
        </Text>
      );
    }
    if (canResend) {
      return (
        <Text style={styles.resend}>
          لم يصلك الرمز؟{' '}
          <Text testID="resend-now" style={styles.link} onPress={resend} suppressHighlighting accessibilityRole="link">
            إعادة الإرسال الآن
          </Text>
        </Text>
      );
    }
    const active = status === 'idle';
    return (
      <Text style={styles.resend}>
        لم يصلك الرمز؟ <Text style={active ? styles.link : undefined}>إعادة الإرسال خلال</Text>{' '}
        <Text style={styles.timer}>{fmt(seconds)}</Text>
      </Text>
    );
  };

  const message =
    status === 'invalid'
      ? 'رمز التحقق غير صحيح، يرجى المحاولة مرة أخرى'
      : status === 'expired'
        ? 'انتهت صلاحية الرمز، اطلبي رمزًا جديدًا'
        : status === 'resent'
          ? 'تم إرسال رمز جديد إلى بريدك الإلكتروني'
          : undefined;

  return (
    <>
      <Stack.Screen options={{ headerShown: false, gestureEnabled: status !== 'success' }} />
      <Screen
        modal={
          status === 'success' ? (
            <SuccessModal
              illustration={svg_ill_shield}
              title="تم التحقق من البريد الإلكتروني"
              description={'تم تفعيل حسابك بنجاح\nيمكنك الآن تسجيل الدخول'}
              onConfirm={goLogin}
              onClose={goLogin}
            />
          ) : undefined
        }
      >
        {/* Frame 2087326178: 358.09 عرض، left 16، في نص الشاشة رأسياً، gap 40 */}
        <View style={styles.center} pointerEvents="box-none">
          <View style={styles.column}>
            <BackButton fallback="/login" />
            <View style={styles.block}>
              <View style={styles.formBlock}>
                <View style={styles.inner}>
                  <View style={{ gap: 23 }}>
                    <View style={styles.heading}>
                      <View style={styles.titleBox}>
                        <Text style={styles.title}>تحقق من البريد الإلكتروني</Text>
                      </View>
                      {/* الوصف 342 × 53: السطر الأول مركزه عند 10.5 والإيميل عند 43.5 (زي الفيجما) */}
                      <View style={styles.descBox}>
                        <Text style={[styles.desc, { position: 'absolute', top: 0.5, width: 342 }]}>أدخلي رمز التحقق المرسل إلى</Text>
                        <Text testID="verify-email-address" style={[styles.email, { position: 'absolute', top: 35.5, width: 342 }]}>{email}</Text>
                      </View>
                    </View>
                    <OtpInput
                      value={code}
                      error={error}
                      editable={status !== 'loading'}
                      onChange={(v) => {
                        setCode(v);
                        if (status !== 'idle' && status !== 'loading') setStatus('idle');
                      }}
                    />
                  </View>
                  <View style={styles.resendBox}>{resendLine()}</View>
                  {/* رسالة الحالة: 344 × 20، تحت الخانات بـ 5.5 */}
                  {message && (
                    <View style={styles.messageBox} pointerEvents="none">
                      <FormMessage
                        testID="verify-message"
                        text={message}
                        width={344}
                        height={20}
                        tone={status === 'resent' ? 'success' : 'error'}
                      />
                    </View>
                  )}
                </View>
                <PrimaryButton
                  testID="verify-submit"
                  title="تحقق"
                  variant="gradient"
                  width={358.09}
                  disabled={!ready && status !== 'loading'}
                  loading={status === 'loading'}
                  onPress={() => verify()}
                />
              </View>
              <View style={styles.illustration} pointerEvents="none">
                <SvgXml xml={svg_ill_shield} width={294} height={230} />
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
  column: { position: 'absolute', left: 16, width: 358.09, alignItems: 'flex-end', gap: 40, transform: [{ translateY: 0.04 }] },
  block: { width: 358.09, alignItems: 'center', gap: 75 },
  formBlock: { width: 358.09, alignItems: 'center', gap: 32 },
  inner: { width: 344, gap: 25 },
  heading: { width: 344, alignItems: 'center', gap: 5 },
  titleBox: { width: 342, height: 48, justifyContent: 'center' },
  title: { fontFamily: fonts.regular, fontSize: 24, lineHeight: 42, color: colors.title, textAlign: 'center', writingDirection: 'rtl' },
  descBox: { width: 342, height: 53 },
  desc: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 20, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  email: { fontSize: 12, lineHeight: 16, color: colors.paragraph, textAlign: 'center' },
  resendBox: { width: 344, height: 32, justifyContent: 'center' },
  resend: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 20, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  link: { color: colors.main },
  timer: { fontSize: 12, color: colors.paragraph },
  messageBox: { position: 'absolute', left: 0, top: 106 + 23 + 62 + 5.5, width: 344, height: 20 },
  illustration: { width: 294, height: 230 },
});
