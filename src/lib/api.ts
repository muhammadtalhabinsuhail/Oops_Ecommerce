import { toast } from 'sonner';

// .env
// VITE_API_BASE_URL=https://localhost:7001/api
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://localhost:7163/api';

export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T | null;
  errors: string[] | null;
}

export interface ApiResult<T> {
  success: boolean;
  data: T | null;
  message: string;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: HeadersInit;
  showErrorToast?: boolean;
}

async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResult<T>> {
  const {
    method = 'GET',
    body,
    headers = {},
    showErrorToast = true,
  } = options;

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const contentType = response.headers.get('content-type');

    if (!contentType?.includes('application/json')) {
      const message = 'Server returned an invalid response.';
      if (showErrorToast) toast.error(message);

      return {
        success: false,
        data: null,
        message,
      };
    }

    const json: ApiResponse<T> = await response.json();

    if (!response.ok || !json.success) {
      const message =
        json.message ||
        json.errors?.join(', ') ||
        'Something went wrong. Please try again.';

      if (showErrorToast) toast.error(message);

      return {
        success: false,
        data: null,
        message,
      };
    }

    return {
      success: true,
      data: json.data,
      message: json.message || 'Success',
    };
  } catch (error) {
    console.error('API Error:', error);

    const message =
      'Could not reach the server. Please check your connection and try again.';

    if (showErrorToast) toast.error(message);

    return {
      success: false,
      data: null,
      message,
    };
  }
}

export const api = {
  get: <T>(path: string, showErrorToast = true) =>
    request<T>(path, {
      method: 'GET',
      showErrorToast,
    }),

  post: <T>(
    path: string,
    body?: unknown,
    showErrorToast = true
  ) =>
    request<T>(path, {
      method: 'POST',
      body,
      showErrorToast,
    }),

  put: <T>(
    path: string,
    body?: unknown,
    showErrorToast = true
  ) =>
    request<T>(path, {
      method: 'PUT',
      body,
      showErrorToast,
    }),

  patch: <T>(
    path: string,
    body?: unknown,
    showErrorToast = true
  ) =>
    request<T>(path, {
      method: 'PATCH',
      body,
      showErrorToast,
    }),

  delete: <T>(path: string, showErrorToast = true) =>
    request<T>(path, {
      method: 'DELETE',
      showErrorToast,
    }),
};