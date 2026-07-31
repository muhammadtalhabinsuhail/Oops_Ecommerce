// import { useState } from 'react';
// import { Link } from 'wouter';
// import { Package, ChevronRight, Search } from 'lucide-react';
// import ProfileLayout from '@/components/ProfileLayout';

// const ALL_ORDERS = [
//   { id: 'SZ-78234', date: 'Jul 20, 2025', status: 'Delivered', total: 279.99, items: [{ name: 'Sony WH-1000XM5 Headphones', img: 'https://picsum.photos/seed/o1a/60/60', qty: 1 }, { name: 'USB-C Cable Pack', img: 'https://picsum.photos/seed/o1b/60/60', qty: 1 }], payment: 'Credit Card' },
//   { id: 'SZ-78105', date: 'Jul 12, 2025', status: 'In Transit', total: 89.99, items: [{ name: 'Nike Air Max 270', img: 'https://picsum.photos/seed/o2a/60/60', qty: 1 }], payment: 'JazzCash' },
//   { id: 'SZ-77901', date: 'Jun 30, 2025', status: 'Processing', total: 449.97, items: [{ name: 'KitchenAid Stand Mixer', img: 'https://picsum.photos/seed/o3a/60/60', qty: 1 }, { name: 'Mixing Bowl Set', img: 'https://picsum.photos/seed/o3b/60/60', qty: 1 }, { name: 'Dough Hook Attachment', img: 'https://picsum.photos/seed/o3c/60/60', qty: 1 }], payment: 'COD' },
//   { id: 'SZ-77632', date: 'Jun 15, 2025', status: 'Delivered', total: 199.99, items: [{ name: 'Apple AirPods Pro', img: 'https://picsum.photos/seed/o4a/60/60', qty: 1 }], payment: 'Credit Card' },
//   { id: 'SZ-77401', date: 'May 28, 2025', status: 'Delivered', total: 59.97, items: [{ name: 'CeraVe Skincare Set', img: 'https://picsum.photos/seed/o5a/60/60', qty: 3 }], payment: 'EasyPaisa' },
//   { id: 'SZ-77120', date: 'May 10, 2025', status: 'Cancelled', total: 749.99, items: [{ name: 'Samsung 55" 4K TV', img: 'https://picsum.photos/seed/o6a/60/60', qty: 1 }], payment: 'Credit Card' },
//   { id: 'SZ-76890', date: 'Apr 22, 2025', status: 'Delivered', total: 34.97, items: [{ name: 'Books Bundle', img: 'https://picsum.photos/seed/o7a/60/60', qty: 3 }], payment: 'COD' },
//   { id: 'SZ-76543', date: 'Apr 5, 2025', status: 'Delivered', total: 299.99, items: [{ name: 'Bowflex Dumbbells', img: 'https://picsum.photos/seed/o8a/60/60', qty: 1 }], payment: 'Credit Card' },
// ];

// const TABS = ['All', 'Processing', 'In Transit', 'Delivered', 'Cancelled'];

// const STATUS_STYLES: Record<string, string> = {
//   'Delivered': 'bg-green-100 text-green-700',
//   'In Transit': 'bg-blue-100 text-blue-700',
//   'Processing': 'bg-amber-100 text-amber-700',
//   'Cancelled': 'bg-red-100 text-red-700',
// };

// export default function Orders() {
//   const [tab, setTab] = useState('All');
//   const [search, setSearch] = useState('');

//   const filtered = ALL_ORDERS.filter(o => {
//     const matchTab = tab === 'All' || o.status === tab;
//     const matchSearch = !search.trim() || o.id.toLowerCase().includes(search.toLowerCase()) ||
//       o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()));
//     return matchTab && matchSearch;
//   });

//   return (
//     <ProfileLayout title="My Orders">
//       <h1 className="text-xl font-extrabold text-slate-900 mb-5">My Orders</h1>

//       {/* Search */}
//       <div className="relative mb-4">
//         <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//         <input
//           type="text" value={search} onChange={e => setSearch(e.target.value)}
//           placeholder="Search by order ID or product name..."
//           className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
//         />
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-5 overflow-x-auto no-scrollbar">
//         {TABS.map(t => (
//           <button key={t} onClick={() => setTab(t)} className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
//             {t}
//             {t !== 'All' && <span className="ml-1.5 bg-slate-200 rounded-full px-1.5 py-0.5 text-xs font-bold">{ALL_ORDERS.filter(o => o.status === t).length}</span>}
//           </button>
//         ))}
//       </div>

//       {/* Orders list */}
//       {filtered.length === 0 ? (
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
//           <Package size={36} className="mx-auto text-slate-200 mb-3" />
//           <h3 className="font-bold text-slate-900 mb-1">No orders found</h3>
//           <p className="text-sm text-slate-500 mb-4">Try a different filter or search term</p>
//           <Link href="/products"><button className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Shop Now</button></Link>
//         </div>
//       ) : (
//         <div className="space-y-3">
//           {filtered.map(o => (
//             <Link key={o.id} href={`/profile/orders/${o.id}`}>
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
//                 <div className="flex items-center justify-between px-5 py-3 border-b border-slate-50">
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{o.id}</span>
//                     <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm font-bold text-slate-900">${o.total.toFixed(2)}</span>
//                     <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
//                   </div>
//                 </div>
//                 <div className="px-5 py-3 flex items-center gap-4">
//                   <div className="flex -space-x-2">
//                     {o.items.slice(0, 3).map((item, i) => (
//                       <img key={i} src={item.img} alt="" className="w-10 h-10 rounded-lg border-2 border-white object-cover" />
//                     ))}
//                     {o.items.length > 3 && <div className="w-10 h-10 rounded-lg border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">+{o.items.length - 3}</div>}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="text-xs text-slate-500 truncate">{o.items.map(i => i.name).join(' · ')}</p>
//                     <p className="text-xs text-slate-400 mt-0.5">{o.date} · {o.payment}</p>
//                   </div>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       )}
//     </ProfileLayout>
//   );
// }


import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Package, ChevronRight, Search, Loader2, LogIn } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { getToken } from './lib/auth-api';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'https://localhost:7163/api/';

interface OrderSummary {
  id: string;
  date: string;
  status: string;
  total: number;
  items: { name: string; img: string; qty: number }[];
  payment: string;
}

// Sends the session cookie (if your auth is cookie-based) and, if a token was
// saved at login, also attaches it as a Bearer header — covers either setup
// without needing a separate api client file.
function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('shopzone_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const token = getToken();

async function fetchMyOrders(): Promise<OrderSummary[]> {
  const res = await fetch(`${API_BASE_URL}/home/orders`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },

    // headers: { ...authHeaders() },
  });
  if (!res.ok) {
    let message = res.status === 401 ? 'Please log in to view your orders.' : `Request failed (${res.status})`;
    try { const body = await res.json(); message = body?.message || message; } catch { /* no body */ }
    throw new Error(message);
  }
  return res.json();
}

const TABS = ['All', 'Processing', 'In Transit', 'Delivered', 'Cancelled'];

const STATUS_STYLES: Record<string, string> = {
  'Delivered': 'bg-green-100 text-green-700',
  'In Transit': 'bg-blue-100 text-blue-700',
  'Processing': 'bg-amber-100 text-amber-700',
  'Cancelled': 'bg-red-100 text-red-700',
};

export default function Orders() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);

  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setUnauthorized(false);

    fetchMyOrders()
      .then(data => { if (!cancelled) setOrders(data); })
      .catch(err => {
        if (cancelled) return;
        if (String(err.message).toLowerCase().includes('log in')) setUnauthorized(true);
        setError(err.message || 'Failed to load your orders.');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, []);

  const filtered = orders.filter(o => {
    console.log(orders)
    const matchTab = tab === 'All' || o.status === tab;
    const matchSearch = !search.trim() || o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()));
    return matchTab && matchSearch;
  });

  return (
    <ProfileLayout title="My Orders">
      <h1 className="text-xl font-extrabold text-slate-900 mb-5">My Orders</h1>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by order ID or product name..."
          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-5 overflow-x-auto no-scrollbar">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {t}
            {t !== 'All' && <span className="ml-1.5 bg-slate-200 rounded-full px-1.5 py-0.5 text-xs font-bold">{orders.filter(o => o.status === t).length}</span>}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Loader2 size={28} className="mx-auto text-indigo-400 animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading your orders...</p>
        </div>
      )}

      {/* Not logged in */}
      {!loading && unauthorized && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <LogIn size={36} className="mx-auto text-slate-200 mb-3" />
          <h3 className="font-bold text-slate-900 mb-1">Please log in</h3>
          <p className="text-sm text-slate-500 mb-4">Log in to view your order history</p>
          <Link href="/login"><button className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Log In</button></Link>
        </div>
      )}

      {/* Other error */}
      {!loading && !unauthorized && error && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      {/* Orders list */}
      {!loading && !error && (
        filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
            <Package size={36} className="mx-auto text-slate-200 mb-3" />
            <h3 className="font-bold text-slate-900 mb-1">No orders found</h3>
            <p className="text-sm text-slate-500 mb-4">Try a different filter or search term</p>
            <Link href="/products"><button className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Shop Now</button></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(o => (
              <>
              <Link key={o.id} href={`/profile/orders/${o.id}`}>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{o.id}</span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-900">${o.total.toFixed(2)}</span>
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                  <div className="px-5 py-3 flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {o.items.slice(0, 3).map((item, i) => (
                        <img key={i} src={item.img} alt="" className="w-10 h-10 rounded-lg border-2 border-white object-cover" />
                      ))}
                      {o.items.length > 3 && <div className="w-10 h-10 rounded-lg border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">+{o.items.length - 3}</div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 truncate">{o.items.map(i => i.name).join(' · ')}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{o.date} · {o.payment}</p>
                    </div>
                  </div>
                </div>
              </Link>
              <br />
              </>
            ))}
          </div>
        )
      )}
    </ProfileLayout>
  );
}