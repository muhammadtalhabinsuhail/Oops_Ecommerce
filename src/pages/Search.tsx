import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';

const mk = (id: number, name: string, price: number, orig: number, rating: number, reviews: number, brand: string, cat: string) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating, reviews, image: `https://picsum.photos/seed/s${id}/300/300`, brand, category: cat, inStock: id % 6 !== 0,
});

const ALL_PRODUCTS = [
  mk(1, 'Sony WH-1000XM5 Wireless Headphones', 279.99, 399.99, 4.7, 5421, 'Sony', 'Electronics'),
  mk(2, 'Samsung 55" 4K QLED Smart TV', 749.99, 1299.99, 4.5, 2134, 'Samsung', 'Electronics'),
  mk(3, 'Apple AirPods Pro (2nd Gen)', 199.99, 249.99, 4.8, 12500, 'Apple', 'Electronics'),
  mk(4, 'Nike Air Max 270 Running Shoes', 89.99, 129.99, 4.5, 3210, 'Nike', 'Fashion'),
  mk(5, 'Adidas Ultraboost 22 Sneakers', 99.99, 159.99, 4.4, 2876, 'Adidas', 'Fashion'),
  mk(6, 'KitchenAid Artisan Stand Mixer', 299.99, 499.99, 4.8, 6543, 'KitchenAid', 'Home & Kitchen'),
  mk(7, 'Instant Pot Duo 7-in-1 Cooker', 69.99, 109.99, 4.7, 11234, 'Instant Pot', 'Home & Kitchen'),
  mk(8, 'Bowflex SelectTech 552 Dumbbells', 299.99, 429.99, 4.6, 4320, 'Bowflex', 'Sports'),
  mk(9, 'Atomic Habits by James Clear', 12.99, 19.99, 4.9, 45231, 'Penguin', 'Books'),
  mk(10, 'CeraVe Hydrating Facial Cleanser', 14.99, 22.99, 4.7, 34210, 'CeraVe', 'Beauty'),
  mk(11, 'Dell XPS 15 Laptop', 1299.99, 1799.99, 4.5, 1234, 'Dell', 'Electronics'),
  mk(12, 'Levi\'s 501 Original Fit Jeans', 49.99, 79.99, 4.3, 8921, 'Levi\'s', 'Fashion'),
  mk(13, 'Dyson V15 Detect Vacuum', 499.99, 749.99, 4.6, 3456, 'Dyson', 'Home & Kitchen'),
  mk(14, 'Garmin Forerunner 255 GPS Watch', 249.99, 349.99, 4.5, 1876, 'Garmin', 'Sports'),
  mk(15, 'The Psychology of Money', 14.99, 22.99, 4.7, 23450, 'Harriman', 'Books'),
  mk(16, 'The Ordinary Niacinamide Serum', 7.90, 14.99, 4.5, 28901, 'The Ordinary', 'Beauty'),
  mk(17, 'Canon EOS R50 Camera', 679.99, 899.99, 4.6, 987, 'Canon', 'Electronics'),
  mk(18, 'Zara Floral Midi Dress', 59.99, 99.99, 4.2, 1234, 'Zara', 'Fashion'),
  mk(19, 'Weber Spirit Gas Grill', 499.99, 699.99, 4.6, 2341, 'Weber', 'Home & Kitchen'),
  mk(20, 'Manduka PRO Yoga Mat', 79.99, 119.99, 4.7, 5678, 'Manduka', 'Sports'),
];

export default function Search() {
  // Get search query from URL
  const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const urlQuery = params.get('q') ?? '';

  const [query, setQuery] = useState(urlQuery);
  const [sort, setSort] = useState('relevant');

  const results = useMemo(() => {
    if (!query.trim()) return ALL_PRODUCTS;
    const q = query.toLowerCase();
    const list = ALL_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, sort]);

  const handleSubmit = (e: React.FormEvent) => e.preventDefault();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search header */}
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
              {query.trim() ? (
                <>{results.length > 0 ? <><strong className="text-slate-900">{results.length}</strong> results for "<strong className="text-indigo-700">{query}</strong>"</> : <>No results for "<strong>{query}</strong>"</>}</>
              ) : (
                <><strong className="text-slate-900">{results.length}</strong> products available</>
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

        {results.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
            <div className="text-5xl mb-4">&#128269;</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No results found</h3>
            <p className="text-slate-500 text-sm mb-6">Try a different search term or browse our categories</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setQuery('')} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">Clear Search</button>
              <Link href="/products"><button className="border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Browse All</button></Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
