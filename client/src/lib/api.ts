export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export function resolveAssetUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (trimmed.startsWith('/AWS-1/frontend/assets/images/')) {
    return '/images/' + trimmed.slice('/AWS-1/frontend/assets/images/'.length);
  }
  if (trimmed.startsWith('/frontend/assets/images/')) {
    return '/images/' + trimmed.slice('/frontend/assets/images/'.length);
  }
  if (trimmed.startsWith('/AWS-1/frontend/assets/uploads/')) {
    return '/uploads/' + trimmed.slice('/AWS-1/frontend/assets/uploads/'.length);
  }
  if (trimmed.startsWith('/frontend/assets/uploads/')) {
    return '/uploads/' + trimmed.slice('/frontend/assets/uploads/'.length);
  }
  return trimmed;
}

export async function fetchContent<T = Record<string, any>>(key: string): Promise<T> {
  try {
    const res = await fetch(`${API_URL}/api/content/${encodeURIComponent(key)}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return {} as T;
    const json = await res.json();
    return (json?.data || {}) as T;
  } catch {
    return {} as T;
  }
}

export async function saveContent<T = Record<string, any>>(key: string, data: T): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/content/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ data }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function uploadImage(file: File): Promise<string | null> {
  try {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      credentials: 'include',
      body: fd,
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.url || null;
  } catch {
    return null;
  }
}
