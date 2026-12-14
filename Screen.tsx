import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import {
  Animated,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgXml } from 'react-native-svg';
import { useFonts, NotoSansArabic_400Regular, NotoSansArabic_700Bold } from '@expo-google-fonts/noto-sans-arabic';
import { Cairo_400Regular, Cairo_700Bold } from '@expo-google-fonts/cairo';
import { colors, DESIGN_HEIGHT, DESIGN_WIDTH } from '../../constants/defaa-theme';
import { svg_wave_bottom, svg_wave_top } from './figma-assets';

type Props = {
  children: React.ReactNode;
  /** شاشة الترحيب فيها الموجة اللي فوق بس */
  bottomWave?: boolean;
  /** نافذة (popup) تظهر فوق الشاشة كلها – بأرقام الفيجما برضه */
  modal?: React.ReactNode;
};

type FocusCtx = { onFieldFocus: (node: React.ComponentRef<typeof View> | null) => void };
const ScreenFocusContext = createContext<FocusCtx>({ onFieldFocus: () => {} });
/** بتستخدمها خانات الإدخال عشان الشاشة تطلع لفوق لما الكيبورد يغطيها */
export const useScreenFocus = () => useContext(ScreenFocusContext);

/**
 * خلفية دفء (التدرج + الموجات الوردي) وفوقها فريم 390 × 844.
 * كل حاجة جوه الفريم مكتوبة بأرقام الفيجما بالظبط، والفريم كله بيكبر أو يصغر
 * بنفس النسبة على أي موبايل، فالمقاسات والمسافات بتفضل زي التصميم.
 */
export function Screen({ children, bottomWave = true, modal }: Props) {
  const { width, height } = useWindowDimensions();
  const [fontsLoaded] = useFonts({
    NotoSansArabic_400Regular,
    NotoSansArabic_700Bold,
    Cairo_400Regular,
    Cairo_700Bold,
  });
  const s = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

  // ---- الكيبورد: نرفع الفريم بالقدر اللي يخلي الخانة المكتوب فيها ظاهرة ----
  const shift = useRef(new Animated.Value(0)).current;
  const focused = useRef<React.ComponentRef<typeof View> | null>(null);
  const kbHeight = useRef(0);

  const applyShift = useCallback(() => {
    const node = focused.current;
    if (!node || kbHeight.current === 0) {
      Animated.timing(shift, { toValue: 0, duration: 200, useNativeDriver: true }).start();
      return;
    }
    node.measureInWindow((_x: number, y: number, _w: number, h: number) => {
      const visibleBottom = height - kbHeight.current - 16;
      const needed = Math.max(0, y + h - visibleBottom);
      Animated.timing(shift, { toValue: -needed, duration: 200, useNativeDriver: true }).start();
    });
  }, [height, shift]);

  useEffect(() => {
    const showEvt = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvt = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const a = Keyboard.addListener(showEvt, (e) => {
      kbHeight.current = e.endCoordinates.height;
      applyShift();
    });
    const b = Keyboard.addListener(hideEvt, () => {
      kbHeight.current = 0;
      focused.current = null;
      Animated.timing(shift, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    });
    return () => {
      a.remove();
      b.remove();
    };
  }, [applyShift, shift]);

  const ctx: FocusCtx = {
    onFieldFocus: (node) => {
      focused.current = node;
      // لو الكيبورد مفتوح أصلاً وانتقلنا لخانة تانية
      if (kbHeight.current > 0) setTimeout(applyShift, 50);
    },
  };

  const frameStyle = {
    position: 'absolute' as const,
    width: DESIGN_WIDTH,
    height: DESIGN_HEIGHT,
    left: (width - DESIGN_WIDTH) / 2,
    top: (height - DESIGN_HEIGHT) / 2,
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.bgTop, colors.bgMid, colors.bgBottom]}
        locations={[0, 0.43, 1]}
        style={StyleSheet.absoluteFill}
      />
      {/* تمويجة علوية / وردي — opacity 0.83 */}
      <View style={[styles.waveTop, { width: 156 * s, height: 48 * s }]} pointerEvents="none">
        <SvgXml xml={svg_wave_top} width={156 * s} height={48 * s} />
      </View>
      {/* تمويجة سفلية / وردي — opacity 0.88 */}
      {bottomWave && (
        <View style={[styles.waveBottom, { width: 224 * s, height: 66 * s }]} pointerEvents="none">
          <SvgXml xml={svg_wave_bottom} width={224 * s} height={66 * s} />
        </View>
      )}

      {fontsLoaded && (
        <ScreenFocusContext.Provider value={ctx}>
          <Pressable style={StyleSheet.absoluteFill} onPress={Keyboard.dismiss} accessible={false}>
            <Animated.View style={[frameStyle, { transform: [{ translateY: shift }, { scale: s }] }]}>
              {children}
            </Animated.View>
          </Pressable>
        </ScreenFocusContext.Provider>
      )}

      {fontsLoaded && modal && (
        <>
          {/* طبقة النافذة — rgba(40, 34, 62, 0.24) فوق الشاشة كلها */}
          <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.modalOverlay }]} />
          <View style={[frameStyle, { transform: [{ scale: s }] }]} pointerEvents="box-none">
            {modal}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bgMid, overflow: 'hidden' },
  waveTop: { position: 'absolute', left: 0, top: 0 },
  waveBottom: { position: 'absolute', right: 0, bottom: 0 },
});
