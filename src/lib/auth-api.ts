// // Shared auth API client used by both the customer and admin Next.js apps.
// // Set NEXT_PUBLIC_API_URL in each app's .env.local, e.g.:
// //   NEXT_PUBLIC_API_URL=https://localhost:7000/api


// declare const process: { env: Record<string, string | undefined> } | undefined;

// // const BASE_URL =
// //   (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_API_URL) 

// const API_BASE_URL = (import.meta as any).env?.NEXT_PUBLIC_API_URL || 'https://localhost:7163/api';



// export interface AuthUser {
//   id: number;
//   fullName: string;
//   email: string;
//   phone?: string | null;
//   accountType: 'Customer' | 'Admin';
//   status: string;
//   createdAt: string;
// }

// export interface AuthResult {
//   success: boolean;
//   message: string;
//   token?: string;
//   data?: AuthUser;
// }

// class ApiError extends Error {}

// async function postJson<T>(path: string, body: unknown): Promise<T> {
//   let res: Response;
//   try {
//     res = await fetch(`${API_BASE_URL}${path}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(body),
//     });
//   } catch {
//     throw new ApiError('Could not reach the server. Please try again.');
//   }

//   const data = await res.json().catch(() => null);
//   if (!res.ok) {
//     throw new ApiError(data?.message || 'Something went wrong. Please try again.');
//   }
//   return data as T;
// }

// export const authApi = {
//   registerCustomer: (payload: {
//     firstName: string;
//     lastName: string;
//     email: string;
//     phone: string;
//     password: string;
//     confirmPassword: string;
//   }) => postJson<AuthResult>('/auth/customer/register', payload),

//   loginCustomer: (payload: { email: string; password: string }) =>
//     postJson<AuthResult>('/auth/customer/login', payload),

//   loginAdmin: (payload: { email: string; password: string }) =>
//     postJson<AuthResult>('/auth/admin/login', payload),

//   forgotPassword: (email: string, accountType: 'Customer' | 'Admin') =>
//     postJson<AuthResult>('/auth/forgot-password', { email, accountType }),

//   resetPassword: (payload: {
//     accountType: 'Customer' | 'Admin';
//     token: string;
//     email: string;
//     newPassword: string;
//     confirmPassword: string;
//   }) => postJson<AuthResult>('/auth/reset-password', payload),
// };

// const TOKEN_KEY = 'shopzone_token';
// const USER_KEY = 'shopzone_user';

// export function saveSession(token: string, user: AuthUser) {
//   localStorage.setItem(TOKEN_KEY, token);
//   localStorage.setItem(USER_KEY, JSON.stringify(user));
// }

// export function getToken(): string | null {
//   if (typeof window === 'undefined') return null;
//   return localStorage.getItem(TOKEN_KEY);
// }

// export function getStoredUser(): AuthUser | null {
//   if (typeof window === 'undefined') return null;
//   const raw = localStorage.getItem(USER_KEY);
//   return raw ? JSON.parse(raw) : null;
// }

// export function clearSession() {
//   localStorage.removeItem(TOKEN_KEY);
//   localStorage.removeItem(USER_KEY);
// }

// export function isApiError(err: unknown): err is Error {
//   return err instanceof Error;
// }




// Shared auth API client used by both Customer and Admin apps.
//
// Vite .env:
// VITE_API_BASE_URL=https://localhost:7163/api

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://localhost:7163/api';

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  phone?: string |null;
  avatarUrl?: string | null;
  accountType: 'Customer' | 'Admin';
  status: string;
  createdAt: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
  token?: string;
  data?: AuthUser;
}

export class ApiError extends Error {}

// -----------------------------------------------------------------------------
// Asset URLs
// -----------------------------------------------------------------------------

export function resolveAssetUrl(path?: string | null): string | undefined {
  if (!path) return undefined;

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const origin = API_BASE_URL.replace(/\/api\/?$/, '');

  return `${origin}${path}`;
}

// -----------------------------------------------------------------------------
// Base JSON POST
// -----------------------------------------------------------------------------

async function postJson<T>(path: string, body: unknown): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Could not reach the server. Please try again.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'Something went wrong. Please try again.'
    );
  }

  return data as T;
}

// -----------------------------------------------------------------------------
// Authenticated JSON Requests
// -----------------------------------------------------------------------------

export async function authedRequest<T>(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  body?: unknown
): Promise<T> {
  const token = getToken();

  if (!token) {
    throw new ApiError('You are not signed in.');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Could not reach the server. Please try again.');
  }

  if (response.status === 401) {
    clearSession();
    throw new ApiError('Your session has expired. Please sign in again.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'Something went wrong. Please try again.'
    );
  }

  return data as T;
}

// -----------------------------------------------------------------------------
// Multipart Upload
// -----------------------------------------------------------------------------

export async function authedUpload<T>(
  path: string,
  file: File
): Promise<T> {
  const token = getToken();

  if (!token) {
    throw new ApiError('You are not signed in.');
  }

  const form = new FormData();
  form.append('file', file);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });
  } catch {
    throw new ApiError('Could not reach the server. Please try again.');
  }

  if (response.status === 401) {
    clearSession();
    throw new ApiError('Your session has expired. Please sign in again.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'Something went wrong. Please try again.'
    );
  }

  return data as T;
}

// -----------------------------------------------------------------------------
// Authentication API
// -----------------------------------------------------------------------------

export const authApi = {
  registerCustomer: (payload: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }) =>
    postJson<AuthResult>('/auth/customer/register', payload),

  loginCustomer: (payload: {
    email: string;
    password: string;
  }) =>
    postJson<AuthResult>('/auth/customer/login', payload),

  loginAdmin: (payload: {
    email: string;
    password: string;
  }) =>
    postJson<AuthResult>('/auth/admin/login', payload),

  forgotPassword: (
    email: string,
    accountType: 'Customer' | 'Admin'
  ) =>
    postJson<AuthResult>('/auth/forgot-password', {
      email,
      accountType,
    }),

  resetPassword: (payload: {
    accountType: 'Customer' | 'Admin';
    token: string;
    email: string;
    newPassword: string;
    confirmPassword: string;
  }) =>
    postJson<AuthResult>('/auth/reset-password', payload),

  me: () =>
    authedRequest<AuthResult>('/auth/me', 'GET'),

  logout: () =>
    authedRequest<{
      success: boolean;
      message: string;
    }>('/auth/logout', 'POST'),
};

// -----------------------------------------------------------------------------
// Local Storage Session
// -----------------------------------------------------------------------------

const TOKEN_KEY = 'shopzone_token';
const USER_KEY = 'shopzone_user';

export function saveSession(
  token: string,
  user: AuthUser
) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;

  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;

  const raw = localStorage.getItem(USER_KEY);

  return raw ? JSON.parse(raw) : null;
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isApiError(err: unknown): err is Error {
  return err instanceof Error;
}