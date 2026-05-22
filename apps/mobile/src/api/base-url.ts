const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';
const SCHEME_PATTERN = /^[a-z][a-z0-9+.-]*:\/\//i;

export function resolveApiBaseUrl(configuredUrl?: string, runtimeHostUris: Array<string | null | undefined> = []) {
  const baseUrl = configuredUrl?.trim() || DEFAULT_API_BASE_URL;

  if (!usesLoopbackHost(baseUrl)) {
    return baseUrl;
  }

  const devHost = runtimeHostUris.map(getHostname).find(isUsableRuntimeHost);
  if (!devHost) {
    return baseUrl;
  }

  try {
    const parsed = new URL(baseUrl);
    parsed.hostname = devHost;
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return baseUrl;
  }
}

export function getHostname(uri?: string | null) {
  if (!uri) return null;

  try {
    const normalizedUri = SCHEME_PATTERN.test(uri) ? uri : `http://${uri}`;
    return new URL(normalizedUri).hostname;
  } catch {
    return null;
  }
}

function usesLoopbackHost(url: string) {
  try {
    return isLoopbackHost(new URL(url).hostname);
  } catch {
    return false;
  }
}

function isUsableRuntimeHost(host: string | null): host is string {
  if (!host) return false;
  return !isLoopbackHost(host);
}

function isLoopbackHost(host: string) {
  const normalizedHost = host.toLowerCase().replace(/^\[|\]$/g, '');
  return normalizedHost === 'localhost' || normalizedHost === '127.0.0.1' || normalizedHost === '0.0.0.0' || normalizedHost === '::1';
}
