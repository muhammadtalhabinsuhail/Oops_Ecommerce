import { useParams, Link } from 'wouter';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SkeletonCard from '@/components/SkeletonCard';
import { api } from '@/lib/api';
import { resolveIcon } from '@/lib/icons';
import { toProductCardShape } from '@/lib/types';
import type { CategoryItem, PagedResult, ProductSummary } from '@/lib/types';

const PAGE_SIZE = 12;

const GRADIENTS = [
  'from-blue-600 to-cyan-500', 'from-rose-500 to-pink-500', 'from-amber-500 to-orange-500',
  'from-green-500 to-emerald-600', 'from-purple-600 to-violet-600', 'from-pink-500 to-fuchsia-600',
];

export default function Category() {
  const params = useParams();
  const slug = params.slug as string;

  const [category, setCategory] = useState<CategoryItem | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('latest');
  const [loading, setLoading] = useState(true);

  // Category header info
  useEffect(() => {
    setNotFound(false);
    api.get<CategoryItem>(`/categories/${slug}`, false).then(res => {
      if (res.success && res.data) setCategory(res.data);
      else setNotFound(true);
    });
  }, [slug]);

  // Reset to page 1 whenever the category or sort changes
  useEffect(() => { setPage(1); }, [slug, sort]);

  // Products in this category
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const qs = new URLSearchParams({ category: slug, sort, page: String(page), pageSize: String(PAGE_SIZE) });
    api.get<PagedResult<ProductSummary>>(`/products?${qs.toString()}`).then(res => {
      if (cancelled) return;
      if (res.data) {
        setProducts(res.data.items);
        setTotalItems(res.data.totalItems);
        setTotalPages(res.data.totalPages);
      }
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [slug, sort, page]);

  const Icon = resolveIcon(category?.icon);
  const gradient = GRADIENTS[(category?.id ?? 0) % GRADIENTS.length];

  if (notFound) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <Package size={40} className="mx-auto text-slate-300 mb-4" />
          <h1 className="text-xl font-bold text-slate-800 mb-2">Category not found</h1>
          <p className="text-slate-500 text-sm mb-6">This category doesn't exist or is no longer active.</p>
          <Link href="/products"><button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700">Browse All Products</button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className={`bg-gradient-to-r ${gradient} py-12 px-4`}>
        <div className="max-w-7xl mx-auto flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <Icon size={32} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white font-medium">{category?.name ?? '...'}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white">{category?.name ?? '\u00A0'}</h1>
            <p className="text-white/80 text-sm mt-1">
              {category ? <>Browse our collection — <strong>{category.productCount} products</strong></> : '\u00A0'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">{totalItems}</span> products</p>
          <select value={sort} onChange={e => setSort(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium">
            <option value="latest">Latest</option>
            <option value="rating">Best Rating</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">&#128722;</div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No products in this category yet</h3>
            <Link href="/products"><button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 mt-3">Browse All Products</button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(p => <ProductCard key={p.id} product={toProductCardShape(p)} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50"><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-9 h-9 rounded-xl text-sm font-semibold transition-colors ${p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50"><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
