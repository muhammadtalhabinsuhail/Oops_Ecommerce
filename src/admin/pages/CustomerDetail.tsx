import { Link, useParams } from 'wouter';
import { ArrowLeft, Mail, Phone, MapPin, Package, Calendar, DollarSign, Star, ChevronRight } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

// ─── Mock Data ───────────────────────────────────────────────────────────────
const CUSTOMERS: Record<string, any> = {
  C001: {
    id: 'C001', name: 'Zara Ahmed', email: 'zara@example.com', phone: '+1 (555) 012-3456',
    avatar: 'https://i.pravatar.cc/96?u=zara', status: 'Active', joined: 'Jan 15, 2024',
    address: '123 Elm Street, New York, NY 10001, USA',
    orders: 8, spent: 1249.87, wishlist: 4, reviews: 3,
    recentOrders: [
      { id: 'SZ-80312', date: 'Jul 27, 2026', status: 'Pending', total: 349.99, items: 2 },
      { id: 'SZ-79201', date: 'Jul 10, 2026', status: 'Delivered', total: 279.99, items: 1 },
      { id: 'SZ-78045', date: 'Jun 22, 2026', status: 'Delivered', total: 199.99, items: 1 },
      { id: 'SZ-77234', date: 'Jun 5, 2026', status: 'Delivered', total: 419.90, items: 3 },
    ],
  },
  C003: {
    id: 'C003', name: 'Priya Sharma', email: 'priya@example.com', phone: '+1 (555) 345-6789',
    avatar: 'https://i.pravatar.cc/96?u=priya', status: 'Active', joined: 'Nov 5, 2023',
    address: '789 Pine Road, Chicago, IL 60601, USA',
    orders: 12, spent: 2847.63, wishlist: 9, reviews: 7,
    recentOrders: [
      { id: 'SZ-80241', date: 'Jul 26, 2026', status: 'Confirmed', total: 599.97, items: 3 },
      { id: 'SZ-79540', date: 'Jul 8, 2026', status: 'Delivered', total: 349.99, items: 2 },
      { id: 'SZ-78912', date: 'Jun 18, 2026', status: 'Delivered', total: 149.99, items: 1 },
    ],
  },
};

const FALLBACK_CUSTOMER = {
  id: 'C001', name: 'Zara Ahmed', email: 'zara@example.com', phone: '+1 (555) 012-3456',
  avatar: 'https://i.pravatar.cc/96?u=zara', status: 'Active', joined: 'Jan 15, 2024',
  address: '123 Elm Street, New York, NY 10001, USA',
  orders: 8, spent: 1249.87, wishlist: 4, reviews: 3,
  recentOrders: [
    { id: 'SZ-80312', date: 'Jul 27, 2026', status: 'Pending', total: 349.99, items: 2 },
    { id: 'SZ-79201', date: 'Jul 10, 2026', status: 'Delivered', total: 279.99, items: 1 },
  ],
};

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Processing: 'bg-violet-100 text-violet-700',
  Shipped: 'bg-cyan-100 text-cyan-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};
// ─────────────────────────────────────────────────────────────────────────────

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>();
  const customer = CUSTOMERS[id || ''] || { ...FALLBACK_CUSTOMER, id: id || 'C001' };

  const tier = () => {
    if (customer.spent >= 3000) return { label: 'Platinum Member', class: 'bg-violet-50 text-violet-700 border-violet-200' };
    if (customer.spent >= 1500) return { label: 'Gold Member', class: 'bg-amber-50 text-amber-700 border-amber-200' };
    if (customer.spent >= 500) return { label: 'Silver Member', class: 'bg-slate-50 text-slate-600 border-slate-200' };
    return { label: 'Standard Member', class: 'bg-slate-50 text-slate-500 border-slate-200' };
  };

  const t = tier();

  return (
    <AdminLayout title="Customer Profile">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/customers">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Customer Profile</h2>
          <p className="text-sm text-slate-500 mt-0.5">View-only — contact super-admin to make account changes</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Profile card */}
        <div className="space-y-5">
          {/* Profile */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center">
            <img src={customer.avatar} alt={customer.name} className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-blue-50 mb-3" />
            <h3 className="text-base font-extrabold text-slate-900">{customer.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{customer.email}</p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex items-center gap-1 ${t.class}`}>
                <Star size={10} className="fill-current" /> {t.label}
              </span>
            </div>
            <div className="mt-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${customer.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                {customer.status}
              </span>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Email</p>
                  <p className="text-sm text-slate-700">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Phone</p>
                  <p className="text-sm text-slate-700">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Address</p>
                  <p className="text-sm text-slate-700">{customer.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Member Since</p>
                  <p className="text-sm text-slate-700">{customer.joined}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Stats + Orders */}
        <div className="lg:col-span-2 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Orders', value: customer.orders, icon: Package, color: 'bg-blue-50 text-blue-600' },
              { label: 'Total Spent', value: `$${customer.spent.toFixed(2)}`, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
              { label: 'Wishlist Items', value: customer.wishlist, icon: Star, color: 'bg-rose-50 text-rose-500' },
              { label: 'Reviews Given', value: customer.reviews, icon: Star, color: 'bg-amber-50 text-amber-500' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
                <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mx-auto mb-2`}>
                  <s.icon size={16} />
                </div>
                <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Orders */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Order History</h3>
              <Link href="/admin/orders">
                <button className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors">
                  All Orders <ChevronRight size={13} />
                </button>
              </Link>
            </div>
            {customer.recentOrders.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <Package size={32} className="mx-auto text-slate-200 mb-2" />
                <p className="text-sm text-slate-400">No orders yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {customer.recentOrders.map((o: any) => (
                  <Link key={o.id} href={`/admin/orders/${o.id}`}>
                    <div className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60 transition-colors cursor-pointer">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-slate-900">{o.id}</p>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{o.date} · {o.items} item{o.items > 1 ? 's' : ''}</p>
                      </div>
                      <p className="font-bold text-slate-900 flex-shrink-0">${o.total.toFixed(2)}</p>
                      <ChevronRight size={14} className="text-slate-300 flex-shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Permission Notice */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 font-medium">
              🔒 <strong>Manager Permissions:</strong> You can view this customer's profile and order history. Account deletion, role changes, and password resets require super-admin access.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
