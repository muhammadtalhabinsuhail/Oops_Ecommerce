import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Minus, Plus, Trash2, ShoppingCart, Tag, Truck, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { cart, loading, isMutating, updateQuantity, removeItem } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [, navigate] = useLocation();

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SAVE10') {
      setCouponApplied(true);
      toast.success('Coupon applied! 10% off your order.');
    } else {
      toast.error('Invalid coupon code. Try SAVE10');
    }
  };

  const items = cart.items;
  const subtotal = cart.subtotal;
  const discount = cart.discount;
  const couponDiscount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <ShoppingCart size={22} className="text-indigo-600" />
          <h1 className="text-2xl font-bold text-slate-900">Shopping Cart</h1>
          <span className="text-sm text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full font-medium">{items.length} items</span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
            <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart size={36} className="text-indigo-300" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Your cart is empty</h2>
            <p className="text-slate-500 text-sm mb-6">Add products to your cart to get started</p>
            <Link href="/products"><button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-all text-sm">Browse Products</button></Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cart items */}
            <div className="flex-1 space-y-3">
              {items.map(item => {
                const busy = isMutating(item.productId);
                return (
                  <div key={item.cartItemId} className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex gap-4 transition-opacity ${busy ? 'opacity-60' : ''}`}>
                    <Link href={`/product/${item.productId}`}>
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-slate-50 flex-shrink-0 hover:opacity-90 transition-opacity" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      {item.brand && <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider mb-0.5">{item.brand}</p>}
                      <Link href={`/product/${item.productId}`}>
                        <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 hover:text-indigo-700 transition-colors mb-1">{item.name}</h3>
                      </Link>
                      {!item.inStock && <p className="text-xs text-rose-500 font-medium mb-2">Out of stock</p>}
                      <div className="flex items-center justify-between flex-wrap gap-2 mt-2">
                        {/* Qty controls */}
                        <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                          <button disabled={busy} onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"><Minus size={14} /></button>
                          <span className="px-3 py-1.5 text-sm font-semibold text-slate-900 border-x border-slate-200 min-w-[36px] text-center">{item.quantity}</span>
                          <button disabled={busy || item.quantity >= item.stockCount} onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"><Plus size={14} /></button>
                        </div>
                        {/* Price */}
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">${item.lineTotal.toFixed(2)}</span>
                          {item.quantity > 1 && <span className="text-xs text-slate-400">(${item.price.toFixed(2)} each)</span>}
                          <button disabled={busy} onClick={() => removeItem(item.productId)} className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all ml-2 disabled:opacity-50"><Trash2 size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Continue shopping */}
              <Link href="/products">
                <div className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium py-2 cursor-pointer">
                  <ChevronRight size={16} className="rotate-180" /> Continue Shopping
                </div>
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:w-80 flex-shrink-0">
              {/* Coupon */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-4">
                <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag size={15} className="text-indigo-600" /> Apply Coupon</h3>
                {couponApplied ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center justify-between">
                    <span className="text-green-700 text-sm font-semibold">SAVE10 applied!</span>
                    <button onClick={() => { setCouponApplied(false); setCoupon(''); }} className="text-xs text-slate-500 hover:text-red-500">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Enter coupon code" className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-slate-50" />
                    <button onClick={applyCoupon} className="bg-indigo-600 text-white px-3 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">Apply</button>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h2 className="text-base font-bold text-slate-900 mb-4">Order Summary</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({cart.itemCount} items)</span>
                    <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Product Discount</span>
                      <span className="font-medium">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  {couponApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon (SAVE10)</span>
                      <span className="font-medium">-${couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span className="flex items-center gap-1"><Truck size={13} /> Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'font-medium text-slate-900'}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimated Tax (8%)</span>
                    <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                    <span className="font-bold text-slate-900">Grand Total</span>
                    <span className="text-xl font-extrabold text-indigo-700">${total.toFixed(2)}</span>
                  </div>
                </div>
                {shipping === 0 && (
                  <div className="mt-3 bg-green-50 rounded-xl px-3 py-2 text-xs text-green-700 font-medium">
                    You qualify for free shipping!
                  </div>
                )}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm hover:shadow-md mt-4 text-sm"
                >
                  Proceed to Checkout
                </button>
                <div className="flex items-center justify-center gap-2 mt-3 text-xs text-slate-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  Secure 256-bit SSL encryption
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
