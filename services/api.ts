import * as SecureStore from 'expo-secure-store';
import type {
  MusicProduct,
  SubscriptionTier,
  SiteContent,
  Library,
  BookingInquiry,
  CheckoutResponse,
  User,
} from '@/types';

// ── Configure this to your Replit deployment URL ──
const API_BASE = 'https://your-app.replit.app/api';

async function getSessionToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync('session_token');
  } catch {
    return null;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getSessionToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }

  return res.json();
}

// ── Public endpoints ──

export async function fetchMusicProducts(): Promise<MusicProduct[]> {
  return request('/music');
}

export async function fetchMusicProduct(id: number): Promise<MusicProduct> {
  return request(`/music/${id}`);
}

export async function fetchSubscriptionTiers(): Promise<SubscriptionTier[]> {
  return request('/subscription-tiers');
}

export async function fetchSiteContent(): Promise<SiteContent> {
  return request('/site-content');
}

// ── Auth ──

export async function fetchCurrentUser(): Promise<User | null> {
  try {
    return await request('/auth/user');
  } catch {
    return null;
  }
}

export async function saveSession(token: string): Promise<void> {
  await SecureStore.setItemAsync('session_token', token);
}

export async function clearSession(): Promise<void> {
  await SecureStore.deleteItemAsync('session_token');
}

// ── Authenticated endpoints ──

export async function fetchLibrary(): Promise<Library> {
  return request('/library');
}

// ── Checkout ──

export async function createPurchaseCheckout(data: {
  productId: number;
  email: string;
  phone: string;
  customAmount?: number;
}): Promise<CheckoutResponse> {
  return request('/checkout/purchase', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function createSubscriptionCheckout(data: {
  tierId: number;
  email: string;
  phone: string;
}): Promise<CheckoutResponse> {
  return request('/checkout/subscribe', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ── Booking ──

export async function submitBooking(data: BookingInquiry): Promise<{ success: boolean }> {
  return request('/booking', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ── Helpers ──

export function imageUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith('http')) return path;
  return `${API_BASE.replace('/api', '')}${path}`;
}

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}
