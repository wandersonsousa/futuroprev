import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

const COOKIE_NAME = 'fp_admin_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

function getConfig() {
  const email = (process.env.ADMIN_EMAIL || import.meta.env.ADMIN_EMAIL || 'admin@futuroprevpi.com.br')
    .trim()
    .toLowerCase();
  const password = (process.env.ADMIN_PASSWORD || import.meta.env.ADMIN_PASSWORD || '').trim();
  const secret = (process.env.ADMIN_SECRET || import.meta.env.ADMIN_SECRET || '').trim();
  return { email, password, secret };
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function sign(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

export function verifyCredentials(email: string, password: string): boolean {
  const cfg = getConfig();
  if (!cfg.password || !cfg.secret) return false;
  const cleanEmail = email.trim().toLowerCase();
  const cleanPass = password.trim();
  // Aceita login com e-mail + senha (ou apenas senha se o campo e-mail estiver vazio e a senha bater)
  const emailOk = !cleanEmail || safeEqual(cleanEmail, cfg.email);
  const passOk = safeEqual(cleanPass, cfg.password);
  return emailOk && passOk;
}

export function createSessionCookie(cookies: AstroCookies, email: string): void {
  const cfg = getConfig();
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const payload = Buffer.from(JSON.stringify({ email: email || cfg.email, exp }), 'utf8').toString('base64url');
  const sig = sign(payload, cfg.secret);
  cookies.set(COOKIE_NAME, `${payload}.${sig}`, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: Boolean(process.env.VERCEL),
    maxAge: SESSION_MAX_AGE,
  });
}

export function clearSessionCookie(cookies: AstroCookies): void {
  cookies.delete(COOKIE_NAME, { path: '/' });
}

export function isAuthenticated(cookies: AstroCookies): boolean {
  const cfg = getConfig();
  if (!cfg.secret) return false;
  const raw = cookies.get(COOKIE_NAME)?.value;
  if (!raw || !raw.includes('.')) return false;
  const [payload, sig] = raw.split('.', 2);
  if (!payload || !sig) return false;
  const expected = sign(payload, cfg.secret);
  if (!safeEqual(sig, expected)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { exp?: number };
    return typeof parsed.exp === 'number' && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function getAdminEmailHint(): string {
  return getConfig().email;
}
