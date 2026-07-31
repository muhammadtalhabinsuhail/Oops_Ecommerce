import { toast } from 'sonner';
import { ApiError, getToken } from './auth-api';

// Set this in a .env file at your project root: VITE_API_BASE_URL=https://localhost:7001/api
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7163/api';

export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T | null;
  errors: string[] | null;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  /** Show a toast automatically if the request fails. Default true. */
  showErrorToast?: boolean;
}

export interface ApiResult<T> {
  success: boolean;
  data: T | null;
  message: string;
}

/**
 * Thin fetch wrapper every page uses instead of calling fetch() directly.
 * - Always talks to the ApiResponse<T> envelope the backend returns.
 * - Surfaces backend error messages straight into a toast, so pages don't
 *   need their own try/catch + toast boilerplate.
 * - Still returns { success, message } so a page can show its own success
 *   toast (e.g. "Subscribed!") when it needs to.
 */
async function request<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  const { method = 'GET', body, showErrorToast = true } = options;

  try {






    //   res = await fetch(`${API_BASE_URL}${path}`, {
    //   method,
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${token}`,
    //   },
    //   body: body !== undefined ? JSON.stringify(body) : undefined,
    // });


  const token = getToken();
  if (!token) throw new ApiError('You are not signed in.');

  
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });


    if (res.status === 401) {
      const message = 'You are not authorized to perform this action. Please log in and try again.';

      if (showErrorToast) toast.error(message);

      return { success: false, data: null, message };
    }

    // Backend always returns JSON (even on 400/404/500) via ApiResponse<T>.
    const json: ApiResponse<T> = await res.json();

    if (!res.ok || !json.success) {
      const message = json.message || 'Something went wrong. Please try again.';
      if (showErrorToast) toast.error(message);
      return { success: false, data: null, message };
    }

    return { success: true, data: json.data, message: json.message || 'Success' };
  } catch (err) {
    console.log("ERR:", err);
    console.log("TYPE:", typeof err);
    if ((err as { status?: number }).status === 401) {
      const message = 'You are not authorized to perform this action. Please log in and try again.';
      if (showErrorToast) toast.error(message);
      return { success: false, data: null, message };
    }
    else {
      const message = 'Could not reach the server. Please check your connection and try again.';
      if (showErrorToast) toast.error(message);
      return { success: false, data: null, message };
    }
  }
}

export const api = {
  get: <T>(path: string, showErrorToast = true) => request<T>(path, { method: 'GET', showErrorToast }),
  post: <T>(path: string, body?: unknown, showErrorToast = true) =>
    request<T>(path, { method: 'POST', body, showErrorToast }),
  put: <T>(path: string, body?: unknown, showErrorToast = true) =>
    request<T>(path, { method: 'PUT', body, showErrorToast }),
  del: <T>(path: string, showErrorToast = true) => request<T>(path, { method: 'DELETE', showErrorToast }),
};


