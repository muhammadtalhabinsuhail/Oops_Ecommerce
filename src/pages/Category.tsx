import { useParams, Link } from 'wouter';
import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Laptop, Shirt, Home as HomeIcon, Activity, BookOpen, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';

const mk = (id: number, name: string, price: number, orig: number, rating: number, reviews: number, brand: string, cat: string) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating, reviews, image: `https://picsum.photos/seed/cat${id}/300/300`, brand, category: cat, inStock: id % 5 !== 0,
});

const CATEGORY_META: Record<string, { name: string; icon: React.ElementType; desc: string; bg: string }> = {
  electronics: { name: 'Electronics', icon: Laptop, desc: 'Latest gadgets, phones, laptops, and more', bg: 'from-blue-600 to-cyan-500' },
  fashion: { name: 'Fashion', icon: Shirt, desc: 'Trendy styles for men, women, and kids', bg: 'from-rose-500 to-pink-500' },
  'home-kitchen': { name: 'Home & Kitchen', icon: HomeIcon, desc: 'Everything for your home, big and small', bg: 'from-amber-500 to-orange-500' },
  sports: { name: 'Sports', icon: Activity, desc: 'Gear up for your active lifestyle', bg: 'from-green-500 to-emerald-600' },
  books: { name: 'Books', icon: BookOpen, desc: 'Explore thousands of titles across every genre', bg: 'from-purple-600 to-violet-600' },
  beauty: { name: 'Beauty', icon: Sparkles, desc: 'Skincare, makeup, and wellness essentials', bg: 'from-pink-500 to-fuchsia-600' },
  phones: { name: 'Phones', icon: Laptop, desc: 'Latest smartphones and accessories', bg: 'from-indigo-600 to-blue-600' },
  watches: { name: 'Watches', icon: Activity, desc: 'Classic and smart watches for every wrist', bg: 'from-slate-700 to-slate-900' },
};

const CAT_MAP: Record<string, string> = {
  electronics: 'Electronics', fashion: 'Fashion', 'home-kitchen': 'Home & Kitchen',
  sports: 'Sports', books: 'Books', beauty: 'Beauty',
};

const ALL_PRODUCTS = [
  mk(1, 'Sony WH-1000XM5 Headphones', 279.99, 399.99, 4.7, 5421, 'Sony', 'Electronics'),
  mk(2, 'Samsung 55" 4K Smart TV', 749.99, 1299.99, 4.5, 2134, 'Samsung', 'Electronics'),
  mk(3, 'Apple AirPods Pro', 199.99, 249.99, 4.8, 12500, 'Apple', 'Electronics'),
  mk(4, 'Dell XPS 15 Laptop', 1299.99, 1799.99, 4.5, 1234, 'Dell', 'Electronics'),
  mk(5, 'Canon EOS R50 Camera', 679.99, 899.99, 4.6, 987, 'Canon', 'Electronics'),
  mk(6, 'Logitech MX Master 3 Mouse', 89.99, 129.99, 4.7, 8765, 'Logitech', 'Electronics'),
  mk(7, 'Nike Air Max 270', 89.99, 129.99, 4.5, 3210, 'Nike', 'Fashion'),
  mk(8, 'Adidas Ultraboost 22', 99.99, 159.99, 4.4, 2876, 'Adidas', 'Fashion'),
  mk(9, 'Levi\'s 501 Jeans', 49.99, 79.99, 4.3, 8921, 'Levi\'s', 'Fashion'),
  mk(10, 'Zara Floral Midi Dress', 59.99, 99.99, 4.2, 1234, 'Zara', 'Fashion'),
  mk(11, 'H&M Slim Chinos', 29.99, 49.99, 4.0, 876, 'H&M', 'Fashion'),
  mk(12, 'New Balance 574 Classic', 74.99, 109.99, 4.5, 4321, 'New Balance', 'Fashion'),
  mk(13, 'KitchenAid Stand Mixer', 299.99, 499.99, 4.8, 6543, 'KitchenAid', 'Home & Kitchen'),
  mk(14, 'Instant Pot Duo 7-in-1', 69.99, 109.99, 4.7, 11234, 'Instant Pot', 'Home & Kitchen'),
  mk(15, 'Dyson V15 Vacuum', 499.99, 749.99, 4.6, 3456, 'Dyson', 'Home & Kitchen'),
  mk(16, 'Philips Hue Starter Kit', 89.99, 139.99, 4.5, 5421, 'Philips', 'Home & Kitchen'),
  mk(17, 'Weber Gas Grill 3-Burner', 499.99, 699.99, 4.6, 2341, 'Weber', 'Home & Kitchen'),
  mk(18, 'Bowflex 552 Dumbbells', 299.99, 429.99, 4.6, 4320, 'Bowflex', 'Sports'),
  mk(19, 'Garmin Forerunner 255', 249.99, 349.99, 4.5, 1876, 'Garmin', 'Sports'),
  mk(20, 'Manduka PRO Yoga Mat', 79.99, 119.99, 4.7, 5678, 'Manduka', 'Sports'),
  mk(21, 'Titleist Pro V1 Golf Balls', 49.99, 69.99, 4.8, 8932, 'Titleist', 'Sports'),
  mk(22, 'Atomic Habits', 12.99, 19.99, 4.9, 45231, 'Penguin', 'Books'),
  mk(23, 'The Psychology of Money', 14.99, 22.99, 4.7, 23450, 'Harriman', 'Books'),
  mk(24, 'Sapiens: A Brief History', 11.99, 18.99, 4.6, 34210, 'Harper', 'Books'),
  mk(25, 'CeraVe Hydrating Cleanser', 14.99, 22.99, 4.7, 34210, 'CeraVe', 'Beauty'),
  mk(26, 'The Ordinary Vitamin C', 8.70, 15.99, 4.4, 18763, 'The Ordinary', 'Beauty'),
  mk(27, 'Neutrogena Sunscreen SPF 100', 12.99, 19.99, 4.5, 9876, 'Neutrogena', 'Beauty'),
];

const PAGE_SIZE = 12;

export default function Category() {
  const params = useParams();
  const slug = params.slug as string;
  const meta = CATEGORY_META[slug] ?? { name: slug, icon: Laptop, desc: 'Browse our collection', bg: 'from-indigo-600 to-violet-600' };
  const catName = CAT_MAP[slug] ?? slug;

  const products = ALL_PRODUCTS.filter(p => p.category === catName);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('latest');

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === 'price-asc') return list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') return list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, sort]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const Icon = meta.icon;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Category Hero */}
      <div className={`bg-gradient-to-r ${meta.bg} py-12 px-4`}>
        <div className="max-w-7xl mx-auto flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <Icon size={32} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white font-medium">{meta.name}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white">{meta.name}</h1>
            <p className="text-white/80 text-sm mt-1">{meta.desc} — <strong>{products.length} products</strong></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Sort bar */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">{products.length}</span> products</p>
          <select value={sort} onChange={e => setSort(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium">
            <option value="latest">Latest</option>
            <option value="rating">Best Rating</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {paginated.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">&#128722;</div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No products in this category yet</h3>
            <Link href="/products"><button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 mt-3">Browse All Products</button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {paginated.map(p => <ProductCard key={p.id} product={p} />)}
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
