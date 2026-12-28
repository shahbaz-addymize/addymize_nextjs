import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);

const leadSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    interest: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, default: 'new' },
    assigned_to: { type: String, default: '' },
    created_at: { type: String, default: '' },
  },
  { timestamps: true, strict: false }
);

const paymentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: true, strict: false }
);

const adminAuthSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, default: 'Addymize Admin' },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const SiteContent =
  mongoose.models.SiteContent || mongoose.model('SiteContent', siteContentSchema);
export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
export const Payment = mongoose.models.Payment || mongoose.model('Payment', paymentSchema);
export const AdminAuth =
  mongoose.models.AdminAuth || mongoose.model('AdminAuth', adminAuthSchema);

function getMongoUri() {
  return (process.env.MONGODB_URI || process.env.MONGO_URI || '').trim();
}

export function isMongoUriConfigured() {
  const uri = getMongoUri();
  if (!uri) return false;
  if (uri.includes('<username>') || uri.includes('<password>') || uri.includes('<cluster>')) {
    return false;
  }
  return uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://');
}

export function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

export async function connectMongo() {
  if (!isMongoUriConfigured()) {
    console.warn(
      '[MongoDB] MONGODB_URI / MONGO_URI not configured (or still placeholder) in server/.env. Using local JSON files as fallback.'
    );
    return false;
  }
  if (isMongoConnected()) return true;
  await mongoose.connect(getMongoUri());
  console.log('[MongoDB] Connected successfully.');
  return true;
}

export async function disconnectMongo() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
