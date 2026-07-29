import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Search, ChevronRight, ChevronLeft, Eye, Star } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { customerApi, CustomerListItem } from '../../lib/adminapi'; // adjust the path to wherever adminapi.ts lives in your project

const PAGE_SIZE = 10;

// Mirrors the users.status CHECK constraint (active | inactive | banned).
// The old mock UI's "New" filter is gone — it wasn't a real status in the database.
const STATUS_STYLES: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  Inactive: 'bg-slate-100 text-slate-500',
  Banned: 'bg-red-100 text-red-700',
};

const TIER_STYLES: Record<string, string> = {
  Platinum: 'text-violet-700 bg-violet-50 border-violet-200',
  Gold: 'text-amber-700 bg-amber-50 border-amber-200',
  Silver: 'text-slate-600 bg-slate-50 border-slate-200',
};

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);

  const [customers, setCustomers] = useState<CustomerListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Re-fetch whenever search, status filter, or page changes.
  // A small debounce keeps us from firing a request on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      setError(null);

      customerApi
        .getAll({ search, status: filterStatus, page, pageSize: PAGE_SIZE })
        .then(result => {
          setCustomers(result.items);
          setTotalCount(result.totalCount);
          setTotalPages(result.totalPages);
        })
        .catch(err => setError(err.message || 'Failed to load customers.'))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [search, filterStatus, page]);

  const activeCount = customers.filter(c => c.status === 'Active').length;
  const bannedCount = customers.filter(c => c.status === 'Banned').length;

  return (
    <AdminLayout title="Customers">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Customers</h2>
          <p className="text-sm text-slate-500 mt-0.5">{totalCount} registered customers</p>
        </div>
        {/* Summary stats (based on the current page only) */}
        <div className="flex gap-3">
          {[
            { label: 'Active', value: activeCount, color: 'text-green-600' },
            { label: 'Banned', value: bannedCount, color: 'text-red-600' },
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
            {['All', 'Active', 'Inactive', 'Banned'].map(s => (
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
              {loading ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-slate-400 text-sm">Loading customers…</td></tr>
              ) : error ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-red-500 text-sm">{error}</td></tr>
              ) : customers.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-slate-400 text-sm">No customers found.</td></tr>
              ) : customers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={c.avatarUrl || `https://i.pravatar.cc/48?u=${c.id}`} alt={c.name} className="w-9 h-9 rounded-xl object-cover flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-900 text-sm">{c.name}</p>
                          {c.tier && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border flex items-center gap-0.5 ${TIER_STYLES[c.tier] || ''}`}>
                              <Star size={9} className="fill-current" /> {c.tier}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className="text-sm text-slate-600">{c.phone || '—'}</span>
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
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[c.status] || 'bg-slate-100 text-slate-500'}`}>{c.status}</span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link href={`/admin/customers/${c.id}`}>
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 border border-blue-200 hover:border-blue-400 transition-all">
                        <Eye size={12} /> View
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!loading && !error && totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100">
            <p className="text-xs text-slate-500">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, totalCount)} of {totalCount} customers</p>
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