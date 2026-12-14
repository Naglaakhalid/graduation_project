import { Redirect } from 'expo-router';

// أول ما التطبيق يفتح → شاشة الـ Splash
export default function Index() {
  return <Redirect href="/splash" />;
}
