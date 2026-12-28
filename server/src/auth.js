import crypto from 'node:crypto';
import { readData, writeData } from './db.js';

const AUTH_SECRET = process.env.AUTH_SECRET || 'addymize_default_secret_2026';
const DEFAULT_EMAIL = (process.env.ADMIN_EMAIL || 'addymize@admin.com').toLowerCase();
const DEFAULT_PASS = process.env.ADMIN_PASSWORD || 'admin@123';
const COOKIE_NAME = 'addymize_session';
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
}

export async function getAdminRecord() {
  const existing = await readData('admin_auth', null);
  if (existing && existing.email && existing.passwordHash) {
    return existing;
  }
  const initial = {
    email: DEFAULT_EMAIL,
    name: 'Addymize Admin',
    passwordHash: hashPassword(DEFAULT_PASS),
  };
  await writeData('admin_auth', initial);
  return initial;
}

export async function updateAdminPassword(newPassword) {
  const rec = await getAdminRecord();
  rec.passwordHash = hashPassword(newPassword);
  await writeData('admin_auth', rec);
  return rec;
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k) out[k] = decodeURIComponent(v.join('='));
  }
  return out;
}

const IS_PROD_HTTPS = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
const COOKIE_ATTRS = IS_PROD_HTTPS
  ? 'HttpOnly; Path=/; SameSite=None; Secure'
  : 'HttpOnly; Path=/; SameSite=Lax';

export function issueSession(res, admin) {
  const token = signToken({
    email: admin.email,
    name: admin.name,
    exp: Date.now() + TOKEN_TTL_MS,
  });
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(token)}; ${COOKIE_ATTRS}; Max-Age=${Math.floor(TOKEN_TTL_MS / 1000)}`
  );
  return token;
}

export function clearSession(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; ${COOKIE_ATTRS}; Max-Age=0`);
}

export function getSessionUser(req) {
  const authHeader = req.headers.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const cookieToken = parseCookies(req)[COOKIE_NAME] || '';
  return verifyToken(bearer || cookieToken);
}

export function requireAuth(req, res, next) {
  const user = getSessionUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Please log in.' });
  }
  req.admin = user;
  next();
}
