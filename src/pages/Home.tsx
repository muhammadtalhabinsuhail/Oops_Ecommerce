import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronLeft, ChevronRight, Clock, Star, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SkeletonCard from '@/components/SkeletonCard';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { resolveIcon } from '@/lib/icons';
import { toProductCardShape } from '@/lib/types';
import type { HomeFeed } from '@/lib/types';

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
  const [feed, setFeed] = useState<HomeFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [flashTime, setFlashTime] = useState({ h: 5, m: 42, s: 17 });
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [, navigate] = useLocation();
  const [searchQ, setSearchQ] = useState('');
  const carouselRef = useRef<HTMLDivElement>(null);

  // Fetch the whole home feed in one call
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.get<HomeFeed>('/home').then(res => {
      if (cancelled) return;
      if (res.success && res.data) setFeed(res.data);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  // Auto-advance slider
  useEffect(() => {
    if (!feed?.heroSlides.length) return;
    const t = setInterval(() => setSlideIdx(i => (i + 1) % feed.heroSlides.length), 5000);
    return () => clearInterval(t);
  }, [feed?.heroSlides.length]);

  // Flash sale countdown (purely cosmetic timer, not tied to backend)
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQ.trim()) navigate(`/search?q=${encodeURIComponent(searchQ)}`);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribing(true);
    const result = await api.post('/home/newsletter', { email });
    setSubscribing(false);
    // Failure is already toasted by api.post — only handle the success case here.
    if (result.success) {
      toast.success(result.message);
      setEmail('');
    }
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir === 'right' ? 300 : -300, behavior: 'smooth' });
    }
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  const heroSlides = feed?.heroSlides ?? [];
  const slide = heroSlides[slideIdx];
  const categories = feed?.categories ?? [];
  const featuredProducts = feed?.featuredProducts ?? [];
  const bestSellers = feed?.bestSellers ?? [];
  const newArrivals = feed?.newArrivals ?? [];
  const flashSale = feed?.flashSale ?? [];
  const brands = feed?.brands ?? [];
  const testimonials = feed?.testimonials ?? [];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* ── Hero Slider ─────────────────────────────────────────────────────── */}
      {heroSlides.length > 0 && (
        <section className="relative overflow-hidden" style={{ height: '420px' }}>
          {heroSlides.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 bg-gradient-to-r ${s.bgClasses || 'from-indigo-600 to-violet-600'} transition-opacity duration-700 flex items-center justify-center`}
              style={{ opacity: i === slideIdx ? 1 : 0 }}
            >
              <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
                {s.badge && (
                  <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                    {s.badge}
                  </span>
                )}
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-sm max-w-2xl leading-tight mb-3">
                  {s.title}
                </h1>
                {s.subtitle && <p className="text-white/85 text-lg mb-6 max-w-md">{s.subtitle}</p>}
                <Link href={s.ctaLink}>
                  <span className="inline-block bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                    {s.ctaText}
                  </span>
                </Link>
              </div>
            </div>
          ))}

          <button onClick={() => setSlideIdx(i => (i - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setSlideIdx(i => (i + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => setSlideIdx(i)} className={`rounded-full transition-all ${i === slideIdx ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50'}`} />
            ))}
          </div>
        </section>
      )}

      {/* ── Search Bar ──────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100 py-5">
        <div className="max-w-3xl mx-auto px-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <select className="border border-slate-200 rounded-xl px-3 py-3 text-sm text-slate-600 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 hidden sm:block">
              <option>All Categories</option>
              {categories.map(c => <option key={c.slug}>{c.name}</option>)}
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
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)
              : categories.map(cat => {
                  const Icon = resolveIcon(cat.icon);
                  return (
                    <Link key={cat.slug} href={`/category/${cat.slug}`}>
                      <div className={`border-2 rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-md ${cat.color || 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                          <Icon size={22} />
                        </div>
                        <p className="text-sm font-semibold text-center">{cat.name}</p>
                        <p className="text-[10px] font-medium opacity-70">{cat.productCount}+ items</p>
                      </div>
                    </Link>
                  );
                })
            }
            {!loading && categories.length === 0 && (
              <p className="col-span-full text-center text-sm text-slate-400 py-6">No categories available yet.</p>
            )}
          </div>
        </section>

        {/* ── Featured Products ────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Featured Products" subtitle="Hand-picked just for you" link="/products" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : featuredProducts.map(p => <ProductCard key={p.id} product={toProductCardShape(p)} />)
            }
            {!loading && featuredProducts.length === 0 && (
              <p className="col-span-full text-center text-sm text-slate-400 py-6">No featured products yet.</p>
            )}
          </div>
        </section>

        {/* ── Flash Sale ───────────────────────────────────────────────────── */}
        {(loading || flashSale.length > 0) && (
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
              {flashSale.map(p => (
                <Link key={p.id} href={`/product/${p.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group">
                    <div className="aspect-square overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] text-rose-500 font-bold uppercase mb-0.5">{p.brand}</p>
                      <p className="text-xs font-semibold text-slate-800 line-clamp-2 mb-1.5">{p.name}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">${p.price.toFixed(2)}</span>
                        {p.originalPrice && <span className="text-xs text-slate-400 line-through">${p.originalPrice.toFixed(2)}</span>}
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
        )}

        {/* ── Best Sellers ─────────────────────────────────────────────────── */}
        {(loading || bestSellers.length > 0) && (
          <section>
            <SectionHeader title="Best Sellers" subtitle="Top-rated by our customers" link="/products" />
            <div className="relative">
              <button onClick={() => scrollCarousel('left')} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-indigo-50 transition-colors hidden sm:flex">
                <ChevronLeft size={18} className="text-slate-600" />
              </button>
              <div ref={carouselRef} className="flex gap-4 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: 'none' }}>
                {bestSellers.map(p => (
                  <div key={p.id} className="flex-shrink-0 w-56">
                    <ProductCard product={toProductCardShape(p)} />
                  </div>
                ))}
              </div>
              <button onClick={() => scrollCarousel('right')} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-indigo-50 transition-colors hidden sm:flex">
                <ChevronRight size={18} className="text-slate-600" />
              </button>
            </div>
          </section>
        )}

        {/* ── New Arrivals ─────────────────────────────────────────────────── */}
        {(loading || newArrivals.length > 0) && (
          <section>
            <SectionHeader title="New Arrivals" subtitle="Fresh products just landed" link="/products" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {newArrivals.map(p => (
                <div key={p.id} className="flex-shrink-0">
                  <ProductCard product={toProductCardShape(p)} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Popular Brands ───────────────────────────────────────────────── */}
        {brands.length > 0 && (
          <section>
            <SectionHeader title="Popular Brands" subtitle="Shop from world-class names" />
            <div className="flex flex-wrap gap-3">
              {brands.map(brand => (
                <Link key={brand} href={`/products?brand=${encodeURIComponent(brand)}`}>
                  <span className="px-5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                    {brand}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Customer Reviews ─────────────────────────────────────────────── */}
        {testimonials.length > 0 && (
          <section>
            <SectionHeader title="What Our Customers Say" subtitle="Real reviews from verified buyers" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {testimonials.map(r => (
                <div key={r.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={`https://i.pravatar.cc/48?u=review${r.id}`} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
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
        )}

        {/* ── Newsletter ───────────────────────────────────────────────────── */}
        <section className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 sm:p-12 text-center">
          <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-2">Exclusive Offer</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Get 10% Off Your First Order</h2>
          <p className="text-white/75 mb-7 text-lg">Subscribe to our newsletter and never miss a deal, drop, or discount.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white focus:bg-white/20 text-sm"
            />
            <button type="submit" disabled={subscribing} className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-all shrink-0 text-sm disabled:opacity-60">
              {subscribing ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          <p className="text-white/50 text-xs mt-3">No spam, ever. Unsubscribe any time.</p>
        </section>

      </div>
      <Footer />
    </div>
  );
}
