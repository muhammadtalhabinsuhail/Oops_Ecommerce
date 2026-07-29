import { useEffect, useState } from 'react';
import { Link, useParams } from 'wouter';
import { Heart, ShoppingCart, Star, Minus, Plus, ChevronRight, Shield, Truck, RotateCcw, Share2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { toProductCardShape } from '@/lib/types';
import type { ProductDetail as ProductDetailType, ProductSummary } from '@/lib/types';

const TABS = ['Description', 'Specifications', 'Reviews'];

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<ProductDetailType | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState<ProductSummary[]>([]);

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const { addToCart, isMutating } = useCart();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setActiveImg(0);
    setQty(1);
    setActiveTab(0);

    api.get<ProductDetailType>(`/products/${id}`, false).then(res => {
      if (cancelled) return;
      if (res.success && res.data) {
        setProduct(res.data);
        api.get<ProductSummary[]>(`/products/${res.data.id}/related?count=4`).then(r => {
          if (!cancelled && r.data) setRelated(r.data);
        });
      } else {
        setNotFound(true);
      }
      setLoading(false);
    });

    return () => { cancelled = true; };
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product.id, qty);
  };
  const handleBuyNow = () => toast.success('Redirecting to checkout...');
  const handleWishlist = () => { setWishlisted(w => !w); toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7 mb-6 grid lg:grid-cols-[24rem_1fr] gap-8">
            <div className="skeleton aspect-square rounded-2xl" />
            <div className="space-y-4">
              <div className="skeleton h-6 w-2/3 rounded" />
              <div className="skeleton h-4 w-1/3 rounded" />
              <div className="skeleton h-24 rounded-2xl" />
              <div className="skeleton h-10 w-1/2 rounded" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="text-xl font-bold text-slate-800 mb-2">Product not found</h1>
          <p className="text-slate-500 text-sm mb-6">This product may have been removed or is no longer available.</p>
          <Link href="/products"><button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700">Browse All Products</button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const p = product;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-5 flex-wrap">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight size={12} />
          <Link href={`/category/${p.categorySlug}`} className="hover:text-indigo-600">{p.category}</Link>
          <ChevronRight size={12} />
          <span className="text-slate-700 font-medium line-clamp-1 max-w-[200px]">{p.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7 mb-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image Gallery */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-3 border border-slate-100">
                <img src={p.images[activeImg] ?? p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              {p.images.length > 1 && (
                <div className="flex gap-2">
                  {p.images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImg === i ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-100 hover:border-indigo-300'}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 mb-2">
                {p.brand && <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{p.brand}</span>}
                <button className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"><Share2 size={16} /></button>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-2">{p.name}</h1>

              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <span>SKU: <strong className="text-slate-700">{p.sku}</strong></span>
                <span>Category: <Link href={`/category/${p.categorySlug}`} className="text-indigo-600 hover:underline font-medium">{p.category}</Link></span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-800">{p.rating}</span>
                <span className="text-sm text-slate-500">{p.reviewCount.toLocaleString()} reviews</span>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 mb-5">
                <div className="flex items-end gap-3">
                  <span className="text-3xl font-extrabold text-slate-900">${p.price.toFixed(2)}</span>
                  {p.originalPrice && p.originalPrice > p.price && (
                    <>
                      <span className="text-lg text-slate-400 line-through mb-0.5">${p.originalPrice.toFixed(2)}</span>
                      <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2 py-1 rounded-full mb-1">-{p.discount}% OFF</span>
                    </>
                  )}
                </div>
                <p className={`text-sm mt-2 font-medium ${p.inStock ? 'text-green-600' : 'text-rose-500'}`}>
                  {p.inStock ? `In Stock (${p.stockCount} available)` : 'Out of Stock'}
                </p>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <span className="text-sm font-semibold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"><Minus size={16} /></button>
                  <span className="px-4 py-2 text-sm font-semibold text-slate-900 min-w-[40px] text-center border-x border-slate-200">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(p.stockCount || q + 1, q + 1))} className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"><Plus size={16} /></button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button onClick={handleAddToCart} disabled={!p.inStock || isMutating(p.id)} className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                  <ShoppingCart size={18} /> {isMutating(p.id) ? 'Adding...' : 'Add to Cart'}
                </button>
                <button onClick={handleBuyNow} disabled={!p.inStock} className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                  Buy Now
                </button>
                <button onClick={handleWishlist} className={`p-3 rounded-xl border-2 transition-all ${wishlisted ? 'border-rose-400 bg-rose-50 text-rose-500' : 'border-slate-200 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500'}`}>
                  <Heart size={20} className={wishlisted ? 'fill-rose-500' : ''} />
                </button>
              </div>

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
                {(p.description ?? 'No description available for this product.').split('\n\n').map((para, i) => <p key={i} className="text-slate-700 mb-4 last:mb-0">{para}</p>)}
              </div>
            )}
            {activeTab === 1 && (
              p.specifications.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No specifications listed for this product.</p>
              ) : (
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
              )
            )}
            {activeTab === 2 && (
              p.reviews.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No reviews yet. Be the first to review this product!</p>
              ) : (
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
                      {r.title && <h4 className="text-sm font-semibold text-slate-800 mb-1">{r.title}</h4>}
                      {r.comment && <p className="text-sm text-slate-600 leading-relaxed">{r.comment}</p>}
                      <p className="text-xs text-slate-400 mt-2">{r.helpful} people found this helpful</p>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        </div>

        {/* Related Products */}
        {(related.length > 0) && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4 relative inline-block">
              Related Products
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-indigo-600 rounded-full" />
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              {related.map(rp => <ProductCard key={rp.id} product={toProductCardShape(rp)} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
