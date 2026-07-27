import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ShoppingCart, Heart, Search, Menu, X, User, ChevronDown, Laptop, Shirt, Home, Activity, BookOpen, Sparkles, Phone, Watch } from 'lucide-react';

const CART_COUNT = 3;
const WISHLIST_COUNT = 5;

const CATEGORIES = [
  {
    name: 'Electronics', icon: Laptop, slug: 'electronics',
    sub: ['Mobile Phones', 'Laptops', 'Tablets', 'Headphones']
  },
  {
    name: 'Fashion', icon: Shirt, slug: 'fashion',
    sub: ['Men\'s Clothing', 'Women\'s Clothing', 'Kids Wear', 'Footwear']
  },
  {
    name: 'Home & Kitchen', icon: Home, slug: 'home-kitchen',
    sub: ['Furniture', 'Kitchen Appliances', 'Bedding', 'Decor']
  },
  {
    name: 'Sports', icon: Activity, slug: 'sports',
    sub: ['Fitness Equipment', 'Outdoor Gear', 'Team Sports', 'Yoga & Pilates']
  },
  {
    name: 'Books', icon: BookOpen, slug: 'books',
    sub: ['Fiction', 'Non-Fiction', 'Educational', 'Children\'s Books']
  },
  {
    name: 'Beauty', icon: Sparkles, slug: 'beauty',
    sub: ['Skincare', 'Makeup', 'Haircare', 'Fragrances']
  },
  {
    name: 'Phones', icon: Phone, slug: 'phones',
    sub: ['Smartphones', 'Accessories', 'Cases', 'Chargers']
  },
  {
    name: 'Watches', icon: Watch, slug: 'watches',
    sub: ['Men\'s Watches', 'Women\'s Watches', 'Smart Watches', 'Accessories']
  },
];

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [, navigate] = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const openMega = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    timerRef.current = setTimeout(() => setMegaOpen(false), 150);
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
      {/* Top announcement bar */}
      <div className="bg-indigo-600 text-white text-center py-1.5 text-xs font-medium">
        Free shipping on orders over $50 | Use code <strong>SAVE10</strong> for 10% off your first order
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-1">
            <span className="text-2xl font-extrabold text-indigo-600 tracking-tight">Shop</span>
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight">Zone</span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 hidden sm:flex items-center">
            <div className="relative w-full max-w-2xl mx-auto">
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm bg-slate-50 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-1.5 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Search size={15} />
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 ml-auto sm:ml-0">
            <Link href="/wishlist" className="relative flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors group">
              <Heart size={20} className="text-slate-600 group-hover:text-indigo-600 transition-colors" />
              <span className="hidden sm:block text-xs text-slate-600 group-hover:text-indigo-600 font-medium">Wishlist</span>
              {WISHLIST_COUNT > 0 && (
                <span className="absolute -top-0.5 right-0.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{WISHLIST_COUNT}</span>
              )}
            </Link>
            <Link href="/cart" className="relative flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors group">
              <ShoppingCart size={20} className="text-slate-600 group-hover:text-indigo-600 transition-colors" />
              <span className="hidden sm:block text-xs text-slate-600 group-hover:text-indigo-600 font-medium">Cart</span>
              {CART_COUNT > 0 && (
                <span className="absolute -top-0.5 right-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{CART_COUNT}</span>
              )}
            </Link>
            <Link href="/profile" className="flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors group">
              <User size={20} className="text-slate-600 group-hover:text-indigo-600 transition-colors" />
              <span className="hidden sm:block text-xs text-slate-600 group-hover:text-indigo-600 font-medium">Account</span>
            </Link>
            <button className="sm:hidden p-2 rounded-lg hover:bg-slate-50" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="sm:hidden pb-3">
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-1.5 rounded-lg">
              <Search size={15} />
            </button>
          </div>
        </form>
      </div>

      {/* Category mega menu bar */}
      <div className="border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-0.5 h-10 overflow-x-auto scrollbar-none" ref={megaRef}>
            {/* All Categories with mega menu */}
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
            >
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors whitespace-nowrap">
                <Menu size={14} />
                <span>All Categories</span>
                <ChevronDown size={14} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega dropdown */}
              {megaOpen && (
                <div
                  className="absolute top-full left-0 w-[680px] bg-white rounded-xl shadow-2xl border border-slate-100 p-5 grid grid-cols-4 gap-4 z-50 mt-1"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  {CATEGORIES.map(cat => (
                    <div key={cat.slug}>
                      <Link
                        href={`/category/${cat.slug}`}
                        className="flex items-center gap-1.5 font-semibold text-slate-800 hover:text-indigo-600 text-sm mb-2 transition-colors"
                        onClick={() => setMegaOpen(false)}
                      >
                        <cat.icon size={14} className="text-indigo-500" />
                        {cat.name}
                      </Link>
                      <ul className="space-y-1">
                        {cat.sub.map(s => (
                          <li key={s}>
                            <Link
                              href={`/category/${cat.slug}`}
                              className="text-xs text-slate-500 hover:text-indigo-600 transition-colors block"
                              onClick={() => setMegaOpen(false)}
                            >
                              {s}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick category links */}
            {CATEGORIES.slice(0, 6).map(cat => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
            <Link href="/products?sale=true" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors whitespace-nowrap">
              Flash Sale
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="sm:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              <cat.icon size={16} />
              {cat.name}
            </Link>
          ))}
          <Link href="/login" className="block py-2 px-3 rounded-lg text-sm font-semibold text-indigo-600 hover:bg-indigo-50" onClick={() => setMobileOpen(false)}>
            Login / Register
          </Link>
        </div>
      )}
    </header>
  );
}
