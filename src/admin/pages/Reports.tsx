// import { useState } from 'react';
// import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
// import { TrendingUp, Download, Calendar, Package, DollarSign, ShoppingCart } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';

// // ─── Mock Data ───────────────────────────────────────────────────────────────
// const DAILY_DATA = [
//   { hour: '6am', revenue: 320, orders: 4 },
//   { hour: '8am', revenue: 890, orders: 11 },
//   { hour: '10am', revenue: 1540, orders: 19 },
//   { hour: '12pm', revenue: 2210, orders: 27 },
//   { hour: '2pm', revenue: 1870, orders: 23 },
//   { hour: '4pm', revenue: 1430, orders: 18 },
//   { hour: '6pm', revenue: 980, orders: 12 },
//   { hour: '8pm', revenue: 760, orders: 9 },
//   { hour: '10pm', revenue: 390, orders: 5 },
// ];

// const WEEKLY_DATA = [
//   { day: 'Mon Jul 21', revenue: 4200, orders: 28, avgOrder: 150 },
//   { day: 'Tue Jul 22', revenue: 5800, orders: 36, avgOrder: 161 },
//   { day: 'Wed Jul 23', revenue: 4900, orders: 31, avgOrder: 158 },
//   { day: 'Thu Jul 24', revenue: 7200, orders: 48, avgOrder: 150 },
//   { day: 'Fri Jul 25', revenue: 8900, orders: 57, avgOrder: 156 },
//   { day: 'Sat Jul 26', revenue: 11400, orders: 72, avgOrder: 158 },
//   { day: 'Sun Jul 27', revenue: 9600, orders: 61, avgOrder: 157 },
// ];

// const INVENTORY_REPORT = [
//   { category: 'Electronics', total: 87, inStock: 71, lowStock: 9, outOfStock: 7, value: 184200 },
//   { category: 'Fashion', total: 214, inStock: 198, lowStock: 12, outOfStock: 4, value: 21400 },
//   { category: 'Home & Kitchen', total: 132, inStock: 119, lowStock: 8, outOfStock: 5, value: 64800 },
//   { category: 'Sports', total: 96, inStock: 88, lowStock: 6, outOfStock: 2, value: 38400 },
//   { category: 'Books', total: 341, inStock: 336, lowStock: 3, outOfStock: 2, value: 5115 },
//   { category: 'Beauty', total: 78, inStock: 73, lowStock: 4, outOfStock: 1, value: 7800 },
// ];
// // ─────────────────────────────────────────────────────────────────────────────

// const TABS = ['Daily Sales', 'Weekly Sales', 'Inventory Report'] as const;
// type Tab = typeof TABS[number];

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

// export default function AdminReports() {
//   const [tab, setTab] = useState<Tab>('Daily Sales');

//   const dailyTotal = DAILY_DATA.reduce((s, d) => s + d.revenue, 0);
//   const dailyOrders = DAILY_DATA.reduce((s, d) => s + d.orders, 0);
//   const weekTotal = WEEKLY_DATA.reduce((s, d) => s + d.revenue, 0);
//   const weekOrders = WEEKLY_DATA.reduce((s, d) => s + d.orders, 0);
//   const invTotal = INVENTORY_REPORT.reduce((s, c) => s + c.total, 0);
//   const invValue = INVENTORY_REPORT.reduce((s, c) => s + c.value, 0);
//   const invLow = INVENTORY_REPORT.reduce((s, c) => s + c.lowStock + c.outOfStock, 0);

//   return (
//     <AdminLayout title="Reports">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h2 className="text-xl font-extrabold text-slate-900">Reports</h2>
//           <p className="text-sm text-slate-500 mt-0.5">Operational insights and sales data</p>
//         </div>
//         <button className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
//           <Download size={15} /> Export CSV
//         </button>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6 overflow-x-auto">
//         {TABS.map(t => (
//           <button
//             key={t}
//             onClick={() => setTab(t)}
//             className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
//           >
//             {t}
//           </button>
//         ))}
//       </div>

//       {/* ── Daily Sales ──────────────────────────────────────────────────────── */}
//       {tab === 'Daily Sales' && (
//         <div className="space-y-5">
//           {/* KPIs */}
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//             {[
//               { label: "Today's Revenue", value: `$${dailyTotal.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-blue-600', change: '+8.3%' },
//               { label: "Today's Orders", value: dailyOrders, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600', change: '+5.1%' },
//               { label: 'Avg Order Value', value: `$${(dailyTotal / dailyOrders).toFixed(2)}`, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', change: '+3.0%' },
//               { label: 'Peak Hour', value: '12pm', icon: Calendar, color: 'bg-amber-50 text-amber-600', change: '$2,210' },
//             ].map(s => (
//               <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
//                 <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
//                   <s.icon size={16} />
//                 </div>
//                 <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
//                 <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
//                 <p className="text-xs text-emerald-600 font-semibold mt-1">{s.change}</p>
//               </div>
//             ))}
//           </div>

//           {/* Chart */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-1">Revenue by Hour — Today (Jul 27, 2026)</h3>
//             <p className="text-xs text-slate-500 mb-4">Hourly sales performance throughout the day</p>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={DAILY_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
//                   <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
//                   <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(1)}k`} />
//                   <Tooltip content={<CustomTooltip />} />
//                   <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]}>
//                     {DAILY_DATA.map((_, i) => <Cell key={i} fill={i === 3 ? '#1d4ed8' : '#93c5fd'} />)}
//                   </Bar>
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Orders by hour table */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//             <div className="px-5 py-4 border-b border-slate-100">
//               <h3 className="text-sm font-bold text-slate-900">Hourly Breakdown</h3>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b border-slate-100 bg-slate-50/60">
//                     <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Hour</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Orders</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Revenue</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Avg/Order</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-50">
//                   {DAILY_DATA.map(d => (
//                     <tr key={d.hour} className={`hover:bg-slate-50/40 ${d.revenue === Math.max(...DAILY_DATA.map(x => x.revenue)) ? 'bg-blue-50/30' : ''}`}>
//                       <td className="px-5 py-3 font-medium text-slate-700">{d.hour}</td>
//                       <td className="px-4 py-3 text-right font-semibold text-slate-900">{d.orders}</td>
//                       <td className="px-4 py-3 text-right font-bold text-slate-900">${d.revenue.toLocaleString()}</td>
//                       <td className="px-4 py-3 text-right text-slate-600">${(d.revenue / d.orders).toFixed(2)}</td>
//                     </tr>
//                   ))}
//                   <tr className="bg-blue-50/50 border-t border-blue-100">
//                     <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
//                     <td className="px-4 py-3 text-right font-extrabold text-slate-900">{dailyOrders}</td>
//                     <td className="px-4 py-3 text-right font-extrabold text-blue-700">${dailyTotal.toLocaleString()}</td>
//                     <td className="px-4 py-3 text-right font-bold text-slate-900">${(dailyTotal / dailyOrders).toFixed(2)}</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ── Weekly Sales ─────────────────────────────────────────────────────── */}
//       {tab === 'Weekly Sales' && (
//         <div className="space-y-5">
//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//             {[
//               { label: 'Week Revenue', value: `$${weekTotal.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-blue-600', change: '+18.3% vs last week' },
//               { label: 'Week Orders', value: weekOrders, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600', change: '+14.1% vs last week' },
//               { label: 'Best Day', value: 'Saturday', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', change: '$11,400 revenue' },
//             ].map(s => (
//               <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
//                 <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
//                   <s.icon size={16} />
//                 </div>
//                 <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
//                 <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
//                 <p className="text-xs text-emerald-600 font-semibold mt-1">{s.change}</p>
//               </div>
//             ))}
//           </div>

//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-1">Weekly Revenue Trend</h3>
//             <p className="text-xs text-slate-500 mb-4">Jul 21 – Jul 27, 2026</p>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={WEEKLY_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//                   <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]} />
//                   <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
//                   <Tooltip content={<CustomTooltip />} />
//                   <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6 }} />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//             <div className="px-5 py-4 border-b border-slate-100">
//               <h3 className="text-sm font-bold text-slate-900">Daily Breakdown</h3>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b border-slate-100 bg-slate-50/60">
//                     <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Day</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Orders</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Revenue</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Avg/Order</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-50">
//                   {WEEKLY_DATA.map(d => (
//                     <tr key={d.day} className={`hover:bg-slate-50/40 ${d.revenue === Math.max(...WEEKLY_DATA.map(x => x.revenue)) ? 'bg-blue-50/30' : ''}`}>
//                       <td className="px-5 py-3 font-medium text-slate-700">{d.day}</td>
//                       <td className="px-4 py-3 text-right font-semibold text-slate-900">{d.orders}</td>
//                       <td className="px-4 py-3 text-right font-bold text-slate-900">${d.revenue.toLocaleString()}</td>
//                       <td className="px-4 py-3 text-right text-slate-600 hidden sm:table-cell">${d.avgOrder}</td>
//                     </tr>
//                   ))}
//                   <tr className="bg-blue-50/50 border-t border-blue-100">
//                     <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
//                     <td className="px-4 py-3 text-right font-extrabold text-slate-900">{weekOrders}</td>
//                     <td className="px-4 py-3 text-right font-extrabold text-blue-700">${weekTotal.toLocaleString()}</td>
//                     <td className="px-4 py-3 text-right font-bold text-slate-900 hidden sm:table-cell">${(weekTotal / weekOrders).toFixed(2)}</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ── Inventory Report ─────────────────────────────────────────────────── */}
//       {tab === 'Inventory Report' && (
//         <div className="space-y-5">
//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//             {[
//               { label: 'Total Products', value: invTotal, icon: Package, color: 'bg-blue-50 text-blue-600' },
//               { label: 'Inventory Value', value: `$${invValue.toLocaleString()}`, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
//               { label: 'Items Needing Attention', value: invLow, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
//             ].map(s => (
//               <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
//                 <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
//                   <s.icon size={16} />
//                 </div>
//                 <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
//                 <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
//               </div>
//             ))}
//           </div>

//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//             <div className="px-5 py-4 border-b border-slate-100">
//               <h3 className="text-sm font-bold text-slate-900">Stock Status by Category</h3>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b border-slate-100 bg-slate-50/60">
//                     <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
//                     <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
//                     <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">In Stock</th>
//                     <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Low Stock</th>
//                     <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Out of Stock</th>
//                     <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Est. Value</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-50">
//                   {INVENTORY_REPORT.map(r => (
//                     <tr key={r.category} className="hover:bg-slate-50/40 transition-colors">
//                       <td className="px-5 py-3.5 font-semibold text-slate-900">{r.category}</td>
//                       <td className="px-4 py-3.5 text-center font-bold text-slate-900">{r.total}</td>
//                       <td className="px-4 py-3.5 text-center"><span className="text-green-700 font-semibold">{r.inStock}</span></td>
//                       <td className="px-4 py-3.5 text-center"><span className={`font-semibold ${r.lowStock > 0 ? 'text-amber-600' : 'text-slate-400'}`}>{r.lowStock}</span></td>
//                       <td className="px-4 py-3.5 text-center"><span className={`font-semibold ${r.outOfStock > 0 ? 'text-red-600' : 'text-slate-400'}`}>{r.outOfStock}</span></td>
//                       <td className="px-4 py-3.5 text-right font-semibold text-slate-700 hidden sm:table-cell">${r.value.toLocaleString()}</td>
//                     </tr>
//                   ))}
//                   <tr className="bg-blue-50/50 border-t border-blue-100">
//                     <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
//                     <td className="px-4 py-3 text-center font-extrabold text-slate-900">{invTotal}</td>
//                     <td className="px-4 py-3 text-center font-extrabold text-green-700">{INVENTORY_REPORT.reduce((s, c) => s + c.inStock, 0)}</td>
//                     <td className="px-4 py-3 text-center font-extrabold text-amber-600">{INVENTORY_REPORT.reduce((s, c) => s + c.lowStock, 0)}</td>
//                     <td className="px-4 py-3 text-center font-extrabold text-red-600">{INVENTORY_REPORT.reduce((s, c) => s + c.outOfStock, 0)}</td>
//                     <td className="px-4 py-3 text-right font-extrabold text-blue-700 hidden sm:table-cell">${invValue.toLocaleString()}</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }



import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Download, Calendar, Package, DollarSign, ShoppingCart, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { getReportsPage, ReportsApiError, type ReportsPage } from '../../lib/adminapi';
// ⚠ adjust the two import paths above to match where AdminLayout.tsx and reportsApi.ts
//   actually live relative to this file in your project.

const TABS = ['Daily Sales', 'Weekly Sales', 'Inventory Report'] as const;
type Tab = typeof TABS[number];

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

function exportCsv(rows: Record<string, any>[], filename: string) {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => r[h]).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminReports() {
  const [tab, setTab] = useState<Tab>('Daily Sales');
  const [data, setData] = useState<ReportsPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getReportsPage()
      .then(res => { if (!cancelled) { setData(res); setError(null); } })
      .catch(err => { if (!cancelled) setError(err instanceof ReportsApiError ? err.message : 'Failed to load reports.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Reports">
        <div className="flex items-center justify-center py-24 text-slate-400 gap-2">
          <Loader2 size={18} className="animate-spin" /> Loading reports…
        </div>
      </AdminLayout>
    );
  }

  if (error || !data) {
    return (
      <AdminLayout title="Reports">
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-sm">
          {error || 'No report data available.'}
        </div>
      </AdminLayout>
    );
  }

  const DAILY_DATA = data.daily;
  const WEEKLY_DATA = data.weekly;
  const INVENTORY_REPORT = data.inventory;

  const dailyTotal = DAILY_DATA.reduce((s, d) => s + d.revenue, 0);
  const dailyOrders = DAILY_DATA.reduce((s, d) => s + d.orders, 0);
  const peakBucket = DAILY_DATA.reduce((best, d) => (d.revenue > best.revenue ? d : best), DAILY_DATA[0] ?? { hour: '—', revenue: 0, orders: 0 });

  const weekTotal = WEEKLY_DATA.reduce((s, d) => s + d.revenue, 0);
  const weekOrders = WEEKLY_DATA.reduce((s, d) => s + d.orders, 0);
  const bestDay = WEEKLY_DATA.reduce((best, d) => (d.revenue > best.revenue ? d : best), WEEKLY_DATA[0] ?? { day: '—', revenue: 0, orders: 0, avgOrder: 0 });

  const invTotal = INVENTORY_REPORT.reduce((s, c) => s + c.total, 0);
  const invValue = INVENTORY_REPORT.reduce((s, c) => s + c.value, 0);
  const invLow = INVENTORY_REPORT.reduce((s, c) => s + c.lowStock + c.outOfStock, 0);

  const handleExport = () => {
    if (tab === 'Daily Sales') exportCsv(DAILY_DATA, 'daily-sales.csv');
    else if (tab === 'Weekly Sales') exportCsv(WEEKLY_DATA, 'weekly-sales.csv');
    else exportCsv(INVENTORY_REPORT, 'inventory-report.csv');
  };

  return (
    <AdminLayout title="Reports">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Reports</h2>
          <p className="text-sm text-slate-500 mt-0.5">Operational insights and sales data — live from the database</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Daily Sales ──────────────────────────────────────────────────────── */}
      {tab === 'Daily Sales' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Today's Revenue", value: `$${dailyTotal.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
              { label: "Today's Orders", value: dailyOrders, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600' },
              { label: 'Avg Order Value', value: dailyOrders ? `$${(dailyTotal / dailyOrders).toFixed(2)}` : '$0.00', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
              { label: 'Peak Slot', value: peakBucket.hour, icon: Calendar, color: 'bg-amber-50 text-amber-600' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
                  <s.icon size={16} />
                </div>
                <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Revenue by Hour — Today</h3>
            <p className="text-xs text-slate-500 mb-4">Hourly sales performance throughout the day</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DAILY_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(1)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]}>
                    {DAILY_DATA.map((d, i) => <Cell key={i} fill={d.hour === peakBucket.hour ? '#1d4ed8' : '#93c5fd'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Hourly Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Hour</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Orders</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Revenue</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Avg/Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {DAILY_DATA.map(d => (
                    <tr key={d.hour} className={`hover:bg-slate-50/40 ${d.hour === peakBucket.hour ? 'bg-blue-50/30' : ''}`}>
                      <td className="px-5 py-3 font-medium text-slate-700">{d.hour}</td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900">{d.orders}</td>
                      <td className="px-4 py-3 text-right font-bold text-slate-900">${d.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-slate-600">${d.orders ? (d.revenue / d.orders).toFixed(2) : '0.00'}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/50 border-t border-blue-100">
                    <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
                    <td className="px-4 py-3 text-right font-extrabold text-slate-900">{dailyOrders}</td>
                    <td className="px-4 py-3 text-right font-extrabold text-blue-700">${dailyTotal.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right font-bold text-slate-900">${dailyOrders ? (dailyTotal / dailyOrders).toFixed(2) : '0.00'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Weekly Sales ─────────────────────────────────────────────────────── */}
      {tab === 'Weekly Sales' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Week Revenue', value: `$${weekTotal.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
              { label: 'Week Orders', value: weekOrders, icon: ShoppingCart, color: 'bg-violet-50 text-violet-600' },
              { label: 'Best Day', value: bestDay.day.split(' ')[0], icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
                  <s.icon size={16} />
                </div>
                <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                {s.label === 'Best Day' && <p className="text-xs text-emerald-600 font-semibold mt-1">${bestDay.revenue.toLocaleString()} revenue</p>}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Weekly Revenue Trend</h3>
            <p className="text-xs text-slate-500 mb-4">Last 7 days</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={WEEKLY_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Daily Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Day</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Orders</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Revenue</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Avg/Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {WEEKLY_DATA.map(d => (
                    <tr key={d.day} className={`hover:bg-slate-50/40 ${d.day === bestDay.day ? 'bg-blue-50/30' : ''}`}>
                      <td className="px-5 py-3 font-medium text-slate-700">{d.day}</td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900">{d.orders}</td>
                      <td className="px-4 py-3 text-right font-bold text-slate-900">${d.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-slate-600 hidden sm:table-cell">${d.avgOrder.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/50 border-t border-blue-100">
                    <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
                    <td className="px-4 py-3 text-right font-extrabold text-slate-900">{weekOrders}</td>
                    <td className="px-4 py-3 text-right font-extrabold text-blue-700">${weekTotal.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right font-bold text-slate-900 hidden sm:table-cell">${weekOrders ? (weekTotal / weekOrders).toFixed(2) : '0.00'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Inventory Report ─────────────────────────────────────────────────── */}
      {tab === 'Inventory Report' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Total Products', value: invTotal, icon: Package, color: 'bg-blue-50 text-blue-600' },
              { label: 'Inventory Value', value: `$${invValue.toLocaleString()}`, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
              { label: 'Items Needing Attention', value: invLow, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
                  <s.icon size={16} />
                </div>
                <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Stock Status by Category</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">In Stock</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Low Stock</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Out of Stock</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Est. Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {INVENTORY_REPORT.length === 0 ? (
                    <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">No products found.</td></tr>
                  ) : INVENTORY_REPORT.map(r => (
                    <tr key={r.category} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">{r.category}</td>
                      <td className="px-4 py-3.5 text-center font-bold text-slate-900">{r.total}</td>
                      <td className="px-4 py-3.5 text-center"><span className="text-green-700 font-semibold">{r.inStock}</span></td>
                      <td className="px-4 py-3.5 text-center"><span className={`font-semibold ${r.lowStock > 0 ? 'text-amber-600' : 'text-slate-400'}`}>{r.lowStock}</span></td>
                      <td className="px-4 py-3.5 text-center"><span className={`font-semibold ${r.outOfStock > 0 ? 'text-red-600' : 'text-slate-400'}`}>{r.outOfStock}</span></td>
                      <td className="px-4 py-3.5 text-right font-semibold text-slate-700 hidden sm:table-cell">${r.value.toLocaleString()}</td>
                    </tr>
                  ))}
                  {INVENTORY_REPORT.length > 0 && (
                    <tr className="bg-blue-50/50 border-t border-blue-100">
                      <td className="px-5 py-3 font-extrabold text-slate-900">Total</td>
                      <td className="px-4 py-3 text-center font-extrabold text-slate-900">{invTotal}</td>
                      <td className="px-4 py-3 text-center font-extrabold text-green-700">{INVENTORY_REPORT.reduce((s, c) => s + c.inStock, 0)}</td>
                      <td className="px-4 py-3 text-center font-extrabold text-amber-600">{INVENTORY_REPORT.reduce((s, c) => s + c.lowStock, 0)}</td>
                      <td className="px-4 py-3 text-center font-extrabold text-red-600">{INVENTORY_REPORT.reduce((s, c) => s + c.outOfStock, 0)}</td>
                      <td className="px-4 py-3 text-right font-extrabold text-blue-700 hidden sm:table-cell">${invValue.toLocaleString()}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}