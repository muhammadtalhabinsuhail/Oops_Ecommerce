// import { useEffect, useState } from 'react';
// import { Link } from 'wouter';
// import { Package, Heart, MapPin, Star, TrendingUp, ChevronRight, Clock } from 'lucide-react';
// import ProfileLayout from '@/components/ProfileLayout';
// import { toast } from 'sonner';
// import { resolveAssetUrl } from '../../lib/auth-api';
// import { profileApi, DashboardSummary } from './lib/profile-api';
// import { useRequireAuth } from './lib/use-require-auth';

// const STATUS_STYLES: Record<string, string> = {
//   delivered: 'bg-green-100 text-green-700',
//   shipped: 'bg-blue-100 text-blue-700',
//   'in transit': 'bg-blue-100 text-blue-700',
//   processing: 'bg-amber-100 text-amber-700',
//   pending: 'bg-amber-100 text-amber-700',
//   cancelled: 'bg-red-100 text-red-700',
//   refunded: 'bg-slate-100 text-slate-600',
// };

// function statusStyle(status: string) {
//   return STATUS_STYLES[status.toLowerCase()] || 'bg-slate-100 text-slate-600';
// }

// function formatMoney(n: number) {
//   return `$${n.toFixed(2)}`;
// }

// function formatMemberSince(iso: string) {
//   return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
// }

// const QUICK_LINKS = [
//   { icon: Package, label: 'My Orders', sub: 'View history', href: '/profile/orders', color: 'bg-indigo-50 text-indigo-600' },
//   { icon: Heart, label: 'Wishlist', sub: 'Saved items', href: '/wishlist', color: 'bg-rose-50 text-rose-500' },
//   { icon: MapPin, label: 'Address', sub: 'Shipping details', href: '/profile/addresses', color: 'bg-emerald-50 text-emerald-600' },
//   { icon: Star, label: 'Reviews', sub: 'Your ratings', href: '/profile', color: 'bg-amber-50 text-amber-500' },
// ];

// export default function Dashboard() {
//   const { ready } = useRequireAuth();
//   const [summary, setSummary] = useState<DashboardSummary | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!ready) return;
//     (async () => {
//       try {
//         const result = await profileApi.getDashboard();
//         if (result.success && result.data) setSummary(result.data);
//         else toast.error(result.message || 'Could not load your dashboard');
//       } catch (err) {
//         toast.error(err instanceof Error ? err.message : 'Could not load your dashboard');
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [ready]);

//   if (!ready || loading || !summary) {
//     return (
//       <ProfileLayout title="Dashboard">
//         <div className="animate-pulse space-y-6">
//           <div className="h-28 bg-slate-100 rounded-2xl" />
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//             {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-slate-100 rounded-xl" />)}
//           </div>
//           <div className="h-64 bg-slate-100 rounded-2xl" />
//         </div>
//       </ProfileLayout>
//     );
//   }

//   const stats = [
//     { label: 'Total Orders', value: String(summary.totalOrders), icon: Package, color: 'text-indigo-600' },
//     { label: 'Total Spent', value: formatMoney(summary.totalSpent), icon: TrendingUp, color: 'text-green-600' },
//     { label: 'Wishlist Items', value: String(summary.wishlistCount), icon: Heart, color: 'text-rose-500' },
//     { label: 'Reviews Given', value: String(summary.reviewCount), icon: Star, color: 'text-amber-500' },
//   ];

//   return (
//     <ProfileLayout title="Dashboard">
//       {/* Welcome banner */}
//       <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 mb-6 flex items-center justify-between">
//         <div>
//           <p className="text-indigo-200 text-xs font-semibold mb-1">Welcome back 👋</p>
//           <h1 className="text-xl font-extrabold text-white">{summary.fullName}</h1>
//           <p className="text-indigo-200 text-sm">
//             Member since {formatMemberSince(summary.memberSince)}
//             {summary.tier ? ` · ${summary.tier.tierName} Member` : ''}
//           </p>
//         </div>
//         <img
//           src={resolveAssetUrl(summary.avatarUrl) || `https://i.pravatar.cc/80?u=${summary.email}`}
//           alt="Avatar"
//           className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/30"
//         />
//       </div>

//       {/* Stats row */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
//         {stats.map(s => (
//           <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
//             <s.icon size={18} className={`mx-auto mb-1.5 ${s.color}`} />
//             <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
//             <p className="text-xs text-slate-500 font-medium">{s.label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Quick links */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
//         {QUICK_LINKS.map(q => (
//           <Link key={q.label} href={q.href}>
//             <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
//               <div className={`w-9 h-9 rounded-xl ${q.color} flex items-center justify-center flex-shrink-0`}>
//                 <q.icon size={17} />
//               </div>
//               <div className="min-w-0">
//                 <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">{q.label}</p>
//                 <p className="text-xs text-slate-400">{q.sub}</p>
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* Recent orders */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//         <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
//           <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
//             <Clock size={16} className="text-indigo-500" /> Recent Orders
//           </h2>
//           <Link href="/profile/orders">
//             <button className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold flex items-center gap-1 transition-colors">
//               View all <ChevronRight size={13} />
//             </button>
//           </Link>
//         </div>

//         {summary.recentOrders.length === 0 ? (
//           <div className="px-5 py-10 text-center">
//             <Package size={28} className="mx-auto text-slate-200 mb-2" />
//             <p className="text-sm text-slate-500">No orders yet</p>
//           </div>
//         ) : (
//           <div className="divide-y divide-slate-50">
//             {summary.recentOrders.map(o => (
//               <Link key={o.id} href={`/profile/orders/${o.id}`}>
//                 <div className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/50 transition-colors cursor-pointer">
//                   <img
//                     src={resolveAssetUrl(o.thumbnailUrl) || 'https://placehold.co/48x48?text=%20'}
//                     alt=""
//                     className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-slate-100"
//                   />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-bold text-slate-900">Order #{o.id}</p>
//                     <p className="text-xs text-slate-500">
//                       {new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {o.itemCount} item{o.itemCount !== 1 ? 's' : ''}
//                     </p>
//                   </div>
//                   <div className="text-right flex-shrink-0">
//                     <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-1 capitalize ${statusStyle(o.status)}`}>{o.status}</span>
//                     <p className="text-sm font-bold text-slate-900">{formatMoney(o.totalAmount)}</p>
//                   </div>
//                   <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </ProfileLayout>
//   );
// }



import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Package, Heart, MapPin, Star, TrendingUp, ChevronRight, Clock } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { toast } from 'sonner';
import { resolveAssetUrl } from './lib/auth-api';
import { profileApi, DashboardSummary } from './lib/profile-api';
import { useRequireAuth } from './lib/use-require-auth';

const STATUS_STYLES: Record<string, string> = {
  delivered: 'bg-green-100 text-green-700',
  shipped: 'bg-blue-100 text-blue-700',
  'in transit': 'bg-blue-100 text-blue-700',
  processing: 'bg-amber-100 text-amber-700',
  pending: 'bg-amber-100 text-amber-700',
  cancelled: 'bg-red-100 text-red-700',
  refunded: 'bg-slate-100 text-slate-600',
};

function statusStyle(status: string) {
  return STATUS_STYLES[status.toLowerCase()] || 'bg-slate-100 text-slate-600';
}

function formatMoney(n: number) {
  return `$${n.toFixed(2)}`;
}

function formatMemberSince(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const QUICK_LINKS = [
  { icon: Package, label: 'My Orders', sub: 'View history', href: '/profile/orders', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Heart, label: 'Wishlist', sub: 'Saved items', href: '/wishlist', color: 'bg-rose-50 text-rose-500' },
  { icon: MapPin, label: 'Address', sub: 'Shipping details', href: '/profile/addresses', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Star, label: 'Reviews', sub: 'Your ratings', href: '/profile', color: 'bg-amber-50 text-amber-500' },
];

export default function Dashboard() {
  const { ready } = useRequireAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) return;
    (async () => {
      try {
        const result = await profileApi.getDashboard();
        if (result.success && result.data) setSummary(result.data);
        else toast.error(result.message || 'Could not load your dashboard');
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Could not load your dashboard');
      } finally {
        setLoading(false);
      }
    })();
  }, [ready]);

  if (!ready || loading || !summary) {
    return (
      <ProfileLayout title="Dashboard">
        <div className="animate-pulse space-y-6">
          <div className="h-28 bg-slate-100 rounded-2xl" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-slate-100 rounded-xl" />)}
          </div>
          <div className="h-64 bg-slate-100 rounded-2xl" />
        </div>
      </ProfileLayout>
    );
  }

  const stats = [
    { label: 'Total Orders', value: String(summary.totalOrders), icon: Package, color: 'text-indigo-600' },
    { label: 'Total Spent', value: formatMoney(summary.totalSpent), icon: TrendingUp, color: 'text-green-600' },
    { label: 'Wishlist Items', value: String(summary.wishlistCount), icon: Heart, color: 'text-rose-500' },
    { label: 'Reviews Given', value: String(summary.reviewCount), icon: Star, color: 'text-amber-500' },
  ];

  return (
    <ProfileLayout title="Dashboard">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 mb-6 flex items-center justify-between">
        <div>
          <p className="text-indigo-200 text-xs font-semibold mb-1">Welcome back 👋</p>
          <h1 className="text-xl font-extrabold text-white">{summary.fullName}</h1>
          <p className="text-indigo-200 text-sm">
            Member since {formatMemberSince(summary.memberSince)}
            {summary.tier ? ` · ${summary.tier.tierName} Member` : ''}
          </p>
        </div>
        <img
          src={resolveAssetUrl(summary.avatarUrl) || `https://i.pravatar.cc/80?u=${summary.email}`}
          alt="Avatar"
          className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/30"
        />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
            <s.icon size={18} className={`mx-auto mb-1.5 ${s.color}`} />
            <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {QUICK_LINKS.map(q => (
          <Link key={q.label} href={q.href}>
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl ${q.color} flex items-center justify-center flex-shrink-0`}>
                <q.icon size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">{q.label}</p>
                <p className="text-xs text-slate-400">{q.sub}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock size={16} className="text-indigo-500" /> Recent Orders
          </h2>
          <Link href="/profile/orders">
            <button className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold flex items-center gap-1 transition-colors">
              View all <ChevronRight size={13} />
            </button>
          </Link>
        </div>

        {summary.recentOrders.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <Package size={28} className="mx-auto text-slate-200 mb-2" />
            <p className="text-sm text-slate-500">No orders yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {summary.recentOrders.map(o => (
              <Link key={o.id} href={`/profile/orders/${o.id}`}>
                <div className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/50 transition-colors cursor-pointer">
                  <img
                    src={resolveAssetUrl(o.thumbnailUrl) || 'https://placehold.co/48x48?text=%20'}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-slate-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900">Order #{o.id}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {o.itemCount} item{o.itemCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-1 capitalize ${statusStyle(o.status)}`}>{o.status}</span>
                    <p className="text-sm font-bold text-slate-900">{formatMoney(o.totalAmount)}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </ProfileLayout>
  );
}
