// import { useState, useMemo } from 'react';
// import { Link } from 'wouter';
// import { Search, ChevronRight, ChevronLeft, Filter, Eye } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';
// import { toast } from 'sonner';

// // ─── Mock Data ───────────────────────────────────────────────────────────────
// interface Order {
//   id: string;
//   customer: string;
//   email: string;
//   total: number;
//   items: number;
//   status: string;
//   payment: string;
//   date: string;
//   img: string;
//   address: string;
// }

// const ORDERS: Order[] = [
//   { id: 'SZ-80312', customer: 'Zara Ahmed', email: 'zara@example.com', total: 349.99, items: 2, status: 'Pending', payment: 'Credit Card', date: 'Jul 27, 2026', img: 'https://picsum.photos/seed/or1/48/48', address: '123 Elm St, New York, NY' },
//   { id: 'SZ-80289', customer: 'Mike Torres', email: 'mike@example.com', total: 89.99, items: 1, status: 'Pending', payment: 'JazzCash', date: 'Jul 27, 2026', img: 'https://picsum.photos/seed/or2/48/48', address: '456 Oak Ave, Los Angeles, CA' },
//   { id: 'SZ-80241', customer: 'Priya Sharma', email: 'priya@example.com', total: 599.97, items: 3, status: 'Confirmed', payment: 'COD', date: 'Jul 26, 2026', img: 'https://picsum.photos/seed/or3/48/48', address: '789 Pine Rd, Chicago, IL' },
//   { id: 'SZ-80198', customer: 'James Liu', email: 'james@example.com', total: 199.99, items: 1, status: 'Processing', payment: 'Credit Card', date: 'Jul 26, 2026', img: 'https://picsum.photos/seed/or4/48/48', address: '321 Maple Dr, Houston, TX' },
//   { id: 'SZ-80172', customer: 'Sara Johnson', email: 'sara@example.com', total: 129.50, items: 2, status: 'Shipped', payment: 'EasyPaisa', date: 'Jul 25, 2026', img: 'https://picsum.photos/seed/or5/48/48', address: '654 Cedar Ln, Phoenix, AZ' },
//   { id: 'SZ-80143', customer: 'Ahmed Khan', email: 'ahmed@example.com', total: 749.99, items: 1, status: 'Shipped', payment: 'Credit Card', date: 'Jul 25, 2026', img: 'https://picsum.photos/seed/or6/48/48', address: '987 Birch Blvd, Philadelphia, PA' },
//   { id: 'SZ-80099', customer: 'Emma Davis', email: 'emma@example.com', total: 59.97, items: 3, status: 'Delivered', payment: 'COD', date: 'Jul 24, 2026', img: 'https://picsum.photos/seed/or7/48/48', address: '147 Willow St, San Antonio, TX' },
//   { id: 'SZ-80072', customer: 'Carlos Mendes', email: 'carlos@example.com', total: 299.99, items: 1, status: 'Delivered', payment: 'Credit Card', date: 'Jul 23, 2026', img: 'https://picsum.photos/seed/or8/48/48', address: '258 Spruce Ave, Dallas, TX' },
//   { id: 'SZ-80041', customer: 'Fatima Ali', email: 'fatima@example.com', total: 189.98, items: 2, status: 'Delivered', payment: 'JazzCash', date: 'Jul 22, 2026', img: 'https://picsum.photos/seed/or9/48/48', address: '369 Aspen Ct, San Diego, CA' },
//   { id: 'SZ-80010', customer: 'Ryan Park', email: 'ryan@example.com', total: 499.99, items: 1, status: 'Cancelled', payment: 'Credit Card', date: 'Jul 21, 2026', img: 'https://picsum.photos/seed/or10/48/48', address: '741 Poplar Rd, Jacksonville, FL' },
// ];

// const STATUS_FLOW: Record<string, string> = {
//   Pending: 'Confirmed',
//   Confirmed: 'Processing',
//   Processing: 'Shipped',
//   Shipped: 'Delivered',
// };

// const STATUS_STYLES: Record<string, string> = {
//   Pending: 'bg-amber-100 text-amber-700',
//   Confirmed: 'bg-blue-100 text-blue-700',
//   Processing: 'bg-violet-100 text-violet-700',
//   Shipped: 'bg-cyan-100 text-cyan-700',
//   Delivered: 'bg-green-100 text-green-700',
//   Cancelled: 'bg-red-100 text-red-700',
// };

// const TABS = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
// const PAGE_SIZE = 8;
// // ─────────────────────────────────────────────────────────────────────────────

// export default function AdminOrders() {
//   const [orders, setOrders] = useState(ORDERS);
//   const [tab, setTab] = useState('All');
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);

//   const filtered = useMemo(() => {
//     return orders.filter(o => {
//       const matchTab = tab === 'All' || o.status === tab;
//       const matchSearch = !search.trim() || o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase());
//       return matchTab && matchSearch;
//     });
//   }, [orders, tab, search]);

//   const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
//   const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

//   const updateStatus = (id: string, newStatus: string) => {
//     setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
//     toast.success(`Order ${id} status updated to ${newStatus}`);
//   };

//   const getActionLabel = (status: string) => {
//     const next = STATUS_FLOW[status];
//     if (!next) return null;
//     const labels: Record<string, string> = {
//       Confirmed: 'Confirm',
//       Processing: 'Process',
//       Shipped: 'Ship',
//       Delivered: 'Deliver',
//     };
//     return labels[next] ?? null;
//   };

//   const getActionColor = (status: string) => {
//     const next = STATUS_FLOW[status];
//     if (next === 'Confirmed') return 'bg-blue-600 hover:bg-blue-700 text-white';
//     if (next === 'Processing') return 'bg-violet-600 hover:bg-violet-700 text-white';
//     if (next === 'Shipped') return 'bg-cyan-600 hover:bg-cyan-700 text-white';
//     if (next === 'Delivered') return 'bg-emerald-600 hover:bg-emerald-700 text-white';
//     return 'bg-slate-100 hover:bg-slate-200 text-slate-700';
//   };

//   return (
//     <AdminLayout title="Orders">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h2 className="text-xl font-extrabold text-slate-900">Orders</h2>
//           <p className="text-sm text-slate-500 mt-0.5">{orders.length} total orders</p>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-5 overflow-x-auto">
//         {TABS.map(t => {
//           const count = t === 'All' ? orders.length : orders.filter(o => o.status === t).length;
//           return (
//             <button
//               key={t}
//               onClick={() => { setTab(t); setPage(1); }}
//               className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
//             >
//               {t}
//               <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${tab === t ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-500'}`}>{count}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Search */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">
//         <div className="relative">
//           <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//           <input
//             type="search"
//             value={search}
//             onChange={e => { setSearch(e.target.value); setPage(1); }}
//             placeholder="Search by order ID or customer name..."
//             className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
//           />
//         </div>
//       </div>

//       {/* Orders Table */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/60">
//                 <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Order</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Customer</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Payment</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
//                 <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {paginated.length === 0 ? (
//                 <tr><td colSpan={6} className="px-5 py-16 text-center text-slate-400 text-sm">No orders found.</td></tr>
//               ) : paginated.map(o => {
//                 const nextStatus = STATUS_FLOW[o.status];
//                 const actionLabel = getActionLabel(o.status);
//                 return (
//                   <tr key={o.id} className="hover:bg-slate-50/40 transition-colors">
//                     <td className="px-5 py-3.5">
//                       <div className="flex items-center gap-3">
//                         <img src={o.img} alt="" className="w-9 h-9 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
//                         <div>
//                           <p className="font-bold text-slate-900">{o.id}</p>
//                           <p className="text-xs text-slate-400">{o.date} · {o.items} item{o.items > 1 ? 's' : ''}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3.5 hidden md:table-cell">
//                       <p className="text-sm font-semibold text-slate-800">{o.customer}</p>
//                       <p className="text-xs text-slate-400">{o.email}</p>
//                     </td>
//                     <td className="px-4 py-3.5 hidden lg:table-cell">
//                       <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{o.payment}</span>
//                     </td>
//                     <td className="px-4 py-3.5">
//                       <span className="font-bold text-slate-900">${o.total.toFixed(2)}</span>
//                     </td>
//                     <td className="px-4 py-3.5">
//                       <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
//                     </td>
//                     <td className="px-4 py-3.5">
//                       <div className="flex items-center justify-end gap-1.5">
//                         {actionLabel && nextStatus && (
//                           <button
//                             onClick={() => updateStatus(o.id, nextStatus)}
//                             className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${getActionColor(o.status)}`}
//                           >
//                             {actionLabel}
//                           </button>
//                         )}
//                         <Link href={`/admin/orders/${o.id}`}>
//                           <button className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition-colors">
//                             <Eye size={14} />
//                           </button>
//                         </Link>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>

//         {totalPages > 1 && (
//           <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100">
//             <p className="text-xs text-slate-500">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
//             <div className="flex items-center gap-1.5">
//               <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
//                 <ChevronLeft size={15} />
//               </button>
//               {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
//                 <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${p === page ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{p}</button>
//               ))}
//               <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
//                 <ChevronRight size={15} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </AdminLayout>
//   );
// }

import { useState, useEffect, useMemo } from 'react';
import { Link } from 'wouter';
import { Search, ChevronRight, ChevronLeft, Eye, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { orderApi, OrderListItem } from '../../lib/adminapi';

const STATUS_FLOW: Record<string, string> = {
  Pending: 'Confirmed',
  Confirmed: 'Processing',
  Processing: 'Shipped',
  Shipped: 'Delivered',
};

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Processing: 'bg-violet-100 text-violet-700',
  Shipped: 'bg-cyan-100 text-cyan-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const TABS = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const PAGE_SIZE = 8;
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminOrders() {
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Per-tab counts fetched once (All) and derived client-side isn't reliable
  // once the list is server-paginated, so we keep a lightweight counts map.
  const [tabCounts, setTabCounts] = useState<Record<string, number>>({});

  // Debounce search so we don't fire a request on every keystroke.
  const [debouncedSearch, setDebouncedSearch] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    orderApi
      .getAll({ search: debouncedSearch, status: tab, page, pageSize: PAGE_SIZE })
      .then(res => {
        if (cancelled) return;
        setOrders(res.items);
        setTotalCount(res.totalCount);
        setTotalPages(res.totalPages || 1);
      })
      .catch(err => {
        if (cancelled) return;
        setError(err.message || 'Failed to load orders.');
        toast.error(err.message || 'Failed to load orders.');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [tab, debouncedSearch, page]);

  // Fetch tab counts once on mount (All bucket, unfiltered) so tab badges
  // reflect real totals rather than just the current page.
  useEffect(() => {
    Promise.all(TABS.map(t => orderApi.getAll({ status: t, page: 1, pageSize: 1 })))
      .then(results => {
        const counts: Record<string, number> = {};
        TABS.forEach((t, i) => { counts[t] = results[i].totalCount; });
        setTabCounts(counts);
      })
      .catch(() => { /* non-critical, tabs just show without counts */ });
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await orderApi.updateStatus(id, newStatus);
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
      toast.success(`Order ${id} status updated to ${newStatus}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update order status.');
    }
  };

  const getActionLabel = (status: string) => {
    const next = STATUS_FLOW[status];
    if (!next) return null;
    const labels: Record<string, string> = {
      Confirmed: 'Confirm',
      Processing: 'Process',
      Shipped: 'Ship',
      Delivered: 'Deliver',
    };
    return labels[next] ?? null;
  };

  const getActionColor = (status: string) => {
    const next = STATUS_FLOW[status];
    if (next === 'Confirmed') return 'bg-blue-600 hover:bg-blue-700 text-white';
    if (next === 'Processing') return 'bg-violet-600 hover:bg-violet-700 text-white';
    if (next === 'Shipped') return 'bg-cyan-600 hover:bg-cyan-700 text-white';
    if (next === 'Delivered') return 'bg-emerald-600 hover:bg-emerald-700 text-white';
    return 'bg-slate-100 hover:bg-slate-200 text-slate-700';
  };

  return (
    <AdminLayout title="Orders">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Orders</h2>
          <p className="text-sm text-slate-500 mt-0.5">{totalCount} total orders</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-5 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setPage(1); }}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t}
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${tab === t ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-500'}`}>
              {tabCounts[t] ?? '—'}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by order ID or customer name..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Order</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Customer</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Payment</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={6} className="px-5 py-16 text-center text-slate-400 text-sm">
                  <Loader2 size={18} className="animate-spin inline-block mr-2" /> Loading orders...
                </td></tr>
              ) : error ? (
                <tr><td colSpan={6} className="px-5 py-16 text-center text-red-500 text-sm">{error}</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-16 text-center text-slate-400 text-sm">No orders found.</td></tr>
              ) : orders.map(o => {
                const nextStatus = STATUS_FLOW[o.status];
                const actionLabel = getActionLabel(o.status);
                return (
                  <tr key={o.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src={o.img} alt="" className="w-9 h-9 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-slate-900">{o.id}</p>
                          <p className="text-xs text-slate-400">{o.date} · {o.items} item{o.items > 1 ? 's' : ''}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <p className="text-sm font-semibold text-slate-800">{o.customer}</p>
                      <p className="text-xs text-slate-400">{o.email}</p>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{o.payment}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-slate-900">${o.total.toFixed(2)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        {actionLabel && nextStatus && (
                          <button
                            onClick={() => updateStatus(o.id, nextStatus)}
                            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${getActionColor(o.status)}`}
                          >
                            {actionLabel}
                          </button>
                        )}
                        <Link href={`/admin/orders/${o.id}`}>
                          <button className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition-colors">
                            <Eye size={14} />
                          </button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100">
            <p className="text-xs text-slate-500">Page {page} of {totalPages} · {totalCount} orders</p>
            <div className="flex items-center gap-1.5">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${p === page ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{p}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}