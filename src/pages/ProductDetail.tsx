import { useState } from 'react';
import { Link, useParams } from 'wouter';
import { Heart, ShoppingCart, Star, Minus, Plus, ChevronRight, Shield, Truck, RotateCcw, Share2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_PRODUCT = {
  id: '1', name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones', sku: 'SONY-WH1000XM5-BLK',
  brand: 'Sony', category: 'Electronics', price: 279.99, originalPrice: 399.99,
  discount: 30, rating: 4.7, reviewCount: 5421, inStock: true, stockCount: 23,
  images: [
    'https://picsum.photos/seed/prod-main/600/600',
    'https://picsum.photos/seed/prod-side/600/600',
    'https://picsum.photos/seed/prod-back/600/600',
    'https://picsum.photos/seed/prod-close/600/600',
  ],
  description: `The Sony WH-1000XM5 redefines premium noise cancellation with its industry-leading technology. Featuring dual noise sensor technology with two noise-sensing microphones on each earcup, it captures more ambient sound than ever before and the Integrated Processor V1 eliminates more noise across more frequencies.\n\nWith up to 30 hours of battery life and quick charging (3 hours of playback from 3-minute charge), these headphones keep you going all day. The redesigned ear pads and headband use a new soft fit leather for long-wearing comfort.`,
  specifications: [
    { key: 'Driver Unit', value: '30mm, dome type (CCAW Voice coil)' },
    { key: 'Frequency Response', value: '4 Hz-40,000 Hz' },
    { key: 'Noise Cancellation', value: 'Yes, Industry-leading ANC' },
    { key: 'Battery Life', value: 'Up to 30 hours (NC ON)' },
    { key: 'Quick Charging', value: '3 min charge = 3 hours playback' },
    { key: 'Weight', value: '250g' },
    { key: 'Connectivity', value: 'Bluetooth 5.2, NFC, 3.5mm jack' },
    { key: 'Microphone', value: '4 microphones (2 per earcup)' },
    { key: 'Colors', value: 'Black, Platinum Silver, Midnight Blue' },
    { key: 'Warranty', value: '1 Year Manufacturer Warranty' },
  ],
  reviews: [
    { id: 1, user: 'Michael T.', avatar: 'https://i.pravatar.cc/40?u=michael', rating: 5, date: 'Dec 12, 2024', title: 'Absolutely the best headphones I\'ve owned', comment: 'The noise cancellation is unbelievable. I work in a noisy open office and these block out absolutely everything. Sound quality is phenomenal, battery life is great, and they\'re incredibly comfortable for all-day wear.', helpful: 124, verified: true },
    { id: 2, user: 'Emma R.', avatar: 'https://i.pravatar.cc/40?u=emma', rating: 5, date: 'Nov 28, 2024', title: 'Worth every penny', comment: 'I was hesitant about the price, but after a week of use I\'m completely sold. The ANC is leagues ahead of everything else I\'ve tried. Music sounds like you\'re in the studio with the artist.', helpful: 89, verified: true },
    { id: 3, user: 'David K.', avatar: 'https://i.pravatar.cc/40?u=david', rating: 4, date: 'Nov 15, 2024', title: 'Excellent, with one minor complaint', comment: 'Sound and ANC are fantastic. My only gripe is the touch controls take a little getting used to. Once you learn them though, very intuitive. Call quality is also superb.', helpful: 47, verified: true },
    { id: 4, user: 'Sophia L.', avatar: 'https://i.pravatar.cc/40?u=sophia', rating: 5, date: 'Oct 30, 2024', title: 'Perfect for travel and WFH', comment: 'Best purchase I\'ve made this year. The multipoint Bluetooth is a game changer — I switch between my phone and laptop seamlessly. Speak-to-chat feature is very cool too.', helpful: 63, verified: true },
  ],
};

const mk = (id: number, name: string, price: number, orig: number) => ({
  id, name, price, originalPrice: orig, discount: Math.round((1 - price / orig) * 100),
  rating: 4.3 + (id % 5) * 0.1, reviews: 1000 + id * 321,
  image: `https://picsum.photos/seed/rel${id}/300/300`, brand: 'Sony', inStock: true,
});

const RELATED_PRODUCTS = [mk(10, 'Bose QuietComfort 45', 249.99, 329.99), mk(11, 'Apple AirPods Max', 449.99, 549.99), mk(12, 'Jabra Evolve2 55', 219.99, 299.99), mk(13, 'Anker Q45 Headphones', 49.99, 79.99)];
const RECENTLY_VIEWED = [mk(14, 'Sony WF-1000XM5 Earbuds', 199.99, 299.99), mk(15, 'Samsung Galaxy Buds2 Pro', 149.99, 229.99), mk(16, 'JBL Tour One M2', 179.99, 249.99), mk(17, 'Sennheiser Momentum 4', 229.99, 349.99)];
// ─────────────────────────────────────────────────────────────────────────────

const TABS = ['Description', 'Specifications', 'Reviews'];

export default function ProductDetail() {
  const params = useParams();
  const p = MOCK_PRODUCT;

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = () => toast.success(`${p.name} added to cart!`);
  const handleBuyNow = () => { toast.success('Redirecting to checkout...'); };
  const handleWishlist = () => { setWishlisted(w => !w); toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-5 flex-wrap">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight size={12} />
          <Link href="/category/electronics" className="hover:text-indigo-600">Electronics</Link>
          <ChevronRight size={12} />
          <span className="text-slate-700 font-medium line-clamp-1 max-w-[200px]">{p.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7 mb-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image Gallery */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-3 border border-slate-100">
                <img src={p.images[activeImg]} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2">
                {p.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImg === i ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-100 hover:border-indigo-300'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              {/* Brand & Share */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <Link href="/category/electronics" className="text-xs font-bold text-indigo-600 uppercase tracking-wider hover:text-indigo-800">{p.brand}</Link>
                <button className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"><Share2 size={16} /></button>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-2">{p.name}</h1>

              {/* SKU & Category */}
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <span>SKU: <strong className="text-slate-700">{p.sku}</strong></span>
                <span>Category: <Link href="/category/electronics" className="text-indigo-600 hover:underline font-medium">{p.category}</Link></span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-800">{p.rating}</span>
                <span className="text-sm text-slate-500">{p.reviewCount.toLocaleString()} reviews</span>
              </div>

              {/* Price */}
              <div className="bg-slate-50 rounded-2xl p-4 mb-5">
                <div className="flex items-end gap-3">
                  <span className="text-3xl font-extrabold text-slate-900">${p.price.toFixed(2)}</span>
                  <span className="text-lg text-slate-400 line-through">${p.originalPrice.toFixed(2)}</span>
                  <span className="bg-rose-100 text-rose-600 text-sm font-bold px-2.5 py-1 rounded-full">-{p.discount}% OFF</span>
                </div>
                <p className="text-sm text-green-600 font-medium mt-1">You save ${(p.originalPrice - p.price).toFixed(2)}</p>
              </div>

              {/* Stock */}
              {p.inStock ? (
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                  <span className="text-sm text-green-700 font-medium">In Stock</span>
                  {p.stockCount < 30 && <span className="text-xs text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded-full">Only {p.stockCount} left!</span>}
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                  <span className="text-sm text-red-600 font-medium">Out of Stock</span>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-sm font-semibold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"><Minus size={16} /></button>
                  <span className="px-4 py-2 text-sm font-semibold text-slate-900 min-w-[40px] text-center border-x border-slate-200">{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"><Plus size={16} /></button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98]">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button onClick={handleBuyNow} className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98]">
                  Buy Now
                </button>
                <button onClick={handleWishlist} className={`p-3 rounded-xl border-2 transition-all ${wishlisted ? 'border-rose-400 bg-rose-50 text-rose-500' : 'border-slate-200 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500'}`}>
                  <Heart size={20} className={wishlisted ? 'fill-rose-500' : ''} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, text: 'Free Delivery', sub: 'On orders over $50' },
                  { icon: RotateCcw, text: 'Free Returns', sub: '30-day returns' },
                  { icon: Shield, text: '1 Year Warranty', sub: 'Manufacturer' },
                ].map(({ icon: Icon, text, sub }) => (
                  <div key={text} className="flex flex-col items-center text-center bg-slate-50 rounded-xl p-3">
                    <Icon size={18} className="text-indigo-600 mb-1" />
                    <p className="text-xs font-semibold text-slate-800">{text}</p>
                    <p className="text-[10px] text-slate-500">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Description / Specs / Reviews */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-6 overflow-hidden">
          <div className="flex border-b border-slate-100">
            {TABS.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} className={`px-6 py-4 text-sm font-semibold transition-colors relative ${activeTab === i ? 'text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}>
                {tab}
                {activeTab === i && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                {tab === 'Reviews' && <span className="ml-1.5 text-xs bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full font-bold">{p.reviews.length}</span>}
              </button>
            ))}
          </div>
          <div className="p-6">
            {activeTab === 0 && (
              <div className="prose prose-slate max-w-none text-sm leading-relaxed">
                {p.description.split('\n\n').map((para, i) => <p key={i} className="text-slate-700 mb-4 last:mb-0">{para}</p>)}
              </div>
            )}
            {activeTab === 1 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {p.specifications.map((s, i) => (
                      <tr key={s.key} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                        <td className="py-3 px-4 font-semibold text-slate-700 w-1/3">{s.key}</td>
                        <td className="py-3 px-4 text-slate-600">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === 2 && (
              <div className="space-y-5">
                {p.reviews.map(r => (
                  <div key={r.id} className="border border-slate-100 rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <img src={r.avatar} alt={r.user} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-slate-900">{r.user}</span>
                          {r.verified && <span className="text-[10px] text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">Verified Purchase</span>}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className={i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'} />)}
                          </div>
                          <span className="text-xs text-slate-400">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-1">{r.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{r.comment}</p>
                    <p className="text-xs text-slate-400 mt-2">{r.helpful} people found this helpful</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 relative inline-block">
            Related Products
            <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-indigo-600 rounded-full" />
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {RELATED_PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        {/* Recently Viewed */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 relative inline-block">
            Recently Viewed
            <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-indigo-600 rounded-full" />
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {RECENTLY_VIEWED.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
