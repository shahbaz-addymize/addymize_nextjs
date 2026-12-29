import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  UPLOADS_DIR,
  connectMongo,
  isMongoConnected,
  isValidKey,
  readData,
  writeData,
} from './db.js';
import { isCloudinaryConfigured, uploadBufferToCloudinary } from './cloudinary.js';
import { sendLeadEmail, sendOtpEmail, sendPaymentEmail } from './mailer.js';
import {
  clearSession,
  getAdminRecord,
  getSessionUser,
  issueSession,
  requireAuth,
  updateAdminPassword,
  verifyPassword,
} from './auth.js';

const app = express();
app.disable('x-powered-by');
const PORT = Number(process.env.PORT || 5000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000';
const ALLOWED_ORIGINS = Array.from(
  new Set([
    ...CLIENT_ORIGIN.split(',').map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean),
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ])
);

// Security response headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});

// Lightweight in-memory rate limiter (no extra dependencies)
function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = String(req.headers['x-forwarded-for'] || req.ip || 'unknown').split(',')[0].trim();
    const now = Date.now();
    const entry = hits.get(ip);
    if (!entry || now > entry.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ success: false, message });
    }
    return next();
  };
}

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 12,
  message: 'Too many login/OTP attempts. Please try again after 15 minutes.',
});

const leadLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many inquiries submitted. Please try again shortly.',
});

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      const clean = origin.replace(/\/+$/, '');
      if (ALLOWED_ORIGINS.includes(clean) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(clean)) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d', etag: true }));

// Ensure MongoDB connects on Vercel serverless cold starts
let mongoInitPromise = null;
app.use(async (_req, _res, next) => {
  if (!isMongoConnected()) {
    if (!mongoInitPromise) {
      mongoInitPromise = connectMongo()
        .catch((err) => console.error('[MongoDB] Connection failed:', err.message))
        .finally(() => {
          mongoInitPromise = null;
        });
    }
    await mongoInitPromise;
  }
  next();
});

// Multer memory storage with strict image MIME-type filter
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  'image/x-icon',
  'image/vnd.microsoft.icon',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_IMAGE_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPG, PNG, WebP, GIF, SVG, ICO) are allowed.'));
    }
  },
});

// Root route (prevents "Cannot GET /" when visiting backend URL directly)
app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Addymize Next.js API Server',
    health: '/api/health',
  });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Addymize Next.js API Server',
    database: isMongoConnected() ? 'mongodb' : 'local-json-fallback',
    storage: isCloudinaryConfigured() ? 'cloudinary' : 'local-uploads-fallback',
    timestamp: new Date().toISOString(),
  });
});

// --- AUTH ---
app.post('/api/auth/login', authLimiter, async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const admin = await getAdminRecord();

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please enter both email and password.' });
  }
  if (email !== admin.email.toLowerCase() || !verifyPassword(password, admin.passwordHash)) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const token = issueSession(res, admin);
  res.json({
    success: true,
    token,
    user: { email: admin.email, name: admin.name },
  });
});

app.post('/api/auth/logout', (_req, res) => {
  clearSession(res);
  res.json({ success: true });
});

app.get('/api/auth/me', (req, res) => {
  const user = getSessionUser(req);
  if (!user) return res.status(401).json({ authenticated: false });
  res.json({ authenticated: true, user: { email: user.email, name: user.name } });
});

// In-memory OTP store for Forgot Password (10 min expiry)
let pendingResetOtp = null;

app.post('/api/auth/forgot-password', authLimiter, async (req, res) => {
  const action = String(req.body?.action || '').trim();

  if (action === 'request_otp') {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    const admin = await getAdminRecord();
    const settings = (await readData('site_settings', {})) || {};
    const extraEmails = String(settings.forgotPasswordEmails || '')
      .split(/[\s,;]+/)
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    const allowed = new Set([admin.email.toLowerCase(), ...extraEmails]);

    if (!allowed.has(email)) {
      return res.status(403).json({
        success: false,
        message: 'This email is not authorized for admin password reset.',
      });
    }

    const otp = String(crypto.randomInt(100000, 999999));
    pendingResetOtp = { otp, email, expiresAt: Date.now() + 10 * 60 * 1000 };
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[Forgot Password OTP] ${email} -> ${otp} (valid for 10 min)`);
    }

    try {
      const mailRes = await sendOtpEmail({ to: email, otp, settings });
      if (mailRes.sent) {
        return res.json({
          success: true,
          message: `6-digit OTP sent from ${mailRes.from} to ${email}.`,
        });
      }
      return res.status(503).json({
        success: false,
        message: mailRes.reason || 'SMTP not configured on server.',
      });
    } catch (mailErr) {
      console.error('[SMTP Send Error]', mailErr.message);
      return res.status(502).json({
        success: false,
        message: `Email delivery failed: ${mailErr.message}`,
      });
    }
  }

  if (action === 'reset_password') {
    const otp = String(req.body?.otp || '').trim();
    const newPassword = String(req.body?.new_password || '');
    const confirmPassword = String(req.body?.confirm_password || '');

    if (!pendingResetOtp || Date.now() > pendingResetOtp.expiresAt) {
      return res.status(400).json({ success: false, message: 'OTP expired. Please request a new one.' });
    }
    const otpBuf = Buffer.from(otp);
    const expectedBuf = Buffer.from(pendingResetOtp.otp);
    if (otpBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(otpBuf, expectedBuf)) {
      return res.status(400).json({ success: false, message: 'Invalid 6-digit OTP.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    await updateAdminPassword(newPassword);
    pendingResetOtp = null;
    return res.json({ success: true, message: 'Password updated successfully! You can now sign in.' });
  }

  return res.status(400).json({ success: false, message: 'Invalid action.' });
});

// --- PUBLIC & PROTECTED CONTENT ---
const PUBLIC_KEYS = new Set([
  'home2_content',
  'products_page',
  'services_page',
  'about_page',
  'blog_page',
  'popup_form',
  'site_footer',
  'legal_pages',
  'site_settings',
  'payment_settings',
]);

function sanitizePublicSettings(settings) {
  if (!settings || typeof settings !== 'object') return {};
  const {
    smtpAppPassword,
    resendApiKey,
    smtpEmail,
    smtpHost,
    smtpPort,
    smtpFrom,
    leadNotifyToEmail,
    paymentNotifyToEmail,
    forgotPasswordEmails,
    ...safe
  } = settings;
  return {
    ...safe,
    hasAppPassword: Boolean(smtpAppPassword),
    hasResendKey: Boolean(resendApiKey),
  };
}

app.get('/api/content/:key', async (req, res) => {
  const { key } = req.params;
  if (!isValidKey(key)) {
    return res.status(404).json({ success: false, message: 'Content key not found.' });
  }
  const user = getSessionUser(req);
  if (!PUBLIC_KEYS.has(key) && !user) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }
  let data = await readData(key, {});
  if (key === 'site_settings' && !user) {
    data = sanitizePublicSettings(data);
  }
  if (key === 'payment_settings' && data && typeof data === 'object') {
    const {
      razorpayKeySecret,
      phonepeSaltKey,
      cashfreeSecretKey,
      payuMerchantSalt,
      paytmMerchantKey,
      ...safe
    } = data;
    data = {
      ...safe,
      hasKeySecret: Boolean(razorpayKeySecret),
      hasPhonepeSalt: Boolean(phonepeSaltKey),
      hasCashfreeSecret: Boolean(cashfreeSecretKey),
      hasPayuSalt: Boolean(payuMerchantSalt),
      hasPaytmKey: Boolean(paytmMerchantKey),
    };
  }
  if (PUBLIC_KEYS.has(key) && !user) {
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=15, stale-while-revalidate=30');
  } else {
    res.setHeader('Cache-Control', 'private, no-store');
  }
  res.json({ success: true, data });
});

app.put('/api/content/:key', requireAuth, async (req, res) => {
  const { key } = req.params;
  if (!isValidKey(key)) {
    return res.status(404).json({ success: false, message: 'Content key not found.' });
  }
  const incoming = req.body?.data ?? req.body;
  if (!incoming || typeof incoming !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid JSON payload.' });
  }
  if (key === 'site_settings') {
    const prev = (await readData('site_settings', {})) || {};
    if (!incoming.smtpAppPassword) {
      incoming.smtpAppPassword = prev.smtpAppPassword || '';
    }
    if (!incoming.resendApiKey) {
      incoming.resendApiKey = prev.resendApiKey || '';
    }
  }
  if (key === 'payment_settings') {
    const prev = (await readData('payment_settings', {})) || {};
    const secretKeys = [
      'razorpayKeySecret',
      'phonepeSaltKey',
      'cashfreeSecretKey',
      'payuMerchantSalt',
      'paytmMerchantKey',
    ];
    for (const sk of secretKeys) {
      if (!incoming[sk]) {
        incoming[sk] = prev[sk] || '';
      }
    }
  }
  const saved = await writeData(key, incoming);
  res.json({ success: true, data: saved });
});

// --- BLOG POSTS (FAST SINGLE-POST API) ---
function makeSlug(raw, fallbackTitle, posts, skipIndex = -1) {
  const source = String(raw || fallbackTitle || 'post').trim();
  let slug = source.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'post';
  const used = new Set(posts.filter((_, i) => i !== skipIndex).map((p) => p.id));
  const base = slug;
  let n = 2;
  while (used.has(slug)) {
    slug = `${base}-${n++}`;
  }
  return slug;
}

app.get('/api/blog', async (_req, res) => {
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const posts = (blog.posts || []).filter((p) => String(p.status || 'published').toLowerCase() !== 'draft');
  res.json({ success: true, hero: blog.hero || {}, seo: blog.seo || {}, posts });
});

app.get('/api/blog/:slug', async (req, res) => {
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const isAdmin = Boolean(getSessionUser(req));
  const post = (blog.posts || []).find((p) => p.id === req.params.slug);
  if (!post || (!isAdmin && String(post.status || 'published').toLowerCase() === 'draft')) {
    return res.status(404).json({ success: false, message: 'Article not found.' });
  }
  const related = (blog.posts || [])
    .filter((p) => p.id !== post.id && String(p.status || 'published').toLowerCase() !== 'draft')
    .slice(0, 4);
  res.json({ success: true, hero: blog.hero || {}, post, related });
});

app.post('/api/blog/posts', requireAuth, async (req, res) => {
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const posts = Array.isArray(blog.posts) ? blog.posts : [];
  const p = req.body || {};
  if (!String(p.title || '').trim()) {
    return res.status(400).json({ success: false, message: 'Article title is required.' });
  }
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  const record = {
    id: makeSlug(p.id, p.title, posts),
    status: p.status === 'draft' ? 'draft' : 'published',
    category: String(p.category || 'General').trim(),
    title: String(p.title).trim(),
    excerpt: String(p.excerpt || '').trim(),
    content: String(p.content || '').trim(),
    image: String(p.image || '').trim(),
    author: String(p.author || 'Addymize Editorial').trim(),
    date: String(p.date || today).trim(),
    updatedDate: String(p.updatedDate || '').trim(),
    readTime: String(p.readTime || '4 min read').trim(),
    metaTitle: String(p.metaTitle || '').trim(),
    metaKeywords: String(p.metaKeywords || '').trim(),
    metaDescription: String(p.metaDescription || '').trim(),
  };
  posts.unshift(record);
  await writeData('blog_page', { ...blog, posts });
  res.status(201).json({ success: true, post: record, posts });
});

app.put('/api/blog/posts/:index', requireAuth, async (req, res) => {
  const idx = Number(req.params.index);
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const posts = Array.isArray(blog.posts) ? blog.posts : [];
  if (!Number.isInteger(idx) || idx < 0 || idx >= posts.length) {
    return res.status(404).json({ success: false, message: 'Blog post not found.' });
  }
  const prev = posts[idx];
  const p = req.body || {};
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  posts[idx] = {
    ...prev,
    id: makeSlug(p.id, p.title || prev.title, posts, idx),
    status: p.status === 'draft' ? 'draft' : 'published',
    category: String(p.category ?? prev.category).trim(),
    title: String(p.title ?? prev.title).trim(),
    excerpt: String(p.excerpt ?? prev.excerpt).trim(),
    content: String(p.content ?? prev.content).trim(),
    image: String(p.image ?? prev.image).trim(),
    author: String(p.author ?? prev.author).trim(),
    date: String(p.date ?? prev.date).trim(),
    updatedDate: String(p.updatedDate || '').trim() || today,
    readTime: String(p.readTime ?? prev.readTime).trim(),
    metaTitle: String(p.metaTitle ?? prev.metaTitle ?? '').trim(),
    metaKeywords: String(p.metaKeywords ?? prev.metaKeywords ?? '').trim(),
    metaDescription: String(p.metaDescription ?? prev.metaDescription ?? '').trim(),
  };
  await writeData('blog_page', { ...blog, posts });
  res.json({ success: true, post: posts[idx], posts });
});

app.patch('/api/blog/posts/:index/status', requireAuth, async (req, res) => {
  const idx = Number(req.params.index);
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const posts = Array.isArray(blog.posts) ? blog.posts : [];
  if (!Number.isInteger(idx) || idx < 0 || idx >= posts.length) {
    return res.status(404).json({ success: false, message: 'Blog post not found.' });
  }
  const cur = String(posts[idx].status || 'published').toLowerCase();
  posts[idx].status = cur === 'draft' ? 'published' : 'draft';
  await writeData('blog_page', { ...blog, posts });
  res.json({ success: true, post: posts[idx], posts });
});

app.delete('/api/blog/posts/:index', requireAuth, async (req, res) => {
  const idx = Number(req.params.index);
  const blog = (await readData('blog_page', { hero: {}, posts: [] })) || { hero: {}, posts: [] };
  const posts = Array.isArray(blog.posts) ? blog.posts : [];
  if (!Number.isInteger(idx) || idx < 0 || idx >= posts.length) {
    return res.status(404).json({ success: false, message: 'Blog post not found.' });
  }
  posts.splice(idx, 1);
  await writeData('blog_page', { ...blog, posts });
  res.json({ success: true, posts });
});

// --- LEADS (PUBLIC SUBMIT + ADMIN CRM) ---
app.post('/api/leads', leadLimiter, async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim();
  const phone = String(req.body?.phone || '').trim();
  const interest = String(req.body?.interest || '').trim();
  const message = String(req.body?.message || '').trim();

  if (!name || !email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'Please enter a valid name and email address.' });
  }

  const leads = (await readData('leads', [])) || [];
  const entry = {
    id: `LD${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    name,
    email,
    phone,
    interest,
    message,
    status: 'new',
    assigned_to: '',
    created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  leads.unshift(entry);
  await writeData('leads', leads);

  // Send instant lead email alert if enabled in Admin Settings
  try {
    const settings = (await readData('site_settings', {})) || {};
    await sendLeadEmail({ lead: entry, settings });
  } catch (mailErr) {
    console.error('[Lead Email Error]', mailErr.message);
  }

  res.status(201).json({
    success: true,
    lead: entry,
    message: 'Thank you! Our team will contact you shortly.',
  });
});

app.get('/api/leads', requireAuth, async (_req, res) => {
  res.json({ success: true, leads: (await readData('leads', [])) || [] });
});

app.put('/api/leads/:id', requireAuth, async (req, res) => {
  const leads = (await readData('leads', [])) || [];
  const idx = leads.findIndex((l) => l.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Lead not found.' });
  leads[idx] = {
    ...leads[idx],
    status: String(req.body?.status ?? leads[idx].status),
    assigned_to: String(req.body?.assigned_to ?? leads[idx].assigned_to),
  };
  await writeData('leads', leads);
  res.json({ success: true, lead: leads[idx] });
});

app.delete('/api/leads/:id', requireAuth, async (req, res) => {
  const leads = (await readData('leads', [])) || [];
  const next = leads.filter((l) => l.id !== req.params.id);
  await writeData('leads', next);
  res.json({ success: true, leads: next });
});

// --- PAYMENTS ---
app.post('/api/payments/notify', leadLimiter, async (req, res) => {
  const entry = {
    id: `PAY${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    name: String(req.body?.name || '').trim(),
    email: String(req.body?.email || '').trim(),
    phone: String(req.body?.phone || '').trim(),
    amount_inr: Number(req.body?.amount_inr || req.body?.amount || 0),
    payment_id: String(req.body?.payment_id || '').trim(),
    order_id: String(req.body?.order_id || '').trim(),
    note: String(req.body?.note || '').trim(),
    status: String(req.body?.status || 'paid').trim().toLowerCase(),
    created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };

  if (!entry.amount_inr || entry.amount_inr <= 0) {
    return res.status(400).json({ success: false, message: 'Valid payment amount is required.' });
  }

  const payments = (await readData('payments', [])) || [];
  payments.unshift(entry);
  await writeData('payments', payments);

  let emailSent = false;
  try {
    const settings = (await readData('site_settings', {})) || {};
    const mailRes = await sendPaymentEmail({ payment: entry, settings });
    emailSent = Boolean(mailRes.sent);
  } catch (mailErr) {
    console.error('[Payment Email Error]', mailErr.message);
  }

  res.status(201).json({ success: true, payment: entry, emailSent });
});

app.get('/api/payments', requireAuth, async (_req, res) => {
  res.json({ success: true, payments: (await readData('payments', [])) || [] });
});

app.delete('/api/payments/:id', requireAuth, async (req, res) => {
  const payments = (await readData('payments', [])) || [];
  const next = payments.filter((p) => p.id !== req.params.id);
  await writeData('payments', next);
  res.json({ success: true, payments: next });
});

// --- FILE UPLOADS (CLOUDINARY + LOCAL FALLBACK) ---
app.post('/api/upload', requireAuth, upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No image file provided.' });
  }

  try {
    if (isCloudinaryConfigured()) {
      const result = await uploadBufferToCloudinary(req.file.buffer);
      return res.json({
        success: true,
        url: result.secure_url,
        public_id: result.public_id,
        filename: result.public_id,
        storage: 'cloudinary',
      });
    }

    // Local fallback when Cloudinary env vars are not set yet
    const ext = path.extname(req.file.originalname || '').toLowerCase() || '.png';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(ext) ? ext : '.png';
    const filename = `media_${Date.now()}_${crypto.randomBytes(4).toString('hex')}${safeExt}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), req.file.buffer);
    const publicUrl = `${req.protocol}://${req.get('host')}/uploads/${filename}`;
    return res.json({ success: true, url: publicUrl, filename, storage: 'local' });
  } catch (err) {
    console.error('[Upload Error]', err);
    return res.status(500).json({
      success: false,
      message: err?.message || 'Image upload failed.',
    });
  }
});

// Global async error handler (handles Multer validation + hides internal stack traces)
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err?.message || err);
  if (err?.message?.includes('Only image files') || err?.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: err.message });
  }
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err?.message || 'Internal server error.',
  });
});

async function startServer() {
  try {
    await connectMongo();
  } catch (err) {
    console.error('[MongoDB] Connection failed, continuing with local JSON fallback:', err.message);
  }

  await getAdminRecord();

  app.listen(PORT, () => {
    console.log(`Addymize API Server running on http://localhost:${PORT}`);
    console.log(`Database: ${isMongoConnected() ? 'MongoDB' : 'Local JSON fallback'}`);
    console.log(`Media Storage: ${isCloudinaryConfigured() ? 'Cloudinary' : 'Local uploads fallback'}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
