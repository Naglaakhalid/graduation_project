import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgXml } from 'react-native-svg';
import { colors, fonts } from '../../constants/defaa-theme';
import { svg_spinner_white } from './auth-assets';

type Props = {
  title: string;
  onPress?: () => void;
  width?: number;
  /**
   * solid: #8773B4 (شاشات البداية، الدخول، إنشاء الحساب)
   * gradient: linear-gradient(90deg, #957CB8 → #876FAB) (الاستعادة، التحقق، كلمة المرور الجديدة، النوافذ)
   */
  variant?: 'solid' | 'gradient';
  /** في الفيجما الزرار المعطل opacity: 0.55 */
  disabled?: boolean;
  /** حالة "جاري التحقق..." – نص + أيقونة تحميل بتلف */
  loading?: boolean;
  loadingTitle?: string;
  /** شاشات البداية نص الزرار فيها line-height 27 */
  lineHeight?: number;
  testID?: string;
};

// الزرار في الفيجما: ارتفاع 48، radius 24، نص أبيض 16
export function PrimaryButton({
  title,
  onPress,
  width = 171,
  variant = 'solid',
  disabled = false,
  loading = false,
  loadingTitle = 'جاري التحقق...',
  lineHeight = 28,
  testID,
}: Props) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!loading) return;
    const loop = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 900, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [loading, spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const blocked = disabled || loading;

  return (
    <Pressable
      testID={testID}
      onPress={blocked ? undefined : onPress}
      disabled={blocked}
      accessibilityRole="button"
      accessibilityState={{ disabled: blocked, busy: loading }}
      style={({ pressed }) => [
        styles.btn,
        { width, opacity: disabled ? 0.55 : pressed ? 0.85 : 1 },
        variant === 'solid' && { backgroundColor: colors.main },
      ]}
    >
      {variant === 'gradient' && (
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {loading ? (
        <>
          {/* التحميل: صندوق 280 عرض يبدأ من 39، والأيقونة عند 306 */}
          <View style={[styles.loadingTextBox, { left: (39 / 358.09) * width, width: (280 / 358.09) * width }]}>
            <Text style={[styles.text, { lineHeight }]}>{loadingTitle}</Text>
          </View>
          <Animated.View
            style={[styles.spinner, { left: (306 / 358.09) * width, transform: [{ rotate }] }]}
          >
            <SvgXml xml={svg_spinner_white} width={24} height={24} />
          </Animated.View>
        </>
      ) : (
        <Text style={[styles.text, { lineHeight }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  loadingTextBox: {
    position: 'absolute',
    top: 0,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: { position: 'absolute', top: 12, width: 24, height: 24 },
});
