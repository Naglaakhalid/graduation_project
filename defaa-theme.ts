// ألوان وخطوط تطبيق دفء – متاخدة من ملف الفيجما (Copy as CSS)
export const colors = {
  main: '#8773B4', // main color – الأزرار واللوجو واللينكات
  titleWelcome: '#77639F',
  taglineWelcome: '#75649C',
  splashTagline: '#1F2281',
  paragraph: '#637077',
  title: '#28223E', // عناوين شاشات الاستعادة والتحقق
  inputText: '#28223E',
  placeholder: 'rgba(99, 112, 119, 0.45)',
  inputBg: 'rgba(200, 205, 207, 0.37)', // disabled
  errorBorder: '#D85D73',
  errorText: '#B83F59',
  successText: '#39816D',
  otpBg: '#FEFAFD',
  otpBorder: '#DDD2E2',
  modalBg: '#FFF7FC',
  modalOverlay: 'rgba(40, 34, 62, 0.24)',
  modalShadow: 'rgba(48, 31, 64, 0.12)',
  gradientStart: '#957CB8',
  gradientEnd: '#876FAB',
  rosy: '#FEACC2',
  black: '#000000',
  white: '#FFFFFF',
  // تدرج الخلفية (فوق → 43% → تحت)
  bgTop: '#FDF0F9',
  bgMid: '#FFF4FC',
  bgBottom: '#FBEAF7',
} as const;

export const fonts = {
  regular: 'NotoSansArabic_400Regular',
  bold: 'NotoSansArabic_700Bold',
  cairoRegular: 'Cairo_400Regular',
  cairoBold: 'Cairo_700Bold',
} as const;

// كل فريمات الفيجما مقاسها 390 × 844
export const DESIGN_WIDTH = 390;
export const DESIGN_HEIGHT = 844;
