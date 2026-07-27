import { useState, useMemo } from 'react';
import { Link } from 'wouter';
import { Search, Plus, Edit2, Star, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

// ─── Mock Data ───────────────────────────────────────────────────────────────
const mk = (id: number, name: string, price: number, orig: number, rating: number, brand: string, cat: string, stock: number, badge?: string) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating, image: `https://picsum.photos/seed/adm${id}/60/60`, brand, category: cat, stock, badge,
  inStock: stock > 0, sku: `SKU-${String(id).padStart(4, '0')}`,
});

const ALL_PRODUCTS = [
  mk(1, 'Sony WH-1000XM5 Wireless Headphones', 279.99, 399.99, 4.7, 'Sony', 'Electronics', 23, 'Best Seller'),
  mk(2, 'Samsung 55" 4K QLED Smart TV', 749.99, 1299.99, 4.5, 'Samsung', 'Electronics', 12),
  mk(3, 'Apple AirPods Pro (2nd Gen)', 199.99, 249.99, 4.8, 'Apple', 'Electronics', 5, 'Low Stock'),
  mk(4, 'Nike Air Max 270 Running Shoes', 89.99, 129.99, 4.5, 'Nike', 'Fashion', 38),
  mk(5, 'Adidas Ultraboost 22 Sneakers', 99.99, 159.99, 4.4, 'Adidas', 'Fashion', 24),
  mk(6, "Levi's 501 Original Fit Jeans", 49.99, 79.99, 4.3, "Levi's", 'Fashion', 67),
  mk(7, 'KitchenAid Artisan Stand Mixer', 299.99, 499.99, 4.8, 'KitchenAid', 'Home & Kitchen', 9),
  mk(8, 'Instant Pot Duo 7-in-1 Pressure Cooker', 69.99, 109.99, 4.7, 'Instant Pot', 'Home & Kitchen', 54),
  mk(9, 'Dyson V15 Detect Cordless Vacuum', 499.99, 749.99, 4.6, 'Dyson', 'Home & Kitchen', 7),
  mk(10, 'Bowflex SelectTech 552 Dumbbells', 299.99, 429.99, 4.6, 'Bowflex', 'Sports', 18),
  mk(11, 'Garmin Forerunner 255 GPS Watch', 249.99, 349.99, 4.5, 'Garmin', 'Sports', 15, 'New'),
  mk(12, 'Manduka PRO Yoga Mat 6mm', 79.99, 119.99, 4.7, 'Manduka', 'Sports', 42),
  mk(13, 'Atomic Habits by James Clear', 12.99, 19.99, 4.9, 'Penguin', 'Books', 120),
  mk(14, 'CeraVe Hydrating Facial Cleanser', 14.99, 22.99, 4.7, 'CeraVe', 'Beauty', 88),
  mk(15, 'Dell XPS 15 Laptop 12th Gen', 1299.99, 1799.99, 4.5, 'Dell', 'Electronics', 6),
  mk(16, 'Canon EOS R50 Mirrorless Camera', 679.99, 899.99, 4.6, 'Canon', 'Electronics', 3, 'New'),
];

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'];
const PAGE_SIZE = 10;
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminProducts() {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return ALL_PRODUCTS.filter(p => {
      const matchSearch = !search.trim() || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === 'All' || p.category === filterCat;
      return matchSearch && matchCat;
    });
  }, [search, filterCat]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stockBadge = (stock: number) => {
    if (stock === 0) return 'bg-red-100 text-red-600';
    if (stock <= 5) return 'bg-red-100 text-red-600';
    if (stock <= 15) return 'bg-amber-100 text-amber-700';
    return 'bg-green-100 text-green-700';
  };

  const stockLabel = (stock: number) => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 5) return 'Critical';
    if (stock <= 15) return 'Low';
    return 'In Stock';
  };

  return (
    <AdminLayout title="Products">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Products</h2>
          <p className="text-sm text-slate-500 mt-0.5">{ALL_PRODUCTS.length} total products in catalog</p>
        </div>
        <Link href="/admin/products/add">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
            <Plus size={16} /> Add Product
          </button>
        </Link>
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
              placeholder="Search by name, brand or SKU..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-slate-400 flex-shrink-0" />
            <select
              value={filterCat}
              onChange={e => { setFilterCat(e.target.value); setPage(1); }}
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Stock</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Rating</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <p className="text-slate-400 text-sm">No products found matching your search.</p>
                  </td>
                </tr>
              ) : paginated.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 text-sm line-clamp-1">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.sku} · {p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{p.category}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div>
                      <p className="font-bold text-slate-900">${p.price.toFixed(2)}</p>
                      {p.originalPrice > p.price && (
                        <p className="text-xs text-slate-400 line-through">${p.originalPrice.toFixed(2)}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span className="font-semibold text-slate-700">{p.stock}</span>
                    <span className="text-xs text-slate-400 ml-1">units</span>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold text-slate-700">{p.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${stockBadge(p.stock)}`}>
                      {stockLabel(p.stock)}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link href={`/admin/products/edit/${p.id}`}>
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 border border-blue-200 hover:border-blue-400 transition-all">
                        <Edit2 size={12} /> Edit
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} products
            </p>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${p === page ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
