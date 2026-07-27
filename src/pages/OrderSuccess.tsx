import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Check, Download, ShoppingBag, Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

export default function OrderSuccess() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  const orderNumber = '#ORD-2024-89342';
  const deliveryDate = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        {/* Animated checkmark */}
        <div
          className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 transition-all duration-700"
          style={{ transform: visible ? 'scale(1)' : 'scale(0)', opacity: visible ? 1 : 0 }}
        >
          <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
            <Check size={32} strokeWidth={3} className="text-white" />
          </div>
        </div>

        <div
          className="transition-all duration-700 delay-300"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border border-green-100">
            Order Confirmed
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Order Placed Successfully!</h1>
          <p className="text-slate-600 text-base mb-6">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>

          {/* Order info card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-500 font-medium mb-1">Order Number</p>
                <p className="text-lg font-extrabold text-indigo-700">{orderNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-500 font-medium mb-1">Estimated Delivery</p>
                <p className="text-sm font-bold text-slate-800">{deliveryDate}</p>
              </div>
            </div>
            <div className="mt-4 bg-indigo-50 rounded-xl px-4 py-3 border border-indigo-100">
              <p className="text-xs text-indigo-700 font-medium text-center">
                A confirmation email has been sent to your registered email address.
              </p>
            </div>
          </div>

          {/* Order timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
            <h3 className="text-sm font-bold text-slate-800 mb-4 text-left">Order Status</h3>
            <div className="flex items-center justify-between">
              {[
                { label: 'Ordered', active: true },
                { label: 'Confirmed', active: true },
                { label: 'Packed', active: false },
                { label: 'Shipped', active: false },
                { label: 'Delivered', active: false },
              ].map((s, i, arr) => (
                <div key={s.label} className="flex items-center gap-0">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s.active ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                      {s.active ? <Check size={14} strokeWidth={3} /> : i + 1}
                    </div>
                    <span className="text-[10px] font-medium text-slate-600 text-center whitespace-nowrap">{s.label}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className={`h-0.5 w-10 sm:w-14 mx-1 mb-4 ${s.active && arr[i + 1].active ? 'bg-green-500' : 'bg-slate-200'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/" className="flex-1">
              <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm">
                <Home size={16} /> Continue Shopping
              </button>
            </Link>
            <button
              onClick={() => toast.info('Invoice download will be available soon!')}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-indigo-200 text-indigo-700 font-bold py-3.5 rounded-xl hover:bg-indigo-50 hover:border-indigo-400 transition-all text-sm"
            >
              <Download size={16} /> Download Invoice
            </button>
            <Link href="/profile/orders" className="flex-1">
              <button className="w-full flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 font-bold py-3.5 rounded-xl hover:bg-slate-50 transition-all text-sm">
                <ShoppingBag size={16} /> My Orders
              </button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
