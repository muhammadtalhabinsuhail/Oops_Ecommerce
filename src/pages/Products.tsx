import { useState, useEffect, useMemo } from 'react';
import { SlidersHorizontal, ChevronLeft, ChevronRight, X, Search, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SkeletonCard from '@/components/SkeletonCard';
import { Link } from 'wouter';
import { api } from '@/lib/api';
import { toProductCardShape } from '@/lib/types';
import type { PagedResult, ProductSummary, CategoryItem } from '@/lib/types';

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rating' },
];
const PAGE_SIZE = 12;
const MAX_PRICE = 2000;

// Builds the querystring the ASP.NET Core [FromQuery] binder expects,
// repeating `brand=` once per selected brand.
function buildQuery(params: {
  search: string; sort: string; category: string; brands: string[];
  minRating: number; priceMax: number; inStockOnly: boolean; page: number;
}) {
  const qs = new URLSearchParams();
  if (params.search) qs.set('search', params.search);
  if (params.category !== 'All') qs.set('category', params.category);
  params.brands.forEach(b => qs.append('brand', b));
  if (params.minRating > 0) qs.set('minRating', String(params.minRating));
  qs.set('maxPrice', String(params.priceMax));
  if (params.inStockOnly) qs.set('inStockOnly', 'true');
  qs.set('sort', params.sort);
  qs.set('page', String(params.page));
  qs.set('pageSize', String(PAGE_SIZE));
  return qs.toString();
}

export default function Products() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('latest');
  const [filterCat, setFilterCat] = useState('All');
  const [filterBrands, setFilterBrands] = useState<string[]>([]);
  const [filterRating, setFilterRating] = useState(0);
  const [priceMax, setPriceMax] = useState(MAX_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [brandOptions, setBrandOptions] = useState<string[]>([]);

  // Pre-select ?brand= from the URL (e.g. coming from the Home page brand chips)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const brand = params.get('brand');
    if (brand) setFilterBrands([brand]);
  }, []);

  // Category + brand filter option lists (fetched once)
  useEffect(() => {
    api.get<CategoryItem[]>('/categories').then(res => { if (res.data) setCategories(res.data); });
    api.get<string[]>('/products/brands').then(res => { if (res.data) setBrandOptions(res.data); });
  }, []);

  const categoryOptions = useMemo(() => ['All', ...categories.map(c => c.name)], [categories]);
  const categorySlugByName = useMemo(() => {
    const map: Record<string, string> = { All: 'All' };
    categories.forEach(c => { map[c.name] = c.slug; });
    return map;
  }, [categories]);

  // Product list — refetch whenever a filter, sort, or page changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const categorySlug = categorySlugByName[filterCat] ?? 'All';
    const qs = buildQuery({ search, sort, category: categorySlug, brands: filterBrands, minRating: filterRating, priceMax, inStockOnly, page });
    api.get<PagedResult<ProductSummary>>(`/products?${qs}`).then(res => {
      if (cancelled) return;
      if (res.data) {
        setProducts(res.data.items);
        setTotalItems(res.data.totalItems);
        setTotalPages(res.data.totalPages);
      }
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [search, sort, filterCat, filterBrands, filterRating, priceMax, inStockOnly, page, categorySlugByName]);

  const toggleBrand = (b: string) => { setFilterBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]); setPage(1); };

  const clearAll = () => {
    setSearch(''); setFilterCat('All'); setFilterBrands([]); setFilterRating(0); setPriceMax(MAX_PRICE); setInStockOnly(false); setPage(1);
  };

  const Filters = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Category</h3>
        <div className="space-y-1.5">
          {categoryOptions.map(c => (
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
          <input type="range" min={0} max={MAX_PRICE} step={10} value={priceMax} onChange={e => { setPriceMax(Number(e.target.value)); setPage(1); }} className="w-full accent-indigo-600 cursor-pointer" />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>$0</span>
            <span className="text-indigo-600 font-semibold">Up to ${priceMax}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">Brand</h3>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {brandOptions.map(b => (
            <label key={b} className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={filterBrands.includes(b)} onChange={() => toggleBrand(b)} className="w-4 h-4 rounded accent-indigo-600" />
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
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-5">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">All Products</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="search" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..." className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
          </div>
          <button onClick={() => setDrawerOpen(true)} className="sm:hidden flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium bg-white">
            <SlidersHorizontal size={16} /> Filters
          </button>
          <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }} className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div className="flex gap-6">
          <aside className="hidden sm:block w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-slate-900 text-sm">Filters</h2>
                <SlidersHorizontal size={14} className="text-slate-400" />
              </div>
              <Filters />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{totalItems}</span> products found
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">&#128722;</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No products found</h3>
                <p className="text-slate-500 text-sm mb-4">Try adjusting your search or filters</p>
                <button onClick={clearAll} className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map(p => <ProductCard key={p.id} product={toProductCardShape(p)} />)}
              </div>
            )}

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
