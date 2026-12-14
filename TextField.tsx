import React, { forwardRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { colors, fonts } from '../../constants/defaa-theme';
import { svg_email, svg_eye_closed, svg_lock_icon, svg_user } from './auth-assets';
import { useScreenFocus } from './Screen';
import { widen } from './AppText';

export type FieldIcon = 'email' | 'user' | 'lock';
const ICONS: Record<FieldIcon, string> = { email: svg_email, user: svg_user, lock: svg_lock_icon };

/** أماكن العناصر جوه الخانة – بتختلف شوية من شاشة للتانية في الفيجما */
export type FieldLayout = {
  width: number;
  /** صندوق النص: من الشمال، العرض */
  textLeft: number;
  textWidth: number;
  /** الأيقونة اللي على اليمين */
  iconLeft: number;
  /** العين (إظهار/إخفاء) على الشمال */
  eyeLeft?: number;
  eyeTop?: number;
};

export const LOGIN_FIELD: FieldLayout = { width: 360, textLeft: 56, textWidth: 248, iconLeft: 320, eyeLeft: 18, eyeTop: 12 };
export const REGISTER_FIELD: FieldLayout = { width: 363, textLeft: 57, textWidth: 249, iconLeft: 321, eyeLeft: 19, eyeTop: 12 };
// استعادة كلمة المرور: صف 318 في النص = نص 280 + مسافة 14 + أيقونة 24
export const FORGOT_FIELD: FieldLayout = { width: 358.09, textLeft: 20, textWidth: 280, iconLeft: 314 };
export const NEW_PASSWORD_FIELD: FieldLayout = { width: 358.09, textLeft: 46, textWidth: 248, iconLeft: 314, eyeLeft: 13, eyeTop: 14 };

type Props = Omit<TextInputProps, 'style'> & {
  layout: FieldLayout;
  icon: FieldIcon;
  /** خانة كلمة مرور: بتظهر العين، والنص مخفي لحد ما تدوسي عليها */
  password?: boolean;
  /** حالة الخطأ: border: 1.2px solid #D85D73 */
  error?: boolean;
  /**
   * خانات البريد وكلمة المرور: في الفيجما القيمة المكتوبة (حروف إنجليزي / نقط)
   * أصغر من الـ placeholder العربي (خط Yi Baiti) ≈ 13px
   */
  latinValue?: boolean;
  testID?: string;
};

// الخانة في الفيجما: 48 ارتفاع، radius 24، خلفية rgba(200, 205, 207, 0.37)
export const TextField = forwardRef<React.ComponentRef<typeof TextInput>, Props>(function TextField(
  { layout, icon, password = false, error = false, latinValue = false, testID, onFocus, placeholder, ...inputProps },
  ref
) {
  const [hidden, setHidden] = useState(true);
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const { onFieldFocus } = useScreenFocus();

  return (
    <View
      ref={box}
      style={[
        styles.field,
        { width: layout.width },
        error && { borderWidth: 1.2, borderColor: colors.errorBorder },
      ]}
    >
      <TextInput
        ref={ref}
        testID={testID}
        {...inputProps}
        placeholder={placeholder ? widen(placeholder) : undefined}
        secureTextEntry={password && hidden}
        onFocus={(e) => {
          onFieldFocus(box.current);
          onFocus?.(e);
        }}
        placeholderTextColor={colors.placeholder}
        style={[
          styles.input,
          // الـ border بياخد 1.2 من جوه، فبنعوضه عشان النص مايتحركش
          { left: layout.textLeft - (error ? 1.2 : 0), width: layout.textWidth, top: error ? -1.2 : 0 },
          latinValue && !!inputProps.value && { fontSize: 13 },
        ]}
        textAlign="right"
        selectionColor={colors.main}
      />
      <View
        pointerEvents="none"
        style={[styles.icon, { left: layout.iconLeft - (error ? 1.2 : 0), top: 12 - (error ? 1.2 : 0) }]}
      >
        <SvgXml xml={ICONS[icon]} width={24} height={24} />
      </View>
      {password && layout.eyeLeft !== undefined && (
        <Pressable
          testID={testID ? `${testID}-eye` : undefined}
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'إظهار كلمة المرور' : 'إخفاء كلمة المرور'}
          hitSlop={10}
          onPress={() => setHidden((h) => !h)}
          style={[
            styles.icon,
            { left: layout.eyeLeft - (error ? 1.2 : 0), top: (layout.eyeTop ?? 12) - (error ? 1.2 : 0) },
          ]}
        >
          <SvgXml xml={svg_eye_closed} width={24} height={24} />
        </Pressable>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.inputBg,
  },
  input: {
    position: 'absolute',
    height: 48,
    padding: 0,
    margin: 0,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.inputText,
    writingDirection: 'rtl',
    // @ts-ignore – web only: يشيل الإطار الأزرق بتاع المتصفح
    outlineStyle: 'none',
  },
  icon: { position: 'absolute', width: 24, height: 24 },
});
