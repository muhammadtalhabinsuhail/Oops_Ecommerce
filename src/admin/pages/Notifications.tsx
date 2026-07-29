// import { useState } from 'react';
// import { ShoppingCart, AlertTriangle, Truck, CheckCircle2, Package, Bell, BellOff, Filter } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';
// import { toast } from 'sonner';

// // ─── Mock Data ───────────────────────────────────────────────────────────────
// type NotifType = 'order' | 'stock' | 'shipping' | 'delivery' | 'return';

// interface Notification {
//   id: number;
//   type: NotifType;
//   title: string;
//   message: string;
//   time: string;
//   read: boolean;
// }

// const INITIAL_NOTIFS: Notification[] = [
//   { id: 1, type: 'order', title: 'New Order Received', message: 'Order SZ-80312 placed by Zara Ahmed — $349.99 · 2 items', time: '5 min ago', read: false },
//   { id: 2, type: 'stock', title: 'Low Stock Alert', message: 'Apple AirPods Pro (2nd Gen) — only 5 units remaining', time: '18 min ago', read: false },
//   { id: 3, type: 'order', title: 'New Order Received', message: 'Order SZ-80289 placed by Mike Torres — $89.99 · 1 item', time: '32 min ago', read: false },
//   { id: 4, type: 'shipping', title: 'Shipment Dispatched', message: 'Order SZ-80172 shipped via FedEx — tracking: FX928374651', time: '1 hr ago', read: false },
//   { id: 5, type: 'stock', title: 'Critical Stock Alert', message: 'Garmin Forerunner 255 GPS Watch — only 2 units left', time: '2 hrs ago', read: true },
//   { id: 6, type: 'delivery', title: 'Order Delivered', message: 'Order SZ-80099 delivered to Emma Davis successfully', time: '3 hrs ago', read: true },
//   { id: 7, type: 'order', title: 'New Order Received', message: 'Order SZ-80241 placed by Priya Sharma — $599.97 · 3 items', time: '4 hrs ago', read: true },
//   { id: 8, type: 'stock', title: 'Low Stock Alert', message: 'Dyson V15 Detect Cordless Vacuum — only 3 units remaining', time: '5 hrs ago', read: true },
//   { id: 9, type: 'shipping', title: 'Shipment Update', message: 'Order SZ-80143 out for delivery — expected today', time: '6 hrs ago', read: true },
//   { id: 10, type: 'delivery', title: 'Order Delivered', message: 'Order SZ-80072 delivered to Carlos Mendes successfully', time: 'Yesterday', read: true },
//   { id: 11, type: 'order', title: 'Order Cancelled', message: 'Order SZ-80010 cancelled by Ryan Park — $499.99 refund pending', time: 'Yesterday', read: true },
//   { id: 12, type: 'stock', title: 'Restock Complete', message: 'Sony WH-1000XM5 Headphones restocked — +10 units added', time: 'Yesterday', read: true },
// ];
// // ─────────────────────────────────────────────────────────────────────────────

// const TYPE_CONFIG: Record<NotifType, { icon: typeof ShoppingCart; bg: string; iconColor: string; label: string }> = {
//   order: { icon: ShoppingCart, bg: 'bg-blue-50', iconColor: 'text-blue-600', label: 'Order' },
//   stock: { icon: AlertTriangle, bg: 'bg-amber-50', iconColor: 'text-amber-600', label: 'Stock' },
//   shipping: { icon: Truck, bg: 'bg-cyan-50', iconColor: 'text-cyan-600', label: 'Shipping' },
//   delivery: { icon: CheckCircle2, bg: 'bg-green-50', iconColor: 'text-green-600', label: 'Delivery' },
//   return: { icon: Package, bg: 'bg-rose-50', iconColor: 'text-rose-600', label: 'Return' },
// };

// const FILTER_OPTIONS = ['All', 'Unread', 'Order', 'Stock', 'Shipping', 'Delivery'];

// export default function AdminNotifications() {
//   const [notifs, setNotifs] = useState(INITIAL_NOTIFS);
//   const [filter, setFilter] = useState('All');

//   const unreadCount = notifs.filter(n => !n.read).length;

//   const filtered = notifs.filter(n => {
//     if (filter === 'All') return true;
//     if (filter === 'Unread') return !n.read;
//     return n.type === filter.toLowerCase();
//   });

//   const markRead = (id: number) => {
//     setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
//   };

//   const markAllRead = () => {
//     setNotifs(prev => prev.map(n => ({ ...n, read: true })));
//     toast.success('All notifications marked as read');
//   };

//   return (
//     <AdminLayout title="Notifications">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h2 className="text-xl font-extrabold text-slate-900">Notifications</h2>
//           <p className="text-sm text-slate-500 mt-0.5">
//             {unreadCount > 0 ? <span className="text-blue-600 font-semibold">{unreadCount} unread</span> : 'All caught up'} · {notifs.length} total
//           </p>
//         </div>
//         {unreadCount > 0 && (
//           <button
//             onClick={markAllRead}
//             className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors"
//           >
//             <BellOff size={15} /> Mark all as read
//           </button>
//         )}
//       </div>

//       {/* Filter tabs */}
//       <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
//         <Filter size={14} className="text-slate-400 flex-shrink-0" />
//         {FILTER_OPTIONS.map(f => {
//           const count = f === 'All' ? notifs.length : f === 'Unread' ? unreadCount : notifs.filter(n => n.type === f.toLowerCase()).length;
//           return (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${filter === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
//             >
//               {f}
//               {count > 0 && (
//                 <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${filter === f ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{count}</span>
//               )}
//             </button>
//           );
//         })}
//       </div>

//       {/* Notification list */}
//       <div className="space-y-2">
//         {filtered.length === 0 ? (
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
//             <Bell size={36} className="mx-auto text-slate-200 mb-3" />
//             <p className="text-sm font-semibold text-slate-500">No notifications</p>
//           </div>
//         ) : (
//           filtered.map(n => {
//             const cfg = TYPE_CONFIG[n.type];
//             return (
//               <div
//                 key={n.id}
//                 onClick={() => markRead(n.id)}
//                 className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${
//                   n.read
//                     ? 'bg-white border-slate-100 hover:bg-slate-50/60'
//                     : 'bg-blue-50/40 border-blue-100 hover:bg-blue-50/70'
//                 }`}
//               >
//                 {/* Icon */}
//                 <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
//                   <cfg.icon size={17} className={cfg.iconColor} />
//                 </div>

//                 {/* Content */}
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-start justify-between gap-2">
//                     <div className="flex-1 min-w-0">
//                       <div className="flex items-center gap-2 flex-wrap mb-0.5">
//                         <p className={`text-sm font-bold ${n.read ? 'text-slate-700' : 'text-slate-900'}`}>{n.title}</p>
//                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.iconColor}`}>{cfg.label}</span>
//                         {!n.read && (
//                           <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
//                         )}
//                       </div>
//                       <p className={`text-xs leading-relaxed ${n.read ? 'text-slate-500' : 'text-slate-600'}`}>{n.message}</p>
//                     </div>
//                     <span className="text-[11px] text-slate-400 flex-shrink-0 whitespace-nowrap">{n.time}</span>
//                   </div>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {filtered.length > 0 && (
//         <p className="text-xs text-slate-400 text-center mt-4">
//           Click a notification to mark it as read
//         </p>
//       )}
//     </AdminLayout>
//   );
// }


import { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'wouter';
import { ShoppingCart, AlertTriangle, Users, Settings, BarChart3, Bell, BellOff, Filter, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import {
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  type AdminNotification,
  type NotificationType,
} from '../../lib/adminapi'; // adjust path to wherever adminApi.ts actually lives

// ─── Type config ─────────────────────────────────────────────────────────────
// Mirrors the DB's notifications.type CHECK constraint exactly:
// 'order' | 'inventory' | 'customer' | 'system' | 'report'
const TYPE_CONFIG: Record<NotificationType, { icon: typeof ShoppingCart; bg: string; iconColor: string; label: string }> = {
  order: { icon: ShoppingCart, bg: 'bg-blue-50', iconColor: 'text-blue-600', label: 'Order' },
  inventory: { icon: AlertTriangle, bg: 'bg-amber-50', iconColor: 'text-amber-600', label: 'Inventory' },
  customer: { icon: Users, bg: 'bg-purple-50', iconColor: 'text-purple-600', label: 'Customer' },
  system: { icon: Settings, bg: 'bg-slate-100', iconColor: 'text-slate-600', label: 'System' },
  report: { icon: BarChart3, bg: 'bg-green-50', iconColor: 'text-green-600', label: 'Report' },
};

const FILTER_OPTIONS: Array<'All' | 'Unread' | NotificationType> = [
  'All', 'Unread', 'order', 'inventory', 'customer', 'system', 'report',
];

const FILTER_LABELS: Record<string, string> = {
  All: 'All',
  Unread: 'Unread',
  order: 'Order',
  inventory: 'Inventory',
  customer: 'Customer',
  system: 'System',
  report: 'Report',
};

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString();
}

export default function AdminNotifications() {
  const [, navigate] = useLocation();
  const [notifs, setNotifs] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [filter, setFilter] = useState<'All' | 'Unread' | NotificationType>('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (activeFilter: typeof filter) => {
    setLoading(true);
    setError(null);
    try {
      const apiFilter = activeFilter === 'All' ? 'all' : activeFilter === 'Unread' ? 'unread' : activeFilter;
      const res = await fetchNotifications(apiFilter as any);
      setNotifs(res.items);
      setUnreadCount(res.unreadCount);
      setTotalCount(res.totalCount);
    } catch (err) {
      console.error(err);
      setError('Could not load notifications. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filter);
  }, [filter, load]);

  const markRead = async (n: AdminNotification) => {
    if (!n.isRead) {
      // optimistic update
      setNotifs(prev => prev.map(x => (x.id === n.id ? { ...x, isRead: true } : x)));
      setUnreadCount(c => Math.max(0, c - 1));
      try {
        await markNotificationRead(n.id);
      } catch (err) {
        console.error(err);
        toast.error('Could not mark notification as read');
        // revert on failure
        setNotifs(prev => prev.map(x => (x.id === n.id ? { ...x, isRead: false } : x)));
        setUnreadCount(c => c + 1);
      }
    }

    // Deep-link to the related record when available
    if (n.referenceType === 'order' && n.referenceId) {
      navigate(`/admin/orders/${n.referenceId}`);
    } else if (n.referenceType === 'product' && n.referenceId) {
      navigate(`/admin/products/${n.referenceId}`);
    } else if (n.referenceType === 'customer' && n.referenceId) {
      navigate(`/admin/customers/${n.referenceId}`);
    }
  };

  const markAllRead = async () => {
    const prevNotifs = notifs;
    const prevUnread = unreadCount;
    setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
    try {
      await markAllNotificationsRead();
      toast.success('All notifications marked as read');
    } catch (err) {
      console.error(err);
      toast.error('Could not mark all as read');
      setNotifs(prevNotifs);
      setUnreadCount(prevUnread);
    }
  };

  return (
    <AdminLayout title="Notifications">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Notifications</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {unreadCount > 0 ? <span className="text-blue-600 font-semibold">{unreadCount} unread</span> : 'All caught up'} · {totalCount} total
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors"
          >
            <BellOff size={15} /> Mark all as read
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        <Filter size={14} className="text-slate-400 flex-shrink-0" />
        {FILTER_OPTIONS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      {/* Notification list */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Loader2 size={28} className="mx-auto text-slate-300 mb-3 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading notifications…</p>
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-16 text-center">
          <AlertTriangle size={32} className="mx-auto text-rose-300 mb-3" />
          <p className="text-sm font-semibold text-rose-500 mb-3">{error}</p>
          <button
            onClick={() => load(filter)}
            className="text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {notifs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
              <Bell size={36} className="mx-auto text-slate-200 mb-3" />
              <p className="text-sm font-semibold text-slate-500">No notifications</p>
            </div>
          ) : (
            notifs.map(n => {
              const cfg = TYPE_CONFIG[n.type];
              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n)}
                  className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${
                    n.isRead
                      ? 'bg-white border-slate-100 hover:bg-slate-50/60'
                      : 'bg-blue-50/40 border-blue-100 hover:bg-blue-50/70'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <cfg.icon size={17} className={cfg.iconColor} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <p className={`text-sm font-bold ${n.isRead ? 'text-slate-700' : 'text-slate-900'}`}>{n.title}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.iconColor}`}>{cfg.label}</span>
                          {!n.isRead && <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />}
                        </div>
                        <p className={`text-xs leading-relaxed ${n.isRead ? 'text-slate-500' : 'text-slate-600'}`}>{n.message}</p>
                      </div>
                      <span className="text-[11px] text-slate-400 flex-shrink-0 whitespace-nowrap">{timeAgo(n.createdAt)}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {!loading && !error && notifs.length > 0 && (
        <p className="text-xs text-slate-400 text-center mt-4">
          Click a notification to mark it as read
        </p>
      )}
    </AdminLayout>
  );
}