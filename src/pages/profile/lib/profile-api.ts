// API client for everything under /profile/* - pages for the currently logged-in
// customer. Split out from auth-api.ts on purpose: auth-api.ts proves who you are
// (login/register/forgot/reset), this file is what a signed-in customer does with
// their own account afterwards.
//
// Backend routes used here:
//   PUT    /api/auth/customer/profile          (EditProfile.tsx)
//   PUT    /api/auth/customer/change-password  (ChangePassword.tsx)
//   GET    /api/customer/dashboard             (Dashboard.tsx)
//   GET    /api/customer/address               (Addresses.tsx)
//   PUT    /api/customer/address               (Addresses.tsx)
//   DELETE /api/customer/address                (Addresses.tsx)
//   POST   /api/customer/avatar                (EditProfile.tsx)
import { authedRequest, authedUpload, AuthResult } from './auth-api';

// ---------- Edit profile / change password (AuthController) ----------

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface SimpleResult {
  success: boolean;
  message: string;
}

// ---------- Dashboard (CustomerController) ----------

export interface RecentOrder {
  id: number;
  status: string;
  totalAmount: number;
  itemCount: number;
  thumbnailUrl?: string | null;
  createdAt: string;
}

export interface DashboardSummary {
  fullName: string;
  email: string;
  avatarUrl?: string | null;
  memberSince: string;
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  reviewCount: number;
  tier?: { tierName: string; colorClass?: string | null } | null;
  recentOrders: RecentOrder[];
}

// ---------- Address (CustomerController) - ONE address per customer, see backend README ----------

export interface Address {
  id: number;
  label: string;
  addressType: 'home' | 'work' | 'other' | string;
  fullName: string;
  phone?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UpsertAddressPayload {
  label: string;
  addressType: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface CustomerResult<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const profileApi = {
  // EditProfile.tsx
  updateProfile: (payload: UpdateProfilePayload) =>
    authedRequest<AuthResult>('/auth/customer/profile', 'PUT', payload),

  uploadAvatar: (file: File) =>
    authedUpload<CustomerResult<{ avatarUrl: string }>>('/customer/avatar', file),

  // ChangePassword.tsx
  changePassword: (payload: ChangePasswordPayload) =>
    authedRequest<SimpleResult>('/auth/customer/change-password', 'PUT', payload),

  // Dashboard.tsx
  getDashboard: () => authedRequest<CustomerResult<DashboardSummary>>('/customer/dashboard', 'GET'),

  // Addresses.tsx
  getAddress: () => authedRequest<CustomerResult<Address | null>>('/customer/address', 'GET'),

  upsertAddress: (payload: UpsertAddressPayload) =>
    authedRequest<CustomerResult<Address>>('/customer/address', 'PUT', payload),

  deleteAddress: () => authedRequest<CustomerResult<null>>('/customer/address', 'DELETE'),
};
