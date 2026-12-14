import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { SvgXml } from 'react-native-svg';
import { colors, fonts } from '../../constants/defaa-theme';
import { PrimaryButton } from './PrimaryButton';

type Props = {
  illustration: string; // SVG
  title: string;
  description: string;
  buttonTitle?: string;
  onConfirm: () => void;
  onClose: () => void;
};

/**
 * "نافذة نجاح" في الفيجما: 342 × 336 عند (24, 254)، خلفية #FFF7FC، radius 24،
 * box-shadow: 0px 6px 20px rgba(48, 31, 64, 0.12).
 * طبقة التعتيم نفسها بيرسمها Screen (prop: modal).
 */
export function SuccessModal({ illustration, title, description, buttonTitle = 'حسنًا', onConfirm, onClose }: Props) {
  return (
    <View style={styles.box} accessibilityViewIsModal testID="success-modal">
      <Pressable
        testID="modal-close"
        accessibilityRole="button"
        accessibilityLabel="إغلاق"
        hitSlop={12}
        onPress={onClose}
        style={styles.close}
      >
        <Text style={styles.closeText}>×</Text>
      </Pressable>
      <View style={styles.illustration} pointerEvents="none">
        <SvgXml xml={illustration} width={147} height={115} />
      </View>
      <View style={styles.titleBox}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.descBox}>
        <Text style={styles.desc}>{description}</Text>
      </View>
      <View style={styles.button}>
        <PrimaryButton testID="modal-ok" title={buttonTitle} variant="gradient" width={302} onPress={onConfirm} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    left: 24,
    top: 254,
    width: 342,
    height: 336,
    borderRadius: 24,
    backgroundColor: colors.modalBg,
    shadowColor: '#301F40',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  close: { position: 'absolute', left: 12, top: 8, width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontFamily: fonts.cairoRegular, fontSize: 24, lineHeight: 32, color: colors.title, textAlign: 'center' },
  illustration: { position: 'absolute', left: 97, top: 18, width: 147, height: 115 },
  titleBox: { position: 'absolute', left: 16, top: 142, width: 310, height: 40, justifyContent: 'center' },
  title: { fontFamily: fonts.regular, fontSize: 24, lineHeight: 40, color: colors.title, textAlign: 'center', writingDirection: 'rtl' },
  // الصندوق 300 × 54 زي الفيجما، والوصف سطرين × 32 = 64 → متوسّط فوقه (‎-5)
  // بارتفاع صريح 64 عشان Android ما يقصّش السطر التاني
  descBox: { position: 'absolute', left: 21, top: 185, width: 300, height: 54 },
  desc: { position: 'absolute', left: 0, right: 0, top: (54 - 64) / 2, height: 64, fontFamily: fonts.regular, fontSize: 16, lineHeight: 32, color: colors.paragraph, textAlign: 'center', writingDirection: 'rtl' },
  button: { position: 'absolute', left: 20, top: 264 },
});
