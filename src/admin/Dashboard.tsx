// import { Link } from 'wouter';
// import {
//   ShoppingCart, Users, Package, DollarSign,
//   TrendingUp, TrendingDown, AlertTriangle, ChevronRight, Clock
// } from 'lucide-react';
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
//   Tooltip, ResponsiveContainer, Legend
// } from 'recharts';
// import AdminLayout from './components/AdminLayout';

// // ─── Mock Data ──────────────────────────────────────────────────────────────
// const REVENUE_DATA = [
//   { day: 'Mon', revenue: 4200, orders: 28 },
//   { day: 'Tue', revenue: 5800, orders: 36 },
//   { day: 'Wed', revenue: 4900, orders: 31 },
//   { day: 'Thu', revenue: 7200, orders: 48 },
//   { day: 'Fri', revenue: 8900, orders: 57 },
//   { day: 'Sat', revenue: 11400, orders: 72 },
//   { day: 'Sun', revenue: 9600, orders: 61 },
// ];

// const ORDER_STATUS_DATA = [
//   { status: 'Pending', count: 18, fill: '#f59e0b' },
//   { status: 'Confirmed', count: 32, fill: '#3b82f6' },
//   { status: 'Processing', count: 24, fill: '#8b5cf6' },
//   { status: 'Shipped', count: 41, fill: '#06b6d4' },
//   { status: 'Delivered', count: 156, fill: '#10b981' },
// ];

// const RECENT_ORDERS = [
//   { id: 'SZ-80312', customer: 'Zara Ahmed', total: 349.99, status: 'Pending', date: 'Jul 27, 2026', items: 2, img: 'https://picsum.photos/seed/ro1/48/48' },
//   { id: 'SZ-80289', customer: 'Mike Torres', total: 89.99, status: 'Confirmed', date: 'Jul 27, 2026', items: 1, img: 'https://picsum.photos/seed/ro2/48/48' },
//   { id: 'SZ-80241', customer: 'Priya Sharma', total: 599.97, status: 'Processing', date: 'Jul 26, 2026', items: 3, img: 'https://picsum.photos/seed/ro3/48/48' },
//   { id: 'SZ-80198', customer: 'James Liu', total: 199.99, status: 'Shipped', date: 'Jul 26, 2026', items: 1, img: 'https://picsum.photos/seed/ro4/48/48' },
//   { id: 'SZ-80172', customer: 'Sara Johnson', total: 129.50, status: 'Delivered', date: 'Jul 25, 2026', items: 2, img: 'https://picsum.photos/seed/ro5/48/48' },
// ];

// const LOW_STOCK = [
//   { id: 1, name: 'Sony WH-1000XM5 Headphones', stock: 3, image: 'https://picsum.photos/seed/ls1/40/40', sku: 'SONY-WH5-BLK' },
//   { id: 2, name: 'Apple AirPods Pro 2nd Gen', stock: 5, image: 'https://picsum.photos/seed/ls2/40/40', sku: 'APPL-APP2-WHT' },
//   { id: 3, name: 'Nike Air Max 270 Running', stock: 2, image: 'https://picsum.photos/seed/ls3/40/40', sku: 'NIKE-AM270-10' },
// ];

// const STATUS_STYLES: Record<string, string> = {
//   Pending: 'bg-amber-100 text-amber-700',
//   Confirmed: 'bg-blue-100 text-blue-700',
//   Processing: 'bg-violet-100 text-violet-700',
//   Shipped: 'bg-cyan-100 text-cyan-700', 
//   Delivered: 'bg-green-100 text-green-700',
// };

// const STATS = [
//   { label: "Today's Revenue", value: '$9,600', change: '+12.4%', up: true, icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
//   { label: 'New Orders', value: '61', change: '+8.2%', up: true, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600' },
//   { label: 'Total Customers', value: '4,821', change: '+3.1%', up: true, icon: Users, color: 'bg-emerald-50 text-emerald-600' },
//   { label: 'Low Stock Items', value: '7', change: '+2 today', up: false, icon: Package, color: 'bg-amber-50 text-amber-600' },
// ];
// // ────────────────────────────────────────────────────────────────────────────

// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-white border border-slate-100 rounded-xl shadow-lg p-3 text-xs">
//         <p className="font-bold text-slate-700 mb-1">{label}</p>
//         {payload.map((p: any) => (
//           <p key={p.dataKey} style={{ color: p.color }} className="font-medium">
//             {p.name}: {p.dataKey === 'revenue' ? `$${p.value.toLocaleString()}` : p.value}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// export default function AdminDashboard() {
//   const totalWeekRevenue = REVENUE_DATA.reduce((s, d) => s + d.revenue, 0);
//   const totalWeekOrders = REVENUE_DATA.reduce((s, d) => s + d.orders, 0);

//   return (
//     <AdminLayout title="Dashboard">
//       {/* Welcome */}
//       <div className="mb-6">
//         <h2 className="text-xl font-extrabold text-slate-900">Good morning, Sarah 👋</h2>
//         <p className="text-sm text-slate-500 mt-0.5">Here's what's happening in your store today.</p>
//       </div>

//       {/* Stat cards */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//         {STATS.map(s => (
//           <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
//             <div className="flex items-center justify-between mb-3">
//               <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center`}>
//                 <s.icon size={18} />
//               </div>
//               <span className={`flex items-center gap-1 text-xs font-semibold ${s.up ? 'text-emerald-600' : 'text-rose-500'}`}>
//                 {s.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
//                 {s.change}
//               </span>
//             </div>
//             <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
//             <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
//           </div>
//         ))}
//       </div>

//       {/* ── Analytics: 2 Charts ──────────────────────────────────────────────── */}
//       <div className="grid lg:grid-cols-2 gap-5 mb-6">

//         {/* Chart 1: Weekly Revenue */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//           <div className="flex items-start justify-between mb-1">
//             <div>
//               <h3 className="text-sm font-bold text-slate-900">Weekly Revenue</h3>
//               <p className="text-xs text-slate-500 mt-0.5">Last 7 days performance</p>
//             </div>
//             <div className="text-right">
//               <p className="text-lg font-extrabold text-blue-600">${totalWeekRevenue.toLocaleString()}</p>
//               <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1 justify-end"><TrendingUp size={11} /> +18.3% vs last week</p>
//             </div>
//           </div>
//           <div className="h-52 mt-3">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={REVENUE_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//                 <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6 }} />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Chart 2: Orders by Status */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//           <div className="flex items-start justify-between mb-1">
//             <div>
//               <h3 className="text-sm font-bold text-slate-900">Orders by Status</h3>
//               <p className="text-xs text-slate-500 mt-0.5">Current order pipeline</p>
//             </div>
//             <div className="text-right">
//               <p className="text-lg font-extrabold text-slate-900">{totalWeekOrders}</p>
//               <p className="text-xs text-slate-500 font-medium">This week</p>
//             </div>
//           </div>
//           <div className="h-52 mt-3">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={ORDER_STATUS_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
//                 <XAxis dataKey="status" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="count" name="Orders" radius={[6, 6, 0, 0]}>
//                   {ORDER_STATUS_DATA.map((entry, i) => (
//                     <rect key={i} fill={entry.fill} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//           {/* Legend */}
//           <div className="flex flex-wrap gap-3 mt-3">
//             {ORDER_STATUS_DATA.map(s => (
//               <div key={s.status} className="flex items-center gap-1.5">
//                 <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: s.fill }} />
//                 <span className="text-[11px] text-slate-500">{s.status} ({s.count})</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Bottom section: Recent Orders + Low Stock */}
//       <div className="grid lg:grid-cols-3 gap-5">

//         {/* Recent Orders */}
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//           <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
//             <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
//               <Clock size={15} className="text-blue-500" /> Recent Orders
//             </h3>
//             <Link href="/admin/orders">
//               <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors">
//                 View all <ChevronRight size={13} />
//               </button>
//             </Link>
//           </div>
//           <div className="divide-y divide-slate-50">
//             {RECENT_ORDERS.map(o => (
//               <Link key={o.id} href={`/admin/orders/${o.id}`}>
//                 <div className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors cursor-pointer">
//                   <img src={o.img} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-bold text-slate-900">{o.id}</p>
//                     <p className="text-xs text-slate-500 truncate">{o.customer} · {o.date}</p>
//                   </div>
//                   <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLES[o.status]}`}>{o.status}</span>
//                   <p className="text-sm font-bold text-slate-900 flex-shrink-0 w-20 text-right">${o.total.toFixed(2)}</p>
//                   <ChevronRight size={14} className="text-slate-300 flex-shrink-0" />
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Low Stock Alerts */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//           <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
//             <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
//               <AlertTriangle size={15} className="text-amber-500" /> Low Stock
//             </h3>
//             <Link href="/admin/inventory">
//               <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors">
//                 Manage <ChevronRight size={13} />
//               </button>
//             </Link>
//           </div>
//           <div className="divide-y divide-slate-50">
//             {LOW_STOCK.map(item => (
//               <Link key={item.id} href="/admin/inventory">
//                 <div className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50/60 transition-colors cursor-pointer">
//                   <img src={item.image} alt="" className="w-9 h-9 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-xs font-semibold text-slate-800 line-clamp-2 leading-snug">{item.name}</p>
//                     <p className="text-[10px] text-slate-400 mt-0.5">{item.sku}</p>
//                   </div>
//                   <span className={`text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0 ${item.stock <= 3 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700'}`}>
//                     {item.stock} left
//                   </span>
//                 </div>
//               </Link>
//             ))}
//           </div>
//           <div className="px-4 py-3 bg-amber-50 border-t border-amber-100">
//             <p className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
//               <AlertTriangle size={12} /> 7 items below minimum stock threshold
//             </p>
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  ShoppingCart, Users, Package, DollarSign,
  TrendingUp, TrendingDown, AlertTriangle, ChevronRight, Clock, Loader2
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import AdminLayout from './components/AdminLayout';
import { dashboardApi } from '../lib/adminapi'; // adjust path to wherever adminapi.ts actually lives

// ─── Types (match the AdminController GetDashboard() response) ─────────────
interface DashboardStats {
  todaysRevenue: number;
  revenueChangePct: number;
  newOrders: number;
  ordersChangePct: number;
  totalCustomers: number;
  customersChangePct: number;
  lowStockItems: number;
}
interface WeeklyRevenuePoint { day: string; revenue: number; orders: number; }
interface OrderStatusCount { status: string; count: number; }
interface RecentOrder { id: number; customer: string; total: number; status: string; date: string; items: number; image: string | null; }
interface LowStockItem { id: number; name: string; sku: string; stock: number; image: string | null; }
interface DashboardResponse {
  stats: DashboardStats;
  weeklyRevenue: WeeklyRevenuePoint[];
  ordersByStatus: OrderStatusCount[];
  recentOrders: RecentOrder[];
  lowStock: LowStockItem[];
}

const STATUS_FILL: Record<string, string> = {
  Pending: '#f59e0b',
  Confirmed: '#3b82f6',
  Processing: '#8b5cf6',
  Shipped: '#06b6d4',
  Delivered: '#10b981',
};

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-violet-100 text-violet-700',
  shipped: 'bg-cyan-100 text-cyan-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-rose-100 text-rose-700',
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-100 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-bold text-slate-700 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color }} className="font-medium">
            {p.name}: {p.dataKey === 'revenue' ? `$${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    dashboardApi.get()
      .then((res: DashboardResponse) => setData(res))
      .catch(() => setError('Could not load dashboard data.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Loader2 size={28} className="mx-auto text-slate-300 mb-3 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading dashboard…</p>
        </div>
      </AdminLayout>
    );
  }

  if (error || !data) {
    return (
      <AdminLayout title="Dashboard">
        <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-16 text-center">
          <AlertTriangle size={32} className="mx-auto text-rose-300 mb-3" />
          <p className="text-sm font-semibold text-rose-500">{error ?? 'Something went wrong.'}</p>
        </div>
      </AdminLayout>
    );
  }

  const { stats, weeklyRevenue, ordersByStatus, recentOrders, lowStock } = data;

  const STATS = [
    { label: "Today's Revenue", value: `$${stats.todaysRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, change: `${stats.revenueChangePct >= 0 ? '+' : ''}${stats.revenueChangePct}%`, up: stats.revenueChangePct >= 0, icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
    { label: 'New Orders', value: String(stats.newOrders), change: `${stats.ordersChangePct >= 0 ? '+' : ''}${stats.ordersChangePct}%`, up: stats.ordersChangePct >= 0, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600' },
    { label: 'Total Customers', value: stats.totalCustomers.toLocaleString(), change: `${stats.customersChangePct >= 0 ? '+' : ''}${stats.customersChangePct}%`, up: stats.customersChangePct >= 0, icon: Users, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Low Stock Items', value: String(stats.lowStockItems), change: 'vs threshold', up: false, icon: Package, color: 'bg-amber-50 text-amber-600' },
  ];

  const totalWeekRevenue = weeklyRevenue.reduce((s, d) => s + d.revenue, 0);
  const totalWeekOrders = weeklyRevenue.reduce((s, d) => s + d.orders, 0);

  return (
    <AdminLayout title="Dashboard">
      {/* Welcome */}
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Good morning 👋</h2>
        <p className="text-sm text-slate-500 mt-0.5">Here's what's happening in your store today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center`}>
                <s.icon size={18} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${s.up ? 'text-emerald-600' : 'text-rose-500'}`}>
                {s.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                {s.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Analytics: 2 Charts ──────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-2 gap-5 mb-6">

        {/* Chart 1: Weekly Revenue */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Weekly Revenue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Last 7 days performance</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-extrabold text-blue-600">${totalWeekRevenue.toLocaleString()}</p>
              <p className="text-xs text-slate-500 font-medium">{totalWeekOrders} orders</p>
            </div>
          </div>
          <div className="h-52 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyRevenue} margin={{ top: 8, right: 4, bottom: 0, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Orders by Status */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Orders by Status</h3>
              <p className="text-xs text-slate-500 mt-0.5">Current order pipeline</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-extrabold text-slate-900">{ordersByStatus.reduce((s, d) => s + d.count, 0)}</p>
              <p className="text-xs text-slate-500 font-medium">Active orders</p>
            </div>
          </div>
          <div className="h-52 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersByStatus} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="status" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Orders" radius={[6, 6, 0, 0]}>
                  {ordersByStatus.map((entry, i) => (
                    <Cell key={i} fill={STATUS_FILL[entry.status] ?? '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-3">
            {ordersByStatus.map(s => (
              <div key={s.status} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: STATUS_FILL[s.status] ?? '#94a3b8' }} />
                <span className="text-[11px] text-slate-500">{s.status} ({s.count})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section: Recent Orders + Low Stock */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock size={15} className="text-blue-500" /> Recent Orders
            </h3>
            <Link href="/admin/orders">
              <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors">
                View all <ChevronRight size={13} />
              </button>
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentOrders.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-400">No orders yet</p>
            ) : recentOrders.map(o => (
              <Link key={o.id} href={`/admin/orders/${o.id}`}>
                <div className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors cursor-pointer">
                  <img src={o.image ?? 'https://placehold.co/48x48?text=%20'} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900">#{o.id}</p>
                    <p className="text-xs text-slate-500 truncate">{o.customer} · {new Date(o.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLES[o.status] ?? 'bg-slate-100 text-slate-600'}`}>{capitalize(o.status)}</span>
                  <p className="text-sm font-bold text-slate-900 flex-shrink-0 w-20 text-right">${o.total.toFixed(2)}</p>
                  <ChevronRight size={14} className="text-slate-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle size={15} className="text-amber-500" /> Low Stock
            </h3>
            <Link href="/admin/inventory">
              <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors">
                Manage <ChevronRight size={13} />
              </button>
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {lowStock.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-400">All stock levels are healthy</p>
            ) : lowStock.map(item => (
              <Link key={item.id} href="/admin/inventory">
                <div className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50/60 transition-colors cursor-pointer">
                  <img src={item.image ?? 'https://placehold.co/40x40?text=%20'} alt="" className="w-9 h-9 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 line-clamp-2 leading-snug">{item.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{item.sku}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0 ${item.stock <= 3 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700'}`}>
                    {item.stock} left
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="px-4 py-3 bg-amber-50 border-t border-amber-100">
            <p className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
              <AlertTriangle size={12} /> {stats.lowStockItems} items below minimum stock threshold
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}