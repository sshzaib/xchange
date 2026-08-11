import { UserProfile } from '../types/types';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
export const GOOGLE_AUTH_URL = `${API_BASE_URL}/api/v1/auth/google`;

const ACCESS_TOKEN_KEY = 'xchange.accessToken';
const REFRESH_TOKEN_KEY = 'xchange.refreshToken';

interface AccessTokenPayload {
  sub: number;
  email: string;
  role: string;
  exp: number;
}

function decodeJwt<T>(token: string): T | null {
  try {
    const payload = token.split('.')[1] ?? '';
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Trader';
  return local
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.slice(0, 1).toUpperCase() + part.slice(1))
    .join(' ');
}

function userFromAccessToken(accessToken: string): UserProfile | null {
  const payload = decodeJwt<AccessTokenPayload>(accessToken);
  if (!payload || payload.exp * 1000 < Date.now()) return null;

  const name = nameFromEmail(payload.email);
  return {
    id: String(payload.sub),
    name,
    email: payload.email,
    avatarUrl: `https://ui-avatars.com/api/?background=10b981&color=0f172a&bold=true&name=${encodeURIComponent(name)}`,
    balanceUsdt: 0,
    isLoggedIn: true,
  };
}

export function storeTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/** Reads accessToken/refreshToken off the current URL (Google OAuth callback redirect), if present. */
export function consumeAuthCallback(): UserProfile | null {
  const params = new URLSearchParams(window.location.search);
  const accessToken = params.get('accessToken');
  const refreshToken = params.get('refreshToken');
  if (!accessToken || !refreshToken) return null;

  window.history.replaceState({}, '', window.location.pathname);

  const user = userFromAccessToken(accessToken);
  if (!user) return null;

  storeTokens(accessToken, refreshToken);
  return user;
}

/** Restores a previously logged-in session from localStorage, if the access token hasn't expired. */
export function restoreSession(): UserProfile | null {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (!accessToken) return null;

  const user = userFromAccessToken(accessToken);
  if (!user) {
    clearTokens();
    return null;
  }
  return user;
}
