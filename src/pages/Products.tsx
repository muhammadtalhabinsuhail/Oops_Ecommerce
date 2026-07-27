import { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronLeft, ChevronRight, X, Search, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Link } from 'wouter';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const mk = (id: number, name: string, price: number, orig: number, rating: number, reviews: number, brand: string, cat: string, badge?: string) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating, reviews, image: `https://picsum.photos/seed/pr${id}/300/300`, brand, category: cat, badge, inStock: id % 7 !== 0,
});

const ALL_PRODUCTS = [
  mk(1, 'Sony WH-1000XM5 Wireless Headphones', 279.99, 399.99, 4.7, 5421, 'Sony', 'Electronics', 'Best Seller'),
  mk(2, 'Samsung 55" 4K QLED Smart TV', 749.99, 1299.99, 4.5, 2134, 'Samsung', 'Electronics'),
  mk(3, 'Apple AirPods Pro (2nd Gen)', 199.99, 249.99, 4.8, 12500, 'Apple', 'Electronics'),
  mk(4, 'Nike Air Max 270 Running Shoes', 89.99, 129.99, 4.5, 3210, 'Nike', 'Fashion'),
  mk(5, 'Adidas Ultraboost 22 Sneakers', 99.99, 159.99, 4.4, 2876, 'Adidas', 'Fashion'),
  mk(6, 'Levi\'s 501 Original Fit Jeans', 49.99, 79.99, 4.3, 8921, 'Levi\'s', 'Fashion'),
  mk(7, 'KitchenAid Artisan Stand Mixer', 299.99, 499.99, 4.8, 6543, 'KitchenAid', 'Home & Kitchen'),
  mk(8, 'Instant Pot Duo 7-in-1 Pressure Cooker', 69.99, 109.99, 4.7, 11234, 'Instant Pot', 'Home & Kitchen'),
  mk(9, 'Dyson V15 Detect Cordless Vacuum', 499.99, 749.99, 4.6, 3456, 'Dyson', 'Home & Kitchen'),
  mk(10, 'Bowflex SelectTech 552 Dumbbells', 299.99, 429.99, 4.6, 4320, 'Bowflex', 'Sports'),
  mk(11, 'Garmin Forerunner 255 GPS Watch', 249.99, 349.99, 4.5, 1876, 'Garmin', 'Sports', 'New'),
  mk(12, 'Manduka PRO Yoga Mat 6mm', 79.99, 119.99, 4.7, 5678, 'Manduka', 'Sports'),
  mk(13, 'Atomic Habits by James Clear', 12.99, 19.99, 4.9, 45231, 'Penguin', 'Books'),
  mk(14, 'The Psychology of Money', 14.99, 22.99, 4.7, 23450, 'Harriman', 'Books'),
  mk(15, 'CeraVe Hydrating Facial Cleanser', 14.99, 22.99, 4.7, 34210, 'CeraVe', 'Beauty'),
  mk(16, 'The Ordinary Vitamin C 23%', 8.70, 15.99, 4.4, 18763, 'The Ordinary', 'Beauty'),
  mk(17, 'Dell XPS 15 Laptop 12th Gen', 1299.99, 1799.99, 4.5, 1234, 'Dell', 'Electronics'),
  mk(18, 'Canon EOS R50 Mirrorless Camera', 679.99, 899.99, 4.6, 987, 'Canon', 'Electronics', 'New'),
  mk(19, 'Zara Women\'s Floral Midi Dress', 59.99, 99.99, 4.2, 1234, 'Zara', 'Fashion', 'New'),
  mk(20, 'H&M Men\'s Slim Chinos', 29.99, 49.99, 4.0, 876, 'H&M', 'Fashion'),
  mk(21, 'Philips Hue Smart Bulb Starter Kit', 89.99, 139.99, 4.5, 5421, 'Philips', 'Home & Kitchen'),
  mk(22, 'Weber Spirit II E-310 Gas Grill', 499.99, 699.99, 4.6, 2341, 'Weber', 'Home & Kitchen'),
  mk(23, 'Titleist Pro V1 Golf Balls (12pk)', 49.99, 69.99, 4.8, 8932, 'Titleist', 'Sports'),
  mk(24, 'Hydro Flask 32oz Water Bottle', 34.99, 49.99, 4.7, 12456, 'Hydro Flask', 'Sports'),
];

const BRANDS = ['All', 'Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Dyson', 'Dell', 'Canon', 'KitchenAid', 'Levi\'s', 'Zara'];
const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'];
const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rating' },
];
const PAGE_SIZE = 12;
// ─────────────────────────────────────────────────────────────────────────────

export default function Products() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('latest');
  const [filterCat, setFilterCat] = useState('All');
  const [filterBrands, setFilterBrands] = useState<string[]>([]);
  const [filterRating, setFilterRating] = useState(0);
  const [priceMax, setPriceMax] = useState(1500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS.filter(p => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterCat !== 'All' && p.category !== filterCat) return false;
      if (filterBrands.length > 0 && !filterBrands.includes(p.brand)) return false;
      if (p.rating < filterRating) return false;
      if (p.price > priceMax) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === 'popular') list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [search, sort, filterCat, filterBrands, filterRating, priceMax, inStockOnly]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleBrand = (b: string) => setFilterBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  const clearAll = () => {
    setSearch(''); setFilterCat('All'); setFilterBrands([]); setFilterRating(0); setPriceMax(1500); setInStockOnly(false); setPage(1);
  };

  const Filters = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Category</h3>
        <div className="space-y-1.5">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => { setFilterCat(c); setPage(1); }} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filterCat === c ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Price Range</h3>
        <div className="px-1">
          <input type="range" min={0} max={1500} step={10} value={priceMax} onChange={e => { setPriceMax(Number(e.target.value)); setPage(1); }} className="w-full accent-indigo-600 cursor-pointer" />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>$0</span>
            <span className="text-indigo-600 font-semibold">Up to ${priceMax}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Brand</h3>
        <div className="space-y-1.5">
          {BRANDS.filter(b => b !== 'All').map(b => (
            <label key={b} className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={filterBrands.includes(b)} onChange={() => { toggleBrand(b); setPage(1); }} className="w-4 h-4 rounded accent-indigo-600" />
              <span className="text-sm text-slate-600 group-hover:text-indigo-600 transition-colors">{b}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Min Rating</h3>
        <div className="space-y-1">
          {[4, 3, 2, 0].map(r => (
            <button key={r} onClick={() => { setFilterRating(r); setPage(1); }} className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg w-full transition-colors ${filterRating === r ? 'bg-amber-50 text-amber-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
              {r === 0 ? 'All ratings' : (
                <>{Array.from({ length: r }).map((_, i) => <Star key={i} size={12} className="fill-amber-400 text-amber-400" />)}&nbsp;{r}+ stars</>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <div onClick={() => { setInStockOnly(v => !v); setPage(1); }} className={`relative w-10 h-5 rounded-full transition-colors ${inStockOnly ? 'bg-indigo-600' : 'bg-slate-200'}`}>
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${inStockOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
          <span className="text-sm text-slate-700 font-medium">In Stock Only</span>
        </label>
      </div>

      <button onClick={clearAll} className="w-full text-xs text-rose-500 hover:text-rose-700 font-semibold py-2 border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-5">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">All Products</span>
        </div>

        {/* Search + Sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="search" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..." className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
          </div>
          <button onClick={() => setDrawerOpen(true)} className="sm:hidden flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium bg-white">
            <SlidersHorizontal size={16} /> Filters
          </button>
          <select value={sort} onChange={e => setSort(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters (desktop) */}
          <aside className="hidden sm:block w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-slate-900 text-sm">Filters</h2>
                <SlidersHorizontal size={14} className="text-slate-400" />
              </div>
              <Filters />
            </div>
          </aside>

          {/* Products grid */}
          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{filtered.length}</span> products found
              </p>
            </div>

            {paginated.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">&#128722;</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No products found</h3>
                <p className="text-slate-500 text-sm mb-4">Try adjusting your search or filters</p>
                <button onClick={clearAll} className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)} className={`w-9 h-9 rounded-xl text-sm font-semibold transition-colors ${p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors">
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative ml-auto w-72 bg-white h-full overflow-y-auto shadow-xl p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-slate-900">Filters</h2>
              <button onClick={() => setDrawerOpen(false)}><X size={20} /></button>
            </div>
            <Filters />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
