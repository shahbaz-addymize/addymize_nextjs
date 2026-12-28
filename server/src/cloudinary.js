import { v2 as cloudinary } from 'cloudinary';

const PLACEHOLDERS = new Set([
  '',
  'your_cloud_name',
  'your_api_key',
  'your_api_secret',
]);

function readCloudinaryEnv() {
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  const apiKey = (process.env.CLOUDINARY_API_KEY || '').trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET || '').trim();
  const folder = (process.env.CLOUDINARY_FOLDER || 'addymize').trim() || 'addymize';
  return { cloudName, apiKey, apiSecret, folder };
}

export function isCloudinaryConfigured() {
  const { cloudName, apiKey, apiSecret } = readCloudinaryEnv();
  return (
    !PLACEHOLDERS.has(cloudName) &&
    !PLACEHOLDERS.has(apiKey) &&
    !PLACEHOLDERS.has(apiSecret)
  );
}

let configured = false;

function ensureConfigured() {
  if (!isCloudinaryConfigured()) return false;
  if (!configured) {
    const { cloudName, apiKey, apiSecret } = readCloudinaryEnv();
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    configured = true;
  }
  return true;
}

export function uploadBufferToCloudinary(buffer, options = {}) {
  if (!ensureConfigured()) {
    throw new Error('Cloudinary is not configured in server/.env');
  }
  const { folder } = readCloudinaryEnv();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder || folder,
        resource_type: options.resource_type || 'auto',
        public_id: options.public_id || undefined,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export function uploadFileToCloudinary(filePath, options = {}) {
  if (!ensureConfigured()) {
    throw new Error('Cloudinary is not configured in server/.env');
  }
  const { folder } = readCloudinaryEnv();
  return cloudinary.uploader.upload(filePath, {
    folder: options.folder || folder,
    resource_type: options.resource_type || 'auto',
    public_id: options.public_id || undefined,
    overwrite: true,
  });
}
