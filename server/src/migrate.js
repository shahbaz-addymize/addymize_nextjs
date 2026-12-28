import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import {
  CONTENT_KEYS,
  UPLOADS_DIR,
  connectMongo,
  isMongoConnected,
  readJson,
  writeData,
} from './db.js';
import { disconnectMongo } from './mongo.js';
import { isCloudinaryConfigured, uploadFileToCloudinary } from './cloudinary.js';

function replaceUrlsDeep(value, urlMap) {
  if (typeof value === 'string') {
    let out = value;
    for (const [filename, cloudUrl] of Object.entries(urlMap)) {
      out = out.replaceAll(`http://localhost:5000/uploads/${filename}`, cloudUrl);
      out = out.replaceAll(`http://127.0.0.1:5000/uploads/${filename}`, cloudUrl);
      out = out.replaceAll(`/uploads/${filename}`, cloudUrl);
    }
    return out;
  }
  if (Array.isArray(value)) {
    return value.map((item) => replaceUrlsDeep(item, urlMap));
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceUrlsDeep(v, urlMap);
    }
    return out;
  }
  return value;
}

async function migrate() {
  const connected = await connectMongo();
  if (!connected || !isMongoConnected()) {
    console.error('Migration aborted: Please set a valid MONGODB_URI in server/.env first.');
    process.exit(1);
  }

  const urlMap = {};
  if (isCloudinaryConfigured()) {
    const files = fs.existsSync(UPLOADS_DIR)
      ? fs.readdirSync(UPLOADS_DIR).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f))
      : [];
    console.log(`[Cloudinary] Found ${files.length} local upload(s) to migrate...`);
    for (const file of files) {
      const fullPath = path.join(UPLOADS_DIR, file);
      const baseName = path.parse(file).name;
      const result = await uploadFileToCloudinary(fullPath, { public_id: baseName });
      urlMap[file] = result.secure_url;
      console.log(`  Uploaded ${file} -> ${result.secure_url}`);
    }
  } else {
    console.warn('[Cloudinary] Credentials not configured in server/.env; skipping media upload.');
  }

  const allKeys = [...CONTENT_KEYS, 'leads', 'payments', 'admin_auth'];
  for (const key of allKeys) {
    const raw = readJson(key, null);
    if (raw === null) {
      console.log(`  Skipping ${key} (local JSON file not found)`);
      continue;
    }
    const data = Object.keys(urlMap).length > 0 ? replaceUrlsDeep(raw, urlMap) : raw;
    await writeData(key, data);
    console.log(`[MongoDB] Migrated ${key}`);
  }

  await disconnectMongo();
  console.log('Migration complete!');
}

migrate().catch(async (err) => {
  console.error('Migration failed:', err);
  await disconnectMongo();
  process.exit(1);
});
