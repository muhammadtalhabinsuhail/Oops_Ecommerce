import { Link } from 'wouter';
import { Package, Heart, MapPin, Star, TrendingUp, ChevronRight, Clock } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';

const RECENT_ORDERS = [
  { id: 'SZ-78234', date: 'Jul 20, 2025', status: 'Delivered', total: 279.99, items: 2, img: 'https://picsum.photos/seed/ord1/60/60' },
  { id: 'SZ-78105', date: 'Jul 12, 2025', status: 'In Transit', total: 89.99, items: 1, img: 'https://picsum.photos/seed/ord2/60/60' },
  { id: 'SZ-77901', date: 'Jun 30, 2025', status: 'Processing', total: 449.97, items: 3, img: 'https://picsum.photos/seed/ord3/60/60' },
];

const STATUS_STYLES: Record<string, string> = {
  'Delivered': 'bg-green-100 text-green-700',
  'In Transit': 'bg-blue-100 text-blue-700',
  'Processing': 'bg-amber-100 text-amber-700',
  'Cancelled': 'bg-red-100 text-red-700',
};

const QUICK_LINKS = [
  { icon: Package, label: 'My Orders', sub: '12 total', href: '/profile/orders', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Heart, label: 'Wishlist', sub: '8 items', href: '/wishlist', color: 'bg-rose-50 text-rose-500' },
  { icon: MapPin, label: 'Addresses', sub: '2 saved', href: '/profile/addresses', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Star, label: 'Reviews', sub: '4 written', href: '/profile', color: 'bg-amber-50 text-amber-500' },
];

export default function Dashboard() {
  return (
    <ProfileLayout title="Dashboard">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 mb-6 flex items-center justify-between">
        <div>
          <p className="text-indigo-200 text-xs font-semibold mb-1">Welcome back 👋</p>
          <h1 className="text-xl font-extrabold text-white">Alex Johnson</h1>
          <p className="text-indigo-200 text-sm">Member since Jan 2023 · Gold Member</p>
        </div>
        <img src="https://i.pravatar.cc/80?u=alex-shop" alt="Avatar" className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/30" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Orders', value: '12', icon: Package, color: 'text-indigo-600' },
          { label: 'Total Spent', value: '$1,842', icon: TrendingUp, color: 'text-green-600' },
          { label: 'Wishlist Items', value: '8', icon: Heart, color: 'text-rose-500' },
          { label: 'Reviews Given', value: '4', icon: Star, color: 'text-amber-500' },
        ].map(s => (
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
        <div className="divide-y divide-slate-50">
          {RECENT_ORDERS.map(o => (
            <Link key={o.id} href={`/profile/orders/${o.id}`}>
              <div className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/50 transition-colors cursor-pointer">
                <img src={o.img} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-slate-100" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900">{o.id}</p>
                  <p className="text-xs text-slate-500">{o.date} · {o.items} item{o.items > 1 ? 's' : ''}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-1 ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                  <p className="text-sm font-bold text-slate-900">${o.total.toFixed(2)}</p>
                </div>
                <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </ProfileLayout>
  );
}
