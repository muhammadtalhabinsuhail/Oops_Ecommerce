import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'wouter';

/**
 * AccessGate
 * ──────────
 * There is no Next.js-style server middleware here (this is a Vite SPA — see
 * package.json, no "next" dependency, no server entry). So this can't intercept
 * a request before it reaches the browser the way a real proxy/middleware would.
 * What it CAN do — and does — is sit above your router and refuse to render any
 * page except /admin/login until it finds a valid super_admin session, kicking
 * everyone else to /admin/login on every route change.
 *
 * IMPORTANT SECURITY NOTE:
 * This only gates what renders in the browser. Anyone can open devtools and set
 * localStorage.shopzone_user themselves. This is a UX guard, not access control.
 * Real enforcement has to happen on the backend: every admin API call must
 * require a valid JWT with the super_admin role (the same way CustomerController
 * uses [Authorize(Roles = "Customer")] — you need an equivalent
 * [Authorize(Roles = "super_admin")] on your admin controllers). This component
 * just keeps unauthorized users from seeing admin screens; it does not — and
 * cannot — protect the data those screens fetch.
 */

const STORAGE_KEY = 'shopzone_user';

// Paths reachable by anyone, logged in or not.
const PUBLIC_PATHS = ['/admin/login'];

// ── ALTERNATE SCOPING (storefront public, only /admin/* protected) ──────────
// If you want customers to freely browse Home/Products/Cart/Checkout/Profile,
// and only lock down the admin panel, replace isPublicPath() below with:
//
//   function isPublicPath(path: string): boolean {
//     if (!path.startsWith('/admin')) return true;       // storefront: always public
//     return PUBLIC_PATHS.some(p => path === p);          // admin: only /admin/login is public
//   }
// ──────────────────────────────────────────────────────────────────────────

interface ShopzoneUser {
  adminRole?: string;
  [key: string]: unknown;
}

function readShopzoneUser(): ShopzoneUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ShopzoneUser;
  } catch {
    // Malformed/tampered value — treat as logged out rather than crashing the app.
    return null;
  }
}

function isSuperAdmin(): boolean {
  const user = readShopzoneUser();
  return !!user && user.adminRole === 'super_admin';
}

function isPublicPath(path: string): boolean {
  return PUBLIC_PATHS.some(p => path === p || path.startsWith(`${p}/`));
}

export default function AccessGate({ children }: { children: ReactNode }) {
  const [location, navigate] = useLocation();
  const [ready, setReady] = useState(false);

  // Re-check on every route change.
  useEffect(() => {
    if (isPublicPath(location)) {
      setReady(true);
      return;
    }

    if (!isSuperAdmin()) {
      navigate('/admin/login', { replace: true });
      return; // don't flash protected content while redirecting
    }

    setReady(true);
  }, [location, navigate]);

  // Also react if shopzone_user changes in another tab (e.g. they log out elsewhere).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      if (!isPublicPath(location) && !isSuperAdmin()) {
        navigate('/admin/login', { replace: true });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [location, navigate]);

  // Nothing rendered while we decide — avoids a flash of protected content
  // right before the redirect kicks in.
  if (!ready) return null;

  return <>{children}</>;
}