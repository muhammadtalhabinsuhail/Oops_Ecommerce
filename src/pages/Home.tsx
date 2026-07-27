import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronLeft, ChevronRight, Clock, Star, Zap, TrendingUp, Sparkles, Laptop, Shirt, Home as HomeIcon, Activity, BookOpen, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SkeletonCard from '@/components/SkeletonCard';
import { toast } from 'sonner';

// ─── Mock Data ───────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  { id: 1, title: 'Summer Sale — Up to 70% Off', subtitle: 'Shop top brands at unbeatable prices this season', cta: 'Shop Now', bg: 'from-indigo-600 via-violet-600 to-purple-700', badge: 'Limited Time', link: '/products' },
  { id: 2, title: 'New Arrivals in Electronics', subtitle: 'Latest gadgets and tech delivered right to your door', cta: 'Explore Tech', bg: 'from-blue-600 via-cyan-500 to-teal-500', badge: 'Just In', link: '/category/electronics' },
  { id: 3, title: 'Fashion Week Specials', subtitle: 'Trendy styles for every occasion, every season', cta: 'Shop Fashion', bg: 'from-rose-500 via-pink-500 to-fuchsia-600', badge: 'Trending', link: '/category/fashion' },
  { id: 4, title: 'Home Makeover Sale', subtitle: 'Transform your space with our curated home collection', cta: 'Shop Home', bg: 'from-amber-500 via-orange-500 to-red-500', badge: 'Best Value', link: '/category/home-kitchen' },
];

const CATEGORIES = [
  { id: 1, name: 'Electronics', icon: Laptop, count: '2,340+', slug: 'electronics', color: 'bg-blue-50 text-blue-600 border-blue-100' },
  { id: 2, name: 'Fashion', icon: Shirt, count: '5,120+', slug: 'fashion', color: 'bg-rose-50 text-rose-600 border-rose-100' },
  { id: 3, name: 'Home & Kitchen', icon: HomeIcon, count: '1,890+', slug: 'home-kitchen', color: 'bg-amber-50 text-amber-600 border-amber-100' },
  { id: 4, name: 'Sports', icon: Activity, count: '980+', slug: 'sports', color: 'bg-green-50 text-green-600 border-green-100' },
  { id: 5, name: 'Books', icon: BookOpen, count: '3,450+', slug: 'books', color: 'bg-purple-50 text-purple-600 border-purple-100' },
  { id: 6, name: 'Beauty', icon: Sparkles, count: '760+', slug: 'beauty', color: 'bg-pink-50 text-pink-600 border-pink-100' },
];

const mkProduct = (id: number, name: string, price: number, orig: number, rating: number, reviews: number, brand: string, badge?: string) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating, reviews, image: `https://picsum.photos/seed/p${id}/300/300`, brand, badge, inStock: true,
});

const FEATURED_PRODUCTS = [
  mkProduct(1, 'Wireless Noise-Cancelling Headphones Pro', 89.99, 199.99, 4.5, 2847, 'Sony', 'Best Seller'),
  mkProduct(2, 'Ultra Slim 4K Smart TV 55"', 549.99, 899.99, 4.3, 1234, 'Samsung'),
  mkProduct(3, 'Running Shoes Air Max Elite', 79.99, 129.99, 4.6, 3421, 'Nike'),
  mkProduct(4, 'Instant Pot Duo 7-in-1 Cooker', 59.99, 99.99, 4.7, 8932, 'Instant Pot'),
  mkProduct(5, 'Mechanical Gaming Keyboard RGB', 49.99, 89.99, 4.4, 1567, 'Corsair'),
  mkProduct(6, 'Yoga Mat Premium Non-Slip', 29.99, 59.99, 4.5, 2103, 'Manduka'),
  mkProduct(7, 'Moisturizing Vitamin C Serum', 24.99, 49.99, 4.6, 5678, 'CeraVe'),
  mkProduct(8, 'Stainless Steel Water Bottle 32oz', 19.99, 39.99, 4.7, 7890, 'Hydro Flask'),
];

const BEST_SELLERS = [
  mkProduct(9, 'Apple AirPods Pro 2nd Gen', 199.99, 249.99, 4.8, 12043, 'Apple', 'Top Seller'),
  mkProduct(10, 'Men\'s Classic Oxford Shirt', 34.99, 59.99, 4.3, 892, 'Ralph Lauren'),
  mkProduct(11, 'Cast Iron Skillet 12"', 39.99, 69.99, 4.8, 4521, 'Lodge'),
  mkProduct(12, 'Whey Protein Powder 5lb', 54.99, 79.99, 4.5, 3210, 'Optimum'),
  mkProduct(13, 'The Lean Startup (Book)', 14.99, 24.99, 4.6, 9876, 'Crown Biz'),
  mkProduct(14, 'Retinol Anti-Aging Cream', 28.99, 49.99, 4.4, 2341, 'RoC'),
];

const NEW_ARRIVALS = [
  mkProduct(15, 'iPhone 15 Pro Max Case', 19.99, 34.99, 4.4, 234, 'Spigen', 'New'),
  mkProduct(16, 'Women\'s Maxi Summer Dress', 44.99, 79.99, 4.5, 156, 'Zara', 'New'),
  mkProduct(17, 'Smart Air Purifier WiFi', 149.99, 249.99, 4.3, 89, 'Levoit', 'New'),
  mkProduct(18, 'Adjustable Dumbbell Set 50lb', 199.99, 299.99, 4.6, 312, 'Bowflex', 'New'),
  mkProduct(19, 'Midnight Library (Novel)', 12.99, 18.99, 4.7, 5432, 'Viking', 'New'),
  mkProduct(20, 'Vitamin D3 + K2 Supplement', 18.99, 29.99, 4.5, 1234, 'NatureWise', 'New'),
];

const FLASH_SALE = [
  mkProduct(21, 'Dyson V15 Vacuum Cordless', 349.99, 649.99, 4.7, 3210, 'Dyson'),
  mkProduct(22, 'Samsung Galaxy Watch 5 Pro', 199.99, 449.99, 4.5, 1876, 'Samsung'),
  mkProduct(23, 'KitchenAid Stand Mixer 5Qt', 249.99, 449.99, 4.8, 6543, 'KitchenAid'),
  mkProduct(24, 'Canon EOS M50 Camera Kit', 499.99, 849.99, 4.6, 987, 'Canon'),
];

const BRANDS = ['Apple', 'Samsung', 'Nike', 'Sony', 'Adidas', 'LG', 'HP', 'Canon', 'Dell', 'Reebok', 'Lenovo', 'Philips'];

const REVIEWS = [
  { id: 1, name: 'Sarah M.', avatar: 'https://i.pravatar.cc/48?u=sarah', rating: 5, text: 'ShopZone has become my go-to for everything. Fast shipping, great prices, and the products are always exactly as described. Highly recommend!', date: '2 days ago', verified: true },
  { id: 2, name: 'James K.', avatar: 'https://i.pravatar.cc/48?u=james', rating: 5, text: 'Incredible selection and the customer service team is super responsive. Had an issue with my order and it was resolved within hours.', date: '1 week ago', verified: true },
  { id: 3, name: 'Priya L.', avatar: 'https://i.pravatar.cc/48?u=priya', rating: 4, text: 'Love the variety of products. The website is clean and easy to navigate. Would love even more filter options on the product pages.', date: '2 weeks ago', verified: true },
  { id: 4, name: 'Marcus T.', avatar: 'https://i.pravatar.cc/48?u=marcus', rating: 5, text: 'Best prices I\'ve found online for electronics. The product descriptions are accurate and detailed. My new favorite shopping spot.', date: '3 weeks ago', verified: true },
];
// ─────────────────────────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle, link }: { title: string; subtitle?: string; link?: string }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 relative inline-block">
          {title}
          <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-indigo-600 rounded-full" />
        </h2>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {link && (
        <Link href={link} className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors">
          View All <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'} />
      ))}
    </div>
  );
}

export default function Home() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [flashTime, setFlashTime] = useState({ h: 5, m: 42, s: 17 });
  const [email, setEmail] = useState('');
  const [, navigate] = useLocation();
  const [searchQ, setSearchQ] = useState('');
  const carouselRef = useRef<HTMLDivElement>(null);

  // Auto-advance slider
  useEffect(() => {
    const t = setInterval(() => setSlideIdx(i => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // Fake loading for featured section
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // Flash sale countdown
  useEffect(() => {
    const t = setInterval(() => {
      setFlashTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[slideIdx];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQ.trim()) navigate(`/search?q=${encodeURIComponent(searchQ)}`);
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir === 'right' ? 300 : -300, behavior: 'smooth' });
    }
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* ── Hero Slider ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: '420px' }}>
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 bg-gradient-to-r ${s.bg} transition-opacity duration-700 flex items-center justify-center`}
            style={{ opacity: i === slideIdx ? 1 : 0 }}
          >
            <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                {s.badge}
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-sm max-w-2xl leading-tight mb-3">
                {s.title}
              </h1>
              <p className="text-white/85 text-lg mb-6 max-w-md">{s.subtitle}</p>
              <Link href={s.link}>
                <span className="inline-block bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                  {s.cta}
                </span>
              </Link>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button onClick={() => setSlideIdx(i => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
          <ChevronLeft size={20} />
        </button>
        <button onClick={() => setSlideIdx(i => (i + 1) % HERO_SLIDES.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlideIdx(i)} className={`rounded-full transition-all ${i === slideIdx ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50'}`} />
          ))}
        </div>
      </section>

      {/* ── Search Bar ──────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100 py-5">
        <div className="max-w-3xl mx-auto px-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <select className="border border-slate-200 rounded-xl px-3 py-3 text-sm text-slate-600 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 hidden sm:block">
              <option>All Categories</option>
              {CATEGORIES.map(c => <option key={c.slug}>{c.name}</option>)}
            </select>
            <input
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              type="search"
              placeholder="Search for products, brands, and more..."
              className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50"
            />
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">

        {/* ── Shop by Categories ───────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Shop by Category" subtitle="Find what you're looking for" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.slug} href={`/category/${cat.slug}`}>
                <div className={`border-2 rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-md ${cat.color}`}>
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <cat.icon size={22} />
                  </div>
                  <p className="text-sm font-semibold text-center">{cat.name}</p>
                  <p className="text-[10px] font-medium opacity-70">{cat.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Featured Products ────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Featured Products" subtitle="Hand-picked just for you" link="/products" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : FEATURED_PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)
            }
          </div>
        </section>

        {/* ── Flash Sale ───────────────────────────────────────────────────── */}
        <section className="bg-gradient-to-r from-rose-600 to-orange-500 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2.5 rounded-xl">
                <Zap size={24} className="text-white fill-white" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white">Flash Sale</h2>
                <p className="text-white/80 text-sm">Deals ending soon — don't miss out!</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-white/80" />
              <span className="text-white/80 text-sm font-medium">Ends in:</span>
              {[pad(flashTime.h), pad(flashTime.m), pad(flashTime.s)].map((val, i) => (
                <span key={i} className="flex items-center">
                  <span className="bg-white text-rose-600 font-extrabold text-lg px-2.5 py-1 rounded-lg tabular-nums min-w-[2.5rem] text-center">{val}</span>
                  {i < 2 && <span className="text-white font-bold mx-1">:</span>}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FLASH_SALE.map(p => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group">
                  <div className="aspect-square overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] text-rose-500 font-bold uppercase mb-0.5">{p.brand}</p>
                    <p className="text-xs font-semibold text-slate-800 line-clamp-2 mb-1.5">{p.name}</p>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900">${p.price}</span>
                      <span className="text-xs text-slate-400 line-through">${p.originalPrice}</span>
                      <span className="bg-rose-100 text-rose-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-auto">-{p.discount}%</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/products">
              <span className="inline-block bg-white text-rose-600 font-bold px-8 py-2.5 rounded-xl hover:bg-white/90 transition-all cursor-pointer text-sm">
                View All Flash Sale Items
              </span>
            </Link>
          </div>
        </section>

        {/* ── Best Sellers ─────────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Best Sellers" subtitle="Top-rated by our customers" link="/products" />
          <div className="relative">
            <button onClick={() => scrollCarousel('left')} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-indigo-50 transition-colors hidden sm:flex">
              <ChevronLeft size={18} className="text-slate-600" />
            </button>
            <div ref={carouselRef} className="flex gap-4 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: 'none' }}>
              {BEST_SELLERS.map(p => (
                <div key={p.id} className="flex-shrink-0 w-56">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
            <button onClick={() => scrollCarousel('right')} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-indigo-50 transition-colors hidden sm:flex">
              <ChevronRight size={18} className="text-slate-600" />
            </button>
          </div>
        </section>

        {/* ── New Arrivals ─────────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="New Arrivals" subtitle="Fresh products just landed" link="/products" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {NEW_ARRIVALS.map(p => (
              <div key={p.id} className="flex-shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>

        {/* ── Popular Brands ───────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Popular Brands" subtitle="Shop from world-class names" />
          <div className="flex flex-wrap gap-3">
            {BRANDS.map(brand => (
              <Link key={brand} href={`/products?brand=${brand}`}>
                <span className="px-5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                  {brand}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Customer Reviews ─────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="What Our Customers Say" subtitle="Real reviews from verified buyers" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEWS.map(r => (
              <div key={r.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={r.rating} />
                      {r.verified && <span className="text-[10px] text-green-600 font-medium">Verified</span>}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-2">"{r.text}"</p>
                <p className="text-[11px] text-slate-400">{r.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Newsletter ───────────────────────────────────────────────────── */}
        <section className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 sm:p-12 text-center">
          <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-2">Exclusive Offer</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Get 10% Off Your First Order</h2>
          <p className="text-white/75 mb-7 text-lg">Subscribe to our newsletter and never miss a deal, drop, or discount.</p>
          <form
            onSubmit={e => { e.preventDefault(); if (email) { toast.success('You\'re subscribed! Check your inbox for your discount code.'); setEmail(''); } }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white focus:bg-white/20 text-sm"
            />
            <button type="submit" className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-all shrink-0 text-sm">
              Subscribe
            </button>
          </form>
          <p className="text-white/50 text-xs mt-3">No spam, ever. Unsubscribe any time.</p>
        </section>

      </div>
      <Footer />
    </div>
  );
}
