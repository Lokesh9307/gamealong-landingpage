const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'ref',
] as const;

const STORAGE_KEY = 'gamealong_utm_attribution_v1';

export function captureUtmFromCurrentUrl(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const val = urlParams.get(key)?.trim();
      if (val) captured[key] = val.slice(0, 120);
    }
    if (Object.keys(captured).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

export function getStoredUtm(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return captureUtmFromCurrentUrl();
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

export function appendStoredUtm(targetUrl: string): string {
  const params = getStoredUtm();
  const entries = Object.entries(params);
  if (entries.length === 0) return targetUrl;

  try {
    const isRelative = targetUrl.startsWith('/');
    const base = isRelative ? 'https://gamealong.local' : undefined;
    const url = new URL(targetUrl, base);
    for (const [key, val] of entries) {
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, val);
      }
    }
    return isRelative ? `${url.pathname}${url.search}${url.hash}` : url.toString();
  } catch {
    return targetUrl;
  }
}
