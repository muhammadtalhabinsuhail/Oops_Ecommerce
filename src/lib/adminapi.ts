// const BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://localhost:7163/api/admin';

// async function handle(res: Response) {
//   let body: any = null;
//   try { body = await res.json(); } catch { /* no body */ }
//   if (!res.ok) {
//     throw new Error(body?.message || `Request failed (${res.status})`);
//   }
//   return body;
// }

// // Mirrors the Postgres CHECK constraint "chk_products_badge" — keep in sync
// // with the backend's ProductBadges.Allowed set if the DB constraint changes.
// export const BADGE_OPTIONS: { value: string; label: string }[] = [
//   { value: '', label: 'No badge' },
//   { value: 'new', label: 'New' },
//   { value: 'hot', label: 'Hot' },
//   { value: 'sale', label: 'Sale' },
//   { value: 'best_seller', label: 'Best Seller' },
//   { value: 'trending', label: 'Trending' },
//   { value: 'limited', label: 'Limited' },
//   { value: 'top_seller', label: 'Top Seller' },
//   { value: 'best_value', label: 'Best Value' },
//   { value: 'just_in', label: 'Just In' },
// ];

// // ─── Categories ───────────────────────────────────────────────────────────
// export interface CategoryDto {
//   id: number;
//   parentId: number | null;
//   name: string;
//   slug: string;
//   icon: string | null;
//   color: string | null;
//   sortOrder: number;
//   isActive: boolean;
//   productCount: number;
//   createdAt: string;
//   updatedAt: string;
// }

// export const categoryApi = {
//   getAll: (): Promise<CategoryDto[]> => fetch(`${BASE_URL}/categories`).then(handle),

//   getById: (id: number): Promise<CategoryDto> => fetch(`${BASE_URL}/categories/${id}`).then(handle),

//   create: (form: FormData): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories`, { method: 'POST', body: form }).then(handle),

//   update: (id: number, form: FormData): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories/${id}`, { method: 'PUT', body: form }).then(handle),

//   toggleStatus: (id: number): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories/${id}/status`, { method: 'PATCH' }).then(handle),

//   remove: (id: number): Promise<{ message: string }> =>
//     fetch(`${BASE_URL}/categories/${id}`, { method: 'DELETE' }).then(handle),
// };

// // ─── Products ─────────────────────────────────────────────────────────────
// export interface ProductListItem {
//   id: number;
//   name: string;
//   sku: string;
//   brandName: string | null;
//   categoryName: string;
//   price: number;
//   originalPrice: number | null;
//   discountPct: number | null;
//   stock: number;
//   rating: number;
//   badge: string | null;
//   status: string;
//   imageUrl: string | null;
// }

// export interface PagedResult<T> {
//   items: T[];
//   totalCount: number;
//   page: number;
//   pageSize: number;
//   totalPages: number;
// }

// export interface ProductDetail {
//   id: number;
//   name: string;
//   slug: string;
//   sku: string;
//   description: string | null;
//   price: number;
//   originalPrice: number | null;
//   discountPct: number | null;
//   badge: string | null;
//   rating: number;
//   reviewCount: number;
//   status: string;
//   categoryId: number;
//   categoryName: string;
//   brandId: number | null;
//   brandName: string | null;
//   stock: number;
//   lowStockThreshold: number;
//   imageUrl: string | null;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface BrandDto {
//   id: number;
//   name: string;
// }

// export const productApi = {
//   getAll: (params: { search?: string; category?: string; page?: number; pageSize?: number }): Promise<PagedResult<ProductListItem>> => {
//     const q = new URLSearchParams();
//     if (params.search) q.set('search', params.search);
//     if (params.category) q.set('category', params.category);
//     q.set('page', String(params.page ?? 1));
//     q.set('pageSize', String(params.pageSize ?? 10));
//     return fetch(`${BASE_URL}/products?${q.toString()}`).then(handle);
//   },

//   getById: (id: number): Promise<ProductDetail> => fetch(`${BASE_URL}/products/${id}`).then(handle),

//   getBrands: (): Promise<BrandDto[]> => fetch(`${BASE_URL}/products/brands`).then(handle),

//   create: (form: FormData): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products`, { method: 'POST', body: form }).then(handle),

//   update: (id: number, form: FormData): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products/${id}`, { method: 'PUT', body: form }).then(handle),

//   updateStock: (id: number, stock: number, note?: string): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products/${id}/stock`, {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ stock, note }),
//     }).then(handle),

//   remove: (id: number): Promise<{ message: string }> =>
//     fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' }).then(handle),
// };

// // ─── Inventory ────────────────────────────────────────────────────────────
// export interface InventoryItem {
//   id: number;           // productId
//   name: string;
//   sku: string;
//   imageUrl: string | null;
//   brandName: string | null;
//   categoryName: string;
//   stock: number;
//   minStock: number;
// }

// export interface InventoryLog {
//   id: number;
//   changeType: 'increase' | 'decrease' | 'update' | 'initial' | 'order_deduct' | 'order_cancel_restore';
//   quantityBefore: number;
//   quantityDelta: number;
//   quantityAfter: number;
//   note: string | null;
//   adminName: string | null;
//   createdAt: string;
// }

// export const inventoryApi = {
//   getAll: (): Promise<InventoryItem[]> => fetch(`${BASE_URL}/inventory`).then(handle),

//   getHistory: (productId: number): Promise<InventoryLog[]> =>
//     fetch(`${BASE_URL}/inventory/${productId}/history`).then(handle),

//   // Reuses the same PATCH endpoint as the Products page — the Inventory page just
//   // computes the resulting absolute stock value client-side before calling it.
//   adjustStock: (productId: number, newStock: number, note?: string) =>
//     fetch(`${BASE_URL}/products/${productId}/stock`, {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ stock: newStock, note }),
//     }).then(handle),
// };

// // ─── Orders ─────────────────────────────────────────────────────────────
// // Mirrors OrdersController.cs / OrderDtos.cs on the backend.
// export interface OrderListItem {
//   id: string;            // e.g. "SZ-00312"
//   customer: string;
//   email: string;
//   total: number;
//   items: number;
//   status: string;        // "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled"
//   payment: string;
//   date: string;
//   img: string;
//   address: string;
// }

// export interface OrderAddress {
//   line1: string;
//   line2: string | null;
//   city: string;
//   state: string;
//   zip: string;
//   country: string;
// }

// export interface OrderItemDetail {
//   id: number;
//   productId: number | null;
//   name: string;
//   brand: string | null;
//   price: number;
//   qty: number;
//   image: string;
//   sku: string;
// }

// export interface OrderTimelineStep {
//   status: string;
//   time: string;
//   done: boolean;
// }

// export interface OrderDetail {
//   id: string;
//   customer: string;
//   email: string;
//   phone: string;
//   total: number;
//   subtotal: number;
//   shipping: number;
//   tax: number;
//   discount: number;
//   status: string;
//   payment: string;
//   paymentStatus: string;
//   date: string;
//   customerNote: string | null;
//   address: OrderAddress;
//   items: OrderItemDetail[];
//   timeline: OrderTimelineStep[];
// }

// export const orderApi = {
//   getAll: (params: { search?: string; status?: string; page?: number; pageSize?: number }): Promise<PagedResult<OrderListItem>> => {
//     const q = new URLSearchParams();
//     if (params.search) q.set('search', params.search);
//     if (params.status && params.status !== 'All') q.set('status', params.status);
//     q.set('page', String(params.page ?? 1));
//     q.set('pageSize', String(params.pageSize ?? 8));
//     return fetch(`${BASE_URL}/orders?${q.toString()}`).then(handle);
//   },

//   getById: (id: string): Promise<OrderDetail> => fetch(`${BASE_URL}/orders/${id}`).then(handle),

//   updateStatus: (id: string, status: string, note?: string): Promise<OrderDetail> =>
//     fetch(`${BASE_URL}/orders/${id}/status`, {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ status: status.toLowerCase(), note }),
//     }).then(handle),
// };


// export interface DailyPoint { hour: string; revenue: number; orders: number }
// export interface WeeklyPoint { day: string; revenue: number; orders: number; avgOrder: number }
// export interface InventoryRow { category: string; total: number; inStock: number; lowStock: number; outOfStock: number; value: number }
// export interface ReportsPage { daily: DailyPoint[]; weekly: WeeklyPoint[]; inventory: InventoryRow[] }

// export class ReportsApiError extends Error {
//   constructor(message: string, public status: number) {
//     super(message);
//   }
// }

// function getToken(): string | null {
//   if (typeof window === 'undefined') return null;
//   return localStorage.getItem('shopzone_admin_token');
// }

// export async function getReportsPage(): Promise<ReportsPage> {
//   const token = getToken();
//   const res = await fetch(`${BASE_URL}/reports/page`, {
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     },
//   });

//   const body = await res.json().catch(() => ({ success: false, message: 'Invalid server response', data: null }));

//   if (!res.ok || !body.success) {
//     throw new ReportsApiError(body.message || `Request failed (${res.status})`, res.status);
//   }
//   return body.data as ReportsPage;
// }


// // Shared client for talking to the ASP.NET Core AdminController.
// // Set NEXT_PUBLIC_API_URL in your .env.local, e.g:
// // NEXT_PUBLIC_API_URL=https://localhost:5001/api/admin

// // This project runs on Vite, not Next.js — env vars are exposed via import.meta.env
// // and must be prefixed with VITE_ (not NEXT_PUBLIC_) to be available in the browser.
// // Set VITE_API_URL in a .env / .env.local file at your project root, e.g:
// // VITE_API_URL=https://localhost:5001/api/admin

// const BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://localhost:7163/api/admin';

// async function handle(res: Response) {
//   let body: any = null;
//   try { body = await res.json(); } catch { /* no body */ }
//   if (!res.ok) {
//     throw new Error(body?.message || `Request failed (${res.status})`);
//   }
//   return body;
// }

// // Mirrors the Postgres CHECK constraint "chk_products_badge" — keep in sync
// // with the backend's ProductBadges.Allowed set if the DB constraint changes.
// export const BADGE_OPTIONS: { value: string; label: string }[] = [
//   { value: '', label: 'No badge' },
//   { value: 'new', label: 'New' },
//   { value: 'hot', label: 'Hot' },
//   { value: 'sale', label: 'Sale' },
//   { value: 'best_seller', label: 'Best Seller' },
//   { value: 'trending', label: 'Trending' },
//   { value: 'limited', label: 'Limited' },
//   { value: 'top_seller', label: 'Top Seller' },
//   { value: 'best_value', label: 'Best Value' },
//   { value: 'just_in', label: 'Just In' },
// ];

// // ─── Categories ───────────────────────────────────────────────────────────
// export interface CategoryDto {
//   id: number;
//   parentId: number | null;
//   name: string;
//   slug: string;
//   icon: string | null;
//   color: string | null;
//   sortOrder: number;
//   isActive: boolean;
//   productCount: number;
//   createdAt: string;
//   updatedAt: string;
// }

// export const categoryApi = {
//   getAll: (): Promise<CategoryDto[]> => fetch(`${BASE_URL}/categories`).then(handle),

//   getById: (id: number): Promise<CategoryDto> => fetch(`${BASE_URL}/categories/${id}`).then(handle),

//   create: (form: FormData): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories`, { method: 'POST', body: form }).then(handle),

//   update: (id: number, form: FormData): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories/${id}`, { method: 'PUT', body: form }).then(handle),

//   toggleStatus: (id: number): Promise<CategoryDto> =>
//     fetch(`${BASE_URL}/categories/${id}/status`, { method: 'PATCH' }).then(handle),

//   remove: (id: number): Promise<{ message: string }> =>
//     fetch(`${BASE_URL}/categories/${id}`, { method: 'DELETE' }).then(handle),
// };

// // ─── Products ─────────────────────────────────────────────────────────────
// export interface ProductListItem {
//   id: number;
//   name: string;
//   sku: string;
//   brandName: string | null;
//   categoryName: string;
//   price: number;
//   originalPrice: number | null;
//   discountPct: number | null;
//   stock: number;
//   rating: number;
//   badge: string | null;
//   status: string;
//   imageUrl: string | null;
// }

// export interface PagedResult<T> {
//   items: T[];
//   totalCount: number;
//   page: number;
//   pageSize: number;
//   totalPages: number;
// }

// export interface ProductDetail {
//   id: number;
//   name: string;
//   slug: string;
//   sku: string;
//   description: string | null;
//   price: number;
//   originalPrice: number | null;
//   discountPct: number | null;
//   badge: string | null;
//   rating: number;
//   reviewCount: number;
//   status: string;
//   categoryId: number;
//   categoryName: string;
//   brandId: number | null;
//   brandName: string | null;
//   stock: number;
//   lowStockThreshold: number;
//   imageUrl: string | null;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface BrandDto {
//   id: number;
//   name: string;
// }

// export const productApi = {
//   getAll: (params: { search?: string; category?: string; page?: number; pageSize?: number }): Promise<PagedResult<ProductListItem>> => {
//     const q = new URLSearchParams();
//     if (params.search) q.set('search', params.search);
//     if (params.category) q.set('category', params.category);
//     q.set('page', String(params.page ?? 1));
//     q.set('pageSize', String(params.pageSize ?? 10));
//     return fetch(`${BASE_URL}/products?${q.toString()}`).then(handle);
//   },

//   getById: (id: number): Promise<ProductDetail> => fetch(`${BASE_URL}/products/${id}`).then(handle),

//   getBrands: (): Promise<BrandDto[]> => fetch(`${BASE_URL}/products/brands`).then(handle),

//   create: (form: FormData): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products`, { method: 'POST', body: form }).then(handle),

//   update: (id: number, form: FormData): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products/${id}`, { method: 'PUT', body: form }).then(handle),

//   updateStock: (id: number, stock: number, note?: string): Promise<ProductDetail> =>
//     fetch(`${BASE_URL}/products/${id}/stock`, {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ stock, note }),
//     }).then(handle),

//   remove: (id: number): Promise<{ message: string }> =>
//     fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' }).then(handle),
// };

// // ─── Inventory ────────────────────────────────────────────────────────────
// export interface InventoryItem {
//   id: number;           // productId
//   name: string;
//   sku: string;
//   imageUrl: string | null;
//   brandName: string | null;
//   categoryName: string;
//   stock: number;
//   minStock: number;
// }

// export interface InventoryLog {
//   id: number;
//   changeType: 'increase' | 'decrease' | 'update' | 'initial' | 'order_deduct' | 'order_cancel_restore';
//   quantityBefore: number;
//   quantityDelta: number;
//   quantityAfter: number;
//   note: string | null;
//   adminName: string | null;
//   createdAt: string;
// }

// export const inventoryApi = {
//   getAll: (): Promise<InventoryItem[]> => fetch(`${BASE_URL}/inventory`).then(handle),

//   getHistory: (productId: number): Promise<InventoryLog[]> =>
//     fetch(`${BASE_URL}/inventory/${productId}/history`).then(handle),

//   // Reuses the same PATCH endpoint as the Products page — the Inventory page just
//   // computes the resulting absolute stock value client-side before calling it.
//   adjustStock: (productId: number, newStock: number, note?: string) =>
//     fetch(`${BASE_URL}/products/${productId}/stock`, {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ stock: newStock, note }),
//     }).then(handle),
// };

// Shared client for talking to the ASP.NET Core AdminController.
// Set NEXT_PUBLIC_API_URL in your .env.local, e.g:
// NEXT_PUBLIC_API_URL=https://localhost:5001/api/admin

// This project runs on Vite, not Next.js — env vars are exposed via import.meta.env
// and must be prefixed with VITE_ (not NEXT_PUBLIC_) to be available in the browser.
// Set VITE_API_URL in a .env / .env.local file at your project root, e.g:
// VITE_API_URL=https://localhost:5001/api/admin

// const BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://localhost:7163/api/admin';


const BASE_URL =
  import.meta.env.VITE_API_BASE_URL_ADMIN || 'https://localhost:7163/api/admin';


async function handle(res: Response) {
  let body: any = null;
  try { body = await res.json(); } catch { /* no body */ }
  if (!res.ok) {
    throw new Error(body?.message || `Request failed (${res.status})`);
  }
  return body;
}

// Mirrors the Postgres CHECK constraint "chk_products_badge" — keep in sync
// with the backend's ProductBadges.Allowed set if the DB constraint changes.
export const BADGE_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'No badge' },
  { value: 'new', label: 'New' },
  { value: 'hot', label: 'Hot' },
  { value: 'sale', label: 'Sale' },
  { value: 'best_seller', label: 'Best Seller' },
  { value: 'trending', label: 'Trending' },
  { value: 'limited', label: 'Limited' },
  { value: 'top_seller', label: 'Top Seller' },
  { value: 'best_value', label: 'Best Value' },
  { value: 'just_in', label: 'Just In' },
];

// ─── Categories ───────────────────────────────────────────────────────────
export interface CategoryDto {
  id: number;
  parentId: number | null;
  name: string;
  slug: string;
  icon: string | null;
  color: string | null;
  sortOrder: number;
  isActive: boolean;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export const categoryApi = {
  getAll: (): Promise<CategoryDto[]> => fetch(`${BASE_URL}/categories`).then(handle),

  getById: (id: number): Promise<CategoryDto> => fetch(`${BASE_URL}/categories/${id}`).then(handle),

  create: (form: FormData): Promise<CategoryDto> =>
    fetch(`${BASE_URL}/categories`, { method: 'POST', body: form }).then(handle),

  update: (id: number, form: FormData): Promise<CategoryDto> =>
    fetch(`${BASE_URL}/categories/${id}`, { method: 'PUT', body: form }).then(handle),

  toggleStatus: (id: number): Promise<CategoryDto> =>
    fetch(`${BASE_URL}/categories/${id}/status`, { method: 'PATCH' }).then(handle),

  remove: (id: number): Promise<{ message: string }> =>
    fetch(`${BASE_URL}/categories/${id}`, { method: 'DELETE' }).then(handle),
};

// ─── Products ─────────────────────────────────────────────────────────────
export interface ProductListItem {
  id: number;
  name: string;
  sku: string;
  brandName: string | null;
  categoryName: string;
  price: number;
  originalPrice: number | null;
  discountPct: number | null;
  stock: number;
  rating: number;
  badge: string | null;
  status: string;
  imageUrl: string | null;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ProductDetail {
  id: number;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  price: number;
  originalPrice: number | null;
  discountPct: number | null;
  badge: string | null;
  rating: number;
  reviewCount: number;
  status: string;
  categoryId: number;
  categoryName: string;
  brandId: number | null;
  brandName: string | null;
  stock: number;
  lowStockThreshold: number;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BrandDto {
  id: number;
  name: string;
}

export const productApi = {
  getAll: (params: { search?: string; category?: string; page?: number; pageSize?: number }): Promise<PagedResult<ProductListItem>> => {
    const q = new URLSearchParams();
    if (params.search) q.set('search', params.search);
    if (params.category) q.set('category', params.category);
    q.set('page', String(params.page ?? 1));
    q.set('pageSize', String(params.pageSize ?? 10));
    return fetch(`${BASE_URL}/products?${q.toString()}`).then(handle);
  },

  getById: (id: number): Promise<ProductDetail> => fetch(`${BASE_URL}/products/${id}`).then(handle),

  getBrands: (): Promise<BrandDto[]> => fetch(`${BASE_URL}/products/brands`).then(handle),

  create: (form: FormData): Promise<ProductDetail> =>
    fetch(`${BASE_URL}/products`, { method: 'POST', body: form }).then(handle),

  update: (id: number, form: FormData): Promise<ProductDetail> =>
    fetch(`${BASE_URL}/products/${id}`, { method: 'PUT', body: form }).then(handle),

  updateStock: (id: number, stock: number, note?: string): Promise<ProductDetail> =>
    fetch(`${BASE_URL}/products/${id}/stock`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock, note }),
    }).then(handle),

  remove: (id: number): Promise<{ message: string }> =>
    fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' }).then(handle),
};

// ─── Inventory ────────────────────────────────────────────────────────────
export interface InventoryItem {
  id: number;           // productId
  name: string;
  sku: string;
  imageUrl: string | null;
  brandName: string | null;
  categoryName: string;
  stock: number;
  minStock: number;
}

export interface InventoryLog {
  id: number;
  changeType: 'increase' | 'decrease' | 'update' | 'initial' | 'order_deduct' | 'order_cancel_restore';
  quantityBefore: number;
  quantityDelta: number;
  quantityAfter: number;
  note: string | null;
  adminName: string | null;
  createdAt: string;
}

export const inventoryApi = {
  getAll: (): Promise<InventoryItem[]> => fetch(`${BASE_URL}/inventory`).then(handle),

  getHistory: (productId: number): Promise<InventoryLog[]> =>
    fetch(`${BASE_URL}/inventory/${productId}/history`).then(handle),

  // Reuses the same PATCH endpoint as the Products page — the Inventory page just
  // computes the resulting absolute stock value client-side before calling it.
  adjustStock: (productId: number, newStock: number, note?: string) =>
    fetch(`${BASE_URL}/products/${productId}/stock`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock: newStock, note }),
    }).then(handle),
};

// ─── Orders ─────────────────────────────────────────────────────────────
// Mirrors OrdersController.cs / OrderDtos.cs on the backend.
export interface OrderListItem {
  id: string;            // e.g. "SZ-00312"
  customer: string;
  email: string;
  total: number;
  items: number;
  status: string;        // "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled"
  payment: string;
  date: string;
  img: string;
  address: string;
}

export interface OrderAddress {
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface OrderItemDetail {
  id: number;
  productId: number | null;
  name: string;
  brand: string | null;
  price: number;
  qty: number;
  image: string;
  sku: string;
}

export interface OrderTimelineStep {
  status: string;
  time: string;
  done: boolean;
}

export interface OrderDetail {
  id: string;
  customer: string;
  email: string;
  phone: string;
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  status: string;
  payment: string;
  paymentStatus: string;
  date: string;
  customerNote: string | null;
  address: OrderAddress;
  items: OrderItemDetail[];
  timeline: OrderTimelineStep[];
}

export const orderApi = {
  getAll: (params: { search?: string; status?: string; page?: number; pageSize?: number }): Promise<PagedResult<OrderListItem>> => {
    const q = new URLSearchParams();
    if (params.search) q.set('search', params.search);
    if (params.status && params.status !== 'All') q.set('status', params.status);
    q.set('page', String(params.page ?? 1));
    q.set('pageSize', String(params.pageSize ?? 8));
    return fetch(`${BASE_URL}/orders?${q.toString()}`).then(handle);
  },

  getById: (id: string): Promise<OrderDetail> => fetch(`${BASE_URL}/orders/${id}`).then(handle),

  updateStatus: (id: string, status: string, note?: string): Promise<OrderDetail> =>
    fetch(`${BASE_URL}/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: status.toLowerCase(), note }),
    }).then(handle),
};


export interface DailyPoint { hour: string; revenue: number; orders: number }
export interface WeeklyPoint { day: string; revenue: number; orders: number; avgOrder: number }
export interface InventoryRow { category: string; total: number; inStock: number; lowStock: number; outOfStock: number; value: number }
export interface ReportsPage { daily: DailyPoint[]; weekly: WeeklyPoint[]; inventory: InventoryRow[] }

export class ReportsApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('shopzone_admin_token');
}

export async function getReportsPage(): Promise<ReportsPage> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}/reports/page`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const body = await res.json().catch(() => ({ success: false, message: 'Invalid server response', data: null }));

  if (!res.ok || !body.success) {
    throw new ReportsApiError(body.message || `Request failed (${res.status})`, res.status);
  }
  return body.data as ReportsPage;
}

// ─── Customers ────────────────────────────────────────────────────────────
// Mirrors CustomerDtos.cs / ICustomerService.cs / CustomerService.cs on the backend.
// Feeds Customers.tsx (list) and CustomerDetail.tsx (profile).
export interface CustomerListItem {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  status: string;        // "Active" | "Inactive" | "Banned"
  joined: string;
  orders: number;
  spent: number;
  tier: string | null;   // "Silver" | "Gold" | "Platinum" | null
}
 
export interface RecentOrder {
  id: string;            // formatted order code, e.g. "SZ-00312"
  date: string;
  status: string;
  total: number;
  items: number;
}
 
export interface CustomerDetail extends CustomerListItem {
  address: string | null;
  wishlist: number;
  reviews: number;
  recentOrders: RecentOrder[];
}
 
export const customerApi = {
  getAll: (params: { search?: string; status?: string; page?: number; pageSize?: number }): Promise<PagedResult<CustomerListItem>> => {
    const q = new URLSearchParams();
    if (params.search) q.set('search', params.search);
    if (params.status && params.status !== 'All') q.set('status', params.status);
    q.set('page', String(params.page ?? 1));
    q.set('pageSize', String(params.pageSize ?? 10));
    return fetch(`${BASE_URL}/customers?${q.toString()}`).then(handle);
  },
 
  getById: (id: number): Promise<CustomerDetail> =>
    fetch(`${BASE_URL}/customers/${id}`).then(handle),
};
// ─── Notifications ──────────────────────────────────────────────────────────
// Mirrors NotificationDtos.cs / INotificationService.cs / NotificationService.cs on the backend.
// Feeds Notifications.tsx (list) and AdminLayout.tsx (sidebar badge + header bell).

export type NotificationType = 'order' | 'inventory' | 'customer' | 'system' | 'report';

export interface AdminNotification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  referenceType: string | null;
  referenceId: number | null;
  createdAt: string;   // ISO timestamp
  isRead: boolean;
}



export interface NotificationListResponse {
  items: AdminNotification[];
  unreadCount: number;
  totalCount: number;
}

// Same auth pattern as getReportsPage() above — attaches the admin's bearer
// token so the backend can resolve which notifications are unread for them.
function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const notificationApi = {
  getAll: (filter: 'all' | 'unread' | NotificationType = 'all'): Promise<NotificationListResponse> =>
    fetch(`${BASE_URL}/notifications?filter=${filter}`, { headers: authHeaders() }).then(handle),

  getUnreadCount: (): Promise<number> =>
    fetch(`${BASE_URL}/notifications/unread-count`, { headers: authHeaders() }).then(handle),

  markRead: (id: number): Promise<void> =>
    fetch(`${BASE_URL}/notifications/${id}/read`, { method: 'PUT', headers: authHeaders() }).then(handle),

  markAllRead: (): Promise<void> =>
    fetch(`${BASE_URL}/notifications/read-all`, { method: 'PUT', headers: authHeaders() }).then(handle),
};

// Standalone exports too, so the two component names you already have keep working as-is.
export const fetchNotifications = notificationApi.getAll;
export const fetchUnreadNotificationCount = notificationApi.getUnreadCount;
export const markNotificationRead = notificationApi.markRead;
export const markAllNotificationsRead = notificationApi.markAllRead;


export const dashboardApi = {
  get: (): Promise<any> =>
    fetch(`${BASE_URL}/dashboard`, { headers: authHeaders() }).then(handle),
};