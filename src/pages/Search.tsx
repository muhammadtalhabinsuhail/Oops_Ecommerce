import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Search as SearchIcon } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SkeletonCard from '@/components/SkeletonCard';
import { api } from '@/lib/api';
import { toProductCardShape } from '@/lib/types';
import type { PagedResult, ProductSummary } from '@/lib/types';

export default function Search() {
  const initialQuery = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);
  const [sort, setSort] = useState('relevant');
  const [results, setResults] = useState<ProductSummary[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const qs = new URLSearchParams({ pageSize: '40' });
    if (submittedQuery.trim()) qs.set('search', submittedQuery.trim());
    if (sort !== 'relevant') qs.set('sort', sort);

    api.get<PagedResult<ProductSummary>>(`/products?${qs.toString()}`).then(res => {
      if (cancelled) return;
      if (res.data) {
        setResults(res.data.items);
        setTotalItems(res.data.totalItems);
      }
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [submittedQuery, sort]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
    // Keep the URL shareable/bookmarkable
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query); else url.searchParams.delete('q');
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-2xl mb-4">
            <div className="relative flex-1">
              <SearchIcon size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search" value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search for products, brands..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
                autoFocus
              />
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-3 rounded-xl transition-colors text-sm">
              Search
            </button>
          </form>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-slate-600">
              {submittedQuery.trim() ? (
                <>{totalItems > 0 ? <><strong className="text-slate-900">{totalItems}</strong> results for "<strong className="text-indigo-700">{submittedQuery}</strong>"</> : <>No results for "<strong>{submittedQuery}</strong>"</>}</>
              ) : (
                <><strong className="text-slate-900">{totalItems}</strong> products available</>
              )}
            </p>
            <select value={sort} onChange={e => setSort(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium">
              <option value="relevant">Most Relevant</option>
              <option value="rating">Best Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : results.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
            <div className="text-5xl mb-4">&#128269;</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No results found</h3>
            <p className="text-slate-500 text-sm mb-6">Try a different search term or browse our categories</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => { setQuery(''); setSubmittedQuery(''); }} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">Clear Search</button>
              <Link href="/products"><button className="border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Browse All</button></Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.map(p => <ProductCard key={p.id} product={toProductCardShape(p)} />)}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
