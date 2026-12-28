import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SiteContent,
  Lead,
  Payment,
  AdminAuth,
  connectMongo,
  isMongoConnected,
} from './mongo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, '..', 'data');
export const UPLOADS_DIR = path.resolve(__dirname, '..', 'uploads');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const KEY_FILE_MAP = {
  home2_content: 'home2-content.json',
  products_page: 'products-page.json',
  services_page: 'services-page.json',
  about_page: 'about-page.json',
  blog_page: 'blog-page.json',
  popup_form: 'popup-form.json',
  site_settings: 'site-settings.json',
  site_footer: 'site-footer.json',
  legal_pages: 'legal-pages.json',
  payment_settings: 'payment-settings.json',
  leads: 'leads.json',
  payments: 'payments.json',
  admin_auth: 'admin-auth.json',
};

export const CONTENT_KEYS = Object.keys(KEY_FILE_MAP).filter(
  (k) => !['leads', 'payments', 'admin_auth'].includes(k)
);

export function isValidKey(key) {
  return Object.prototype.hasOwnProperty.call(KEY_FILE_MAP, key);
}

export function normalizeAssetUrls(value) {
  if (typeof value === 'string') {
    if (value.startsWith('/AWS-1/frontend/assets/images/')) {
      return '/images/' + value.slice('/AWS-1/frontend/assets/images/'.length);
    }
    if (value.startsWith('/frontend/assets/images/')) {
      return '/images/' + value.slice('/frontend/assets/images/'.length);
    }
    if (value.startsWith('/AWS-1/frontend/assets/uploads/')) {
      return '/uploads/' + value.slice('/AWS-1/frontend/assets/uploads/'.length);
    }
    if (value.startsWith('/frontend/assets/uploads/')) {
      return '/uploads/' + value.slice('/frontend/assets/uploads/'.length);
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(normalizeAssetUrls);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeAssetUrls(v);
    }
    return out;
  }
  return value;
}

export function readJson(key, fallback = null) {
  const fileName = KEY_FILE_MAP[key];
  if (!fileName) return fallback;
  const fullPath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(fullPath)) return fallback;
  try {
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    return normalizeAssetUrls(parsed);
  } catch {
    return fallback;
  }
}

export function writeJson(key, data) {
  const fileName = KEY_FILE_MAP[key];
  if (!fileName) throw new Error(`Unknown storage key: ${key}`);
  const fullPath = path.join(DATA_DIR, fileName);
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
  return data;
}

function stripMongoFields(doc) {
  if (!doc || typeof doc !== 'object') return doc;
  const { _id, __v, createdAt, updatedAt, ...rest } = doc;
  return rest;
}

export { connectMongo, isMongoConnected };

// Fast in-memory read cache (invalidated immediately on writeData)
const CACHE_TTL_MS = 30 * 1000;
const memoryCache = new Map();

export function invalidateCache(key) {
  if (key) memoryCache.delete(key);
  else memoryCache.clear();
}

export async function readData(key, fallback = null) {
  if (!isMongoConnected()) {
    return readJson(key, fallback);
  }

  const cached = memoryCache.get(key);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.value;
  }

  let value;
  if (key === 'leads') {
    const rows = await Lead.find({}).sort({ created_at: -1, createdAt: -1 }).lean();
    value = rows.map(stripMongoFields);
  } else if (key === 'payments') {
    const rows = await Payment.find({}).sort({ createdAt: -1 }).lean();
    value = rows.map(stripMongoFields);
  } else if (key === 'admin_auth') {
    const rec = await AdminAuth.findOne({}).lean();
    value = rec ? stripMongoFields(rec) : fallback;
  } else {
    const doc = await SiteContent.findOne({ key }).lean();
    value = !doc || doc.data === undefined || doc.data === null ? fallback : normalizeAssetUrls(doc.data);
  }

  memoryCache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
  return value;
}

export async function writeData(key, data) {
  invalidateCache(key);
  if (!isMongoConnected()) {
    return writeJson(key, data);
  }

  if (key === 'admin_auth') {
    await AdminAuth.findOneAndUpdate(
      { email: String(data.email || '').toLowerCase() },
      {
        $set: {
          email: String(data.email || '').toLowerCase(),
          name: data.name || 'Addymize Admin',
          passwordHash: data.passwordHash,
        },
      },
      { upsert: true, new: true }
    );
    return data;
  }

  if (key === 'leads' && Array.isArray(data)) {
    const ids = data.map((l) => l.id).filter(Boolean);
    await Lead.deleteMany(ids.length ? { id: { $nin: ids } } : {});
    if (data.length) {
      await Lead.bulkWrite(
        data.map((item) => ({
          updateOne: {
            filter: { id: item.id },
            update: { $set: item },
            upsert: true,
          },
        }))
      );
    }
    return data;
  }

  if (key === 'payments' && Array.isArray(data)) {
    const ids = data.map((p) => p.id).filter(Boolean);
    await Payment.deleteMany(ids.length ? { id: { $nin: ids } } : {});
    if (data.length) {
      await Payment.bulkWrite(
        data.map((item) => ({
          updateOne: {
            filter: { id: item.id },
            update: { $set: item },
            upsert: true,
          },
        }))
      );
    }
    return data;
  }

  await SiteContent.findOneAndUpdate(
    { key },
    { $set: { key, data } },
    { upsert: true, new: true }
  );
  return data;
}
