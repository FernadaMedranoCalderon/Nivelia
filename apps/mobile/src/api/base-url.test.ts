import { describe, expect, it } from 'vitest';
import { getHostname, resolveApiBaseUrl } from './base-url';

describe('resolveApiBaseUrl', () => {
  it('keeps an explicitly configured remote API URL', () => {
    expect(resolveApiBaseUrl('https://api.nivelia.example/api', ['192.168.1.20:8081'])).toBe('https://api.nivelia.example/api');
  });

  it('uses Expo Go LAN host when the configured URL points at localhost', () => {
    expect(resolveApiBaseUrl('http://localhost:3000/api', ['192.168.1.20:8081'])).toBe('http://192.168.1.20:3000/api');
  });

  it('uses Expo Go LAN host when no API URL is configured', () => {
    expect(resolveApiBaseUrl(undefined, ['exp://192.168.1.20:8081'])).toBe('http://192.168.1.20:3000/api');
  });

  it('keeps localhost when Expo only reports a loopback host', () => {
    expect(resolveApiBaseUrl('http://localhost:3000/api', ['localhost:8081'])).toBe('http://localhost:3000/api');
  });
});

describe('getHostname', () => {
  it('extracts hosts from Expo host URI formats', () => {
    expect(getHostname('192.168.1.20:8081')).toBe('192.168.1.20');
    expect(getHostname('exp://192.168.1.20:8081')).toBe('192.168.1.20');
  });
});
