// import { useState, useEffect } from 'react';
// import { Link, useLocation } from 'wouter';
// import {
//   LayoutDashboard, Package, Warehouse, ShoppingCart, Users,
//   Tag, BarChart3, Bell, User, LogOut, Menu, X, ChevronRight,
//   Settings, AlertTriangle
// } from 'lucide-react';

// const NAV_ITEMS = [
//   { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
//   { href: '/admin/products', label: 'Products', icon: Package },
//   { href: '/admin/inventory', label: 'Inventory', icon: Warehouse },
//   { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
//   { href: '/admin/customers', label: 'Customers', icon: Users },
//   { href: '/admin/categories', label: 'Categories', icon: Tag },
//   { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
//   { href: '/admin/notifications', label: 'Notifications', icon: Bell },
// ];

// const PROFILE_ITEMS = [
//   { href: '/admin/profile', label: 'Profile', icon: User },
// ];

// const MOCK_ADMIN = {
//   name: 'Sarah Admin',
//   email: 'admin@shopzone.com',
//   avatar: 'https://i.pravatar.cc/80?u=admin-sarah',
//   role: 'Store Manager',
// };

// interface AdminLayoutProps {
//   children: React.ReactNode;
//   title: string;
// }

// export default function AdminLayout({ children, title }: AdminLayoutProps) {
//   const [location] = useLocation();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [notifCount] = useState(4);

//   // Close sidebar on route change (mobile)
//   useEffect(() => {
//     setSidebarOpen(false);
//   }, [location]);

//   const isActive = (href: string, exact = false) => {
//     if (exact) return location === href;
//     return location === href || location.startsWith(href + '/');
//   };

//   const Sidebar = () => (
//     <div className="flex flex-col h-full">
//       {/* Logo */}
//       <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-800">
//         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//           <Settings size={16} className="text-white" />
//         </div>
//         <div>
//           <div className="flex items-baseline gap-0.5">
//             <span className="text-base font-extrabold text-blue-400">Shop</span>
//             <span className="text-base font-extrabold text-white">Zone</span>
//           </div>
//           <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest -mt-0.5">Admin Panel</p>
//         </div>
//         <button
//           className="lg:hidden ml-auto p-1 text-slate-400 hover:text-white transition-colors"
//           onClick={() => setSidebarOpen(false)}
//         >
//           <X size={18} />
//         </button>
//       </div>

//       {/* Admin user card */}
//       <div className="px-4 py-4 border-b border-slate-800">
//         <Link href="/admin/profile">
//           <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group">
//             <img src={MOCK_ADMIN.avatar} alt={MOCK_ADMIN.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-600/40 flex-shrink-0" />
//             <div className="min-w-0">
//               <p className="text-sm font-semibold text-white truncate group-hover:text-blue-400 transition-colors">{MOCK_ADMIN.name}</p>
//               <p className="text-xs text-slate-400 truncate">{MOCK_ADMIN.role}</p>
//             </div>
//           </div>
//         </Link>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
//         <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Main Menu</p>
//         {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
//           const active = isActive(href, exact);
//           return (
//             <Link key={href} href={href}>
//               <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group ${
//                 active
//                   ? 'bg-blue-600 text-white shadow-sm'
//                   : 'text-slate-400 hover:bg-slate-800 hover:text-white'
//               }`}>
//                 <Icon size={17} className={active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300 transition-colors'} />
//                 <span>{label}</span>
//                 {label === 'Notifications' && notifCount > 0 && (
//                   <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-blue-600 text-white'}`}>
//                     {notifCount}
//                   </span>
//                 )}
//                 {label === 'Inventory' && (
//                   <span className={`ml-auto`}>
//                     <AlertTriangle size={13} className="text-amber-400" />
//                   </span>
//                 )}
//               </div>
//             </Link>
//           );
//         })}

//         <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mt-5 mb-2">Account</p>
//         {PROFILE_ITEMS.map(({ href, label, icon: Icon }) => {
//           const active = isActive(href);
//           return (
//             <Link key={href} href={href}>
//               <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group ${
//                 active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
//               }`}>
//                 <Icon size={17} className={active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300 transition-colors'} />
//                 <span>{label}</span>
//               </div>
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="px-3 pb-4 border-t border-slate-800 pt-3">
//         <Link href="/admin/login">
//           <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-rose-900/30 hover:text-rose-400 transition-all cursor-pointer">
//             <LogOut size={17} />
//             <span>Logout</span>
//           </div>
//         </Link>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-slate-50 flex">
//       {/* Sidebar — desktop */}
//       <aside className="hidden lg:flex flex-col w-60 bg-slate-900 flex-shrink-0 fixed inset-y-0 left-0 z-30">
//         <Sidebar />
//       </aside>

//       {/* Sidebar — mobile overlay */}
//       {sidebarOpen && (
//         <div className="lg:hidden fixed inset-0 z-50 flex">
//           <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
//           <div className="relative w-64 bg-slate-900 h-full flex flex-col shadow-2xl">
//             <Sidebar />
//           </div>
//         </div>
//       )}

//       {/* Main content */}
//       <div className="flex-1 flex flex-col min-w-0 lg:ml-60">
//         {/* Top header */}
//         <header className="sticky top-0 z-20 bg-white shadow-sm border-b border-slate-100 h-14 flex items-center px-4 sm:px-6 gap-4">
//           <button
//             className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={20} />
//           </button>

//           {/* Breadcrumb title */}
//           <div className="flex items-center gap-2 min-w-0">
//             <span className="text-xs text-slate-400 hidden sm:block">Admin</span>
//             <ChevronRight size={12} className="text-slate-300 hidden sm:block" />
//             <h1 className="text-sm font-bold text-slate-900 truncate">{title}</h1>
//           </div>

//           {/* Right side */}
//           <div className="ml-auto flex items-center gap-2">
//             <Link href="/admin/notifications">
//               <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition-colors">
//                 <Bell size={18} />
//                 {notifCount > 0 && (
//                   <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">{notifCount}</span>
//                 )}
//               </button>
//             </Link>
//             <Link href="/admin/profile">
//               <button className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
//                 <img src={MOCK_ADMIN.avatar} alt="" className="w-7 h-7 rounded-lg object-cover" />
//                 <span className="text-xs font-semibold text-slate-700 hidden sm:block">{MOCK_ADMIN.name.split(' ')[0]}</span>
//               </button>
//             </Link>
//             <Link href="/" target="_blank">
//               <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 transition-colors">
//                 View Store
//                 <ChevronRight size={12} />
//               </button>
//             </Link>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 p-4 sm:p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard, Package, Warehouse, ShoppingCart, Users,
  Tag, BarChart3, Bell, User, LogOut, Menu, X, ChevronRight,
  Settings, AlertTriangle
} from 'lucide-react';
import { fetchUnreadNotificationCount } from '../../lib/adminapi'; // adjust path to wherever adminApi.ts actually lives
import { ApiError, authApi, authedRequest, clearSession } from '@/pages/profile/lib/auth-api';
import { navigate } from 'wouter/use-browser-location';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/categories', label: 'Categories', icon: Tag },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell },
];

const PROFILE_ITEMS = [
  { href: '/admin/profile', label: 'Profile', icon: User },
];

const MOCK_ADMIN = {
  name: 'Sarah Admin',
  email: 'admin@shopzone.com',
  avatar: 'https://i.pravatar.cc/80?u=admin-sarah',
  role: 'Store Manager',
};

// How often to re-poll the unread count while the panel is open.
const NOTIF_POLL_MS = 30000;

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
}



interface AdminMe {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  role: string;          // "super_admin" | "manager"
  roleLabel: string;     // "Super Admin" | "Store Manager"
  status: string;        // "active" | "inactive"
  joined: string;
  lastLoginAt?: string | null;
  permissions: string[];
}

interface ApiEnvelope<T> {
  success: boolean;
  message?: string | null;
  data: T;
}


export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(0);

  const refreshNotifCount = useCallback(async () => {
    try {
      const count = await fetchUnreadNotificationCount();
      setNotifCount(count);
    } catch (err) {
      // Fail quietly here — a stale/missing badge shouldn't break the admin shell.
      console.error('Failed to refresh notification count', err);
    }
  }, []);

  // Initial load + poll while mounted.
  useEffect(() => {
    refreshNotifCount();
    const interval = setInterval(refreshNotifCount, NOTIF_POLL_MS);
    return () => clearInterval(interval);
  }, [refreshNotifCount]);

  // Re-check whenever the route changes — catches the case where the admin
  // just marked things read on /admin/notifications and navigated away.
  useEffect(() => {
    refreshNotifCount();
  }, [location, refreshNotifCount]);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const isActive = (href: string, exact = false) => {
    if (exact) return location === href;
    return location === href || location.startsWith(href + '/');
  };


  const handleLogout = async () => {
  try { await authApi.logout(); } catch { /* ignore */ }
  clearSession();
  navigate('/');
};


  const [admin, setAdmin] = useState<AdminMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


 useEffect(() => {
    let cancelled = false;
    setLoading(true);
    authedRequest<ApiEnvelope<AdminMe>>('/auth/admin/me', 'GET')
      .then(res => { if (!cancelled) { setAdmin(res.data); setError(null); } })
      .catch(err => { if (!cancelled) setError(err instanceof ApiError ? err.message : 'Failed to load profile.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <Settings size={16} className="text-white" />
        </div>
        <div>
          <div className="flex items-baseline gap-0.5">
            <span className="text-base font-extrabold text-blue-400">Shop</span>
            <span className="text-base font-extrabold text-white">Zone</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest -mt-0.5">Admin Panel</p>
        </div>
        <button
          className="lg:hidden ml-auto p-1 text-slate-400 hover:text-white transition-colors"
          onClick={() => setSidebarOpen(false)}
        >
          <X size={18} />
        </button>
      </div>

      {/* Admin user card */}
      <div className="px-4 py-4 border-b border-slate-800">
        <Link href="/admin/profile">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group">
            <img src={admin?.avatarUrl || '/default-avatar.png'} alt={admin?.fullName} className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-600/40 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate group-hover:text-blue-400 transition-colors">{admin?.fullName}</p>
              <p className="text-xs text-slate-400 truncate">{admin?.roleLabel}</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Main Menu</p>
        {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link key={href} href={href}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}>
                <Icon size={17} className={active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300 transition-colors'} />
                <span>{label}</span>
                {label === 'Notifications' && notifCount > 0 && (
                  <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-blue-600 text-white'}`}>
                    {notifCount}
                  </span>
                )}
                {label === 'Inventory' && (
                  <span className={`ml-auto`}>
                    <AlertTriangle size={13} className="text-amber-400" />
                  </span>
                )}
              </div>
            </Link>
          );
        })}

        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mt-5 mb-2">Account</p>
        {PROFILE_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);  
          return (
            <Link key={href} href={href}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group ${
                active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}>
                <Icon size={17} className={active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300 transition-colors'} />
                <span>{label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4 border-t border-slate-800 pt-3">
       <div
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <LogOut size={16} />
                Logout
              </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex flex-col w-60 bg-slate-900 flex-shrink-0 fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </aside>

      {/* Sidebar — mobile overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 bg-slate-900 h-full flex flex-col shadow-2xl">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-60">
        {/* Top header */}
        <header className="sticky top-0 z-20 bg-white shadow-sm border-b border-slate-100 h-14 flex items-center px-4 sm:px-6 gap-4">
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb title */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-slate-400 hidden sm:block">Admin</span>
            <ChevronRight size={12} className="text-slate-300 hidden sm:block" />
            <h1 className="text-sm font-bold text-slate-900 truncate">{title}</h1>
          </div>

          {/* Right side */}
          <div className="ml-auto flex items-center gap-2">
            <Link href="/admin/notifications">
              <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition-colors">
                <Bell size={18} />
                {notifCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {notifCount > 9 ? '9+' : notifCount}
                  </span>
                )}
              </button>
            </Link>
            <Link href="/admin/profile">
              <button className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
                <img src={admin?.avatarUrl || '/default-avatar.png'} alt={admin?.fullName} className="w-7 h-7 rounded-lg object-cover" />
                <span className="text-xs font-semibold text-slate-700 hidden sm:block">{admin?.firstName}</span>
              </button>
            </Link>
            <Link href="/" target="_blank">
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 transition-colors">
                View Store
                <ChevronRight size={12} />
              </button>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}