/**
 * خدمة الحسابات – نسخة تجريبية (Mock) لحد ما الـ API يجهز.
 * كل دالة بترجع Promise بنفس الشكل اللي هيرجع من السيرفر، فلما الـ API يجهز
 * بتغيّري جسم الدالة بس (fetch) والشاشات مش هتتغير.
 *
 * بيانات التجربة (للـ testing):
 *   - حساب موجود:  sara@example.com  /  كلمة المرور: 12345678
 *   - رمز التحقق الصحيح: 123456  (الرمز بينتهي بعد 60 ثانية)
 */

export type AuthError =
  | 'WRONG_PASSWORD'
  | 'EMAIL_NOT_FOUND'
  | 'EMAIL_EXISTS'
  | 'INVALID_CODE'
  | 'CODE_EXPIRED'
  | 'NETWORK';

export class AuthException extends Error {
  constructor(public code: AuthError) {
    super(code);
  }
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// "قاعدة بيانات" في الذاكرة – بتتمسح لما التطبيق يقفل
const users = new Map<string, { name: string; password: string; verified: boolean }>([
  ['sara@example.com', { name: 'سارة أحمد', password: '12345678', verified: true }],
]);
const DEMO_CODE = '123456';
export const CODE_TTL_SECONDS = 60;
let codeIssuedAt = Date.now();

const norm = (email: string) => email.trim().toLowerCase();

export async function login(email: string, password: string) {
  await delay(700);
  const u = users.get(norm(email));
  if (!u) throw new AuthException('EMAIL_NOT_FOUND');
  if (u.password !== password) throw new AuthException('WRONG_PASSWORD');
  return { token: 'demo-token', name: u.name };
}

export async function register(name: string, email: string, password: string) {
  await delay(700);
  if (users.has(norm(email))) throw new AuthException('EMAIL_EXISTS');
  users.set(norm(email), { name: name.trim(), password, verified: false });
  codeIssuedAt = Date.now();
  return { ok: true };
}

export async function requestPasswordReset(email: string) {
  await delay(700);
  // لأسباب أمنية السيرفر الحقيقي بيرد بنجاح حتى لو البريد مش موجود
  codeIssuedAt = Date.now();
  return { ok: true, email: norm(email) };
}

export async function resendCode(_email: string) {
  await delay(500);
  codeIssuedAt = Date.now();
  return { ok: true };
}

export async function verifyCode(email: string, code: string) {
  await delay(1200);
  if ((Date.now() - codeIssuedAt) / 1000 > CODE_TTL_SECONDS) throw new AuthException('CODE_EXPIRED');
  if (code !== DEMO_CODE) throw new AuthException('INVALID_CODE');
  const u = users.get(norm(email));
  if (u) u.verified = true;
  return { ok: true, resetToken: 'demo-reset-token' };
}

export async function setNewPassword(email: string, password: string) {
  await delay(700);
  const u = users.get(norm(email));
  if (u) u.password = password;
  return { ok: true };
}

// ---- التحقق من المدخلات (نفس القواعد هتتطبق على الـ API) ----
export const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
export const MIN_PASSWORD = 8;
