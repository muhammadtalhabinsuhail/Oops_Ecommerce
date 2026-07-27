import { useState, useMemo } from 'react';
import { Link } from 'wouter';
import { Search, ChevronRight, ChevronLeft, Eye, Star } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

// ─── Mock Data ───────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { id: 'C001', name: 'Zara Ahmed', email: 'zara@example.com', phone: '+1 (555) 012-3456', orders: 8, spent: 1249.87, joined: 'Jan 15, 2024', avatar: 'https://i.pravatar.cc/48?u=zara', status: 'Active' },
  { id: 'C002', name: 'Mike Torres', email: 'mike@example.com', phone: '+1 (555) 234-5678', orders: 3, spent: 389.97, joined: 'Mar 22, 2024', avatar: 'https://i.pravatar.cc/48?u=mike', status: 'Active' },
  { id: 'C003', name: 'Priya Sharma', email: 'priya@example.com', phone: '+1 (555) 345-6789', orders: 12, spent: 2847.63, joined: 'Nov 5, 2023', avatar: 'https://i.pravatar.cc/48?u=priya', status: 'Active' },
  { id: 'C004', name: 'James Liu', email: 'james@example.com', phone: '+1 (555) 456-7890', orders: 5, spent: 879.95, joined: 'Apr 8, 2024', avatar: 'https://i.pravatar.cc/48?u=james', status: 'Active' },
  { id: 'C005', name: 'Sara Johnson', email: 'sara@example.com', phone: '+1 (555) 567-8901', orders: 19, spent: 4123.50, joined: 'Jul 3, 2023', avatar: 'https://i.pravatar.cc/48?u=saraj', status: 'Active' },
  { id: 'C006', name: 'Ahmed Khan', email: 'ahmed@example.com', phone: '+1 (555) 678-9012', orders: 7, spent: 1567.43, joined: 'Feb 14, 2024', avatar: 'https://i.pravatar.cc/48?u=ahmedkhan', status: 'Active' },
  { id: 'C007', name: 'Emma Davis', email: 'emma@example.com', phone: '+1 (555) 789-0123', orders: 2, spent: 149.98, joined: 'Jun 20, 2024', avatar: 'https://i.pravatar.cc/48?u=emma', status: 'Inactive' },
  { id: 'C008', name: 'Carlos Mendes', email: 'carlos@example.com', phone: '+1 (555) 890-1234', orders: 4, spent: 689.96, joined: 'May 1, 2024', avatar: 'https://i.pravatar.cc/48?u=carlos', status: 'Active' },
  { id: 'C009', name: 'Fatima Ali', email: 'fatima@example.com', phone: '+1 (555) 901-2345', orders: 9, spent: 1893.41, joined: 'Dec 10, 2023', avatar: 'https://i.pravatar.cc/48?u=fatima', status: 'Active' },
  { id: 'C010', name: 'Ryan Park', email: 'ryan@example.com', phone: '+1 (555) 012-3456', orders: 1, spent: 499.99, joined: 'Jul 10, 2026', avatar: 'https://i.pravatar.cc/48?u=ryanp', status: 'New' },
  { id: 'C011', name: 'Lena Schmidt', email: 'lena@example.com', phone: '+1 (555) 123-4567', orders: 6, spent: 1021.94, joined: 'Oct 30, 2023', avatar: 'https://i.pravatar.cc/48?u=lena', status: 'Active' },
  { id: 'C012', name: 'Noah Williams', email: 'noah@example.com', phone: '+1 (555) 234-5678', orders: 0, spent: 0, joined: 'Jul 25, 2026', avatar: 'https://i.pravatar.cc/48?u=noah', status: 'New' },
];

const PAGE_SIZE = 10;
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  Inactive: 'bg-slate-100 text-slate-500',
  New: 'bg-blue-100 text-blue-700',
};

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return CUSTOMERS.filter(c => {
      const matchSearch = !search.trim() || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'All' || c.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [search, filterStatus]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tier = (spent: number) => {
    if (spent >= 3000) return { label: 'Platinum', class: 'text-violet-700 bg-violet-50 border-violet-200' };
    if (spent >= 1500) return { label: 'Gold', class: 'text-amber-700 bg-amber-50 border-amber-200' };
    if (spent >= 500) return { label: 'Silver', class: 'text-slate-600 bg-slate-50 border-slate-200' };
    return null;
  };

  return (
    <AdminLayout title="Customers">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Customers</h2>
          <p className="text-sm text-slate-500 mt-0.5">{CUSTOMERS.length} registered customers</p>
        </div>
        {/* Summary stats */}
        <div className="flex gap-3">
          {[
            { label: 'Active', value: CUSTOMERS.filter(c => c.status === 'Active').length, color: 'text-green-600' },
            { label: 'New', value: CUSTOMERS.filter(c => c.status === 'New').length, color: 'text-blue-600' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm px-4 py-2.5 text-center">
              <p className={`text-lg font-extrabold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Active', 'New', 'Inactive'].map(s => (
              <button
                key={s}
                onClick={() => { setFilterStatus(s); setPage(1); }}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${filterStatus === s ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Phone</th>
                <th className="px-4 py-3.5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Orders</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Total Spent</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Joined</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginated.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-slate-400 text-sm">No customers found.</td></tr>
              ) : paginated.map(c => {
                const t = tier(c.spent);
                return (
                  <tr key={c.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-xl object-cover flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-semibold text-slate-900 text-sm">{c.name}</p>
                            {t && (
                              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border flex items-center gap-0.5 ${t.class}`}>
                                <Star size={9} className="fill-current" /> {t.label}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 truncate">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-sm text-slate-600">{c.phone}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center hidden sm:table-cell">
                      <span className="font-bold text-slate-900">{c.orders}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="font-semibold text-slate-900">${c.spent.toFixed(2)}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-slate-500">{c.joined}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[c.status]}`}>{c.status}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link href={`/admin/customers/${c.id}`}>
                        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 border border-blue-200 hover:border-blue-400 transition-all">
                          <Eye size={12} /> View
                        </button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100">
            <p className="text-xs text-slate-500">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} customers</p>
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

      {/* Note about permissions */}
      <p className="text-xs text-slate-400 mt-4 text-center">
        ℹ️ You can view customer profiles and their orders. Account deletion and role changes are restricted to super-admins.
      </p>
    </AdminLayout>
  );
}
