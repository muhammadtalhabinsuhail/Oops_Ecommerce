import { Laptop, Shirt, Home as HomeIcon, Activity, BookOpen, Sparkles, Phone, Watch, Lock } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

// ─── Mock Data ───────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: 1, name: 'Electronics', icon: Laptop, slug: 'electronics', products: 87, active: true, color: 'bg-blue-50 text-blue-600 border-blue-100', description: 'Mobile phones, laptops, tablets, headphones, cameras and more.' },
  { id: 2, name: 'Fashion', icon: Shirt, slug: 'fashion', products: 214, active: true, color: 'bg-rose-50 text-rose-600 border-rose-100', description: "Men's, women's and kids' clothing, footwear and accessories." },
  { id: 3, name: 'Home & Kitchen', icon: HomeIcon, slug: 'home-kitchen', products: 132, active: true, color: 'bg-amber-50 text-amber-600 border-amber-100', description: 'Furniture, kitchen appliances, bedding and home decor.' },
  { id: 4, name: 'Sports', icon: Activity, slug: 'sports', products: 96, active: true, color: 'bg-green-50 text-green-600 border-green-100', description: 'Fitness equipment, outdoor gear, team sports and yoga.' },
  { id: 5, name: 'Books', icon: BookOpen, slug: 'books', products: 341, active: true, color: 'bg-purple-50 text-purple-600 border-purple-100', description: 'Fiction, non-fiction, educational and children\'s books.' },
  { id: 6, name: 'Beauty', icon: Sparkles, slug: 'beauty', products: 78, active: true, color: 'bg-pink-50 text-pink-600 border-pink-100', description: 'Skincare, makeup, haircare and fragrances.' },
  { id: 7, name: 'Phones', icon: Phone, slug: 'phones', products: 54, active: true, color: 'bg-indigo-50 text-indigo-600 border-indigo-100', description: 'Smartphones, accessories, cases and chargers.' },
  { id: 8, name: 'Watches', icon: Watch, slug: 'watches', products: 39, active: false, color: 'bg-slate-50 text-slate-600 border-slate-200', description: "Men's, women's and smart watches." },
];
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminCategories() {
  const totalProducts = CATEGORIES.reduce((s, c) => s + c.products, 0);
  const activeCount = CATEGORIES.filter(c => c.active).length;

  return (
    <AdminLayout title="Categories">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Categories</h2>
          <p className="text-sm text-slate-500 mt-0.5">{CATEGORIES.length} categories · {totalProducts} total products</p>
        </div>
        {/* Read-only notice */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
          <Lock size={14} className="text-slate-400 flex-shrink-0" />
          <p className="text-xs text-slate-500 font-medium">View only — category management requires super-admin access</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Categories', value: CATEGORIES.length, color: 'text-blue-600' },
          { label: 'Active', value: activeCount, color: 'text-green-600' },
          { label: 'Inactive', value: CATEGORIES.length - activeCount, color: 'text-slate-500' },
          { label: 'Total Products', value: totalProducts, color: 'text-violet-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
            <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Category Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {CATEGORIES.map(cat => (
          <div
            key={cat.id}
            className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-5 transition-all ${!cat.active ? 'opacity-60' : 'hover:shadow-md'}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl border-2 ${cat.color} flex items-center justify-center flex-shrink-0`}>
                <cat.icon size={22} />
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cat.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                {cat.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 mb-1">{cat.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{cat.description}</p>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <p className="text-xl font-extrabold text-slate-900">{cat.products}</p>
                <p className="text-xs text-slate-400 font-medium">Products</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-slate-400">/{cat.slug}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table view */}
      <div className="mt-6 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">Category Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Slug</th>
                <th className="px-4 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Products</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {CATEGORIES.map(cat => (
                <tr key={cat.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg border ${cat.color} flex items-center justify-center flex-shrink-0`}>
                        <cat.icon size={14} />
                      </div>
                      <span className="font-semibold text-slate-900">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">/{cat.slug}</code>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="font-bold text-slate-900">{cat.products}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cat.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {cat.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
