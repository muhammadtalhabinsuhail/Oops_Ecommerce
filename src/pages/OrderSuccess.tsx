// import { useEffect, useState } from 'react';
// import { Link } from 'wouter';
// import { Check, Download, ShoppingBag, Home } from 'lucide-react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import { toast } from 'sonner';

// export default function OrderSuccess() {
//   const [visible, setVisible] = useState(false);
//   useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

//   const orderNumber = '#ORD-2024-89342';
//   const deliveryDate = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />
//       <div className="max-w-2xl mx-auto px-4 py-16 text-center">
//         {/* Animated checkmark */}
//         <div
//           className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 transition-all duration-700"
//           style={{ transform: visible ? 'scale(1)' : 'scale(0)', opacity: visible ? 1 : 0 }}
//         >
//           <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
//             <Check size={32} strokeWidth={3} className="text-white" />
//           </div>
//         </div>

//         <div
//           className="transition-all duration-700 delay-300"
//           style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
//         >
//           <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border border-green-100">
//             Order Confirmed
//           </div>
//           <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Order Placed Successfully!</h1>
//           <p className="text-slate-600 text-base mb-6">
//             Thank you for your purchase. Your order has been received and is being processed.
//           </p>

//           {/* Order info card */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6 text-left">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="bg-slate-50 rounded-xl p-4 text-center">
//                 <p className="text-xs text-slate-500 font-medium mb-1">Order Number</p>
//                 <p className="text-lg font-extrabold text-indigo-700">{orderNumber}</p>
//               </div>
//               <div className="bg-slate-50 rounded-xl p-4 text-center">
//                 <p className="text-xs text-slate-500 font-medium mb-1">Estimated Delivery</p>
//                 <p className="text-sm font-bold text-slate-800">{deliveryDate}</p>
//               </div>
//             </div>
//             <div className="mt-4 bg-indigo-50 rounded-xl px-4 py-3 border border-indigo-100">
//               <p className="text-xs text-indigo-700 font-medium text-center">
//                 A confirmation email has been sent to your registered email address.
//               </p>
//             </div>
//           </div>

//           {/* Order timeline */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
//             <h3 className="text-sm font-bold text-slate-800 mb-4 text-left">Order Status</h3>
//             <div className="flex items-center justify-between">
//               {[
//                 { label: 'Ordered', active: true },
//                 { label: 'Confirmed', active: true },
//                 { label: 'Packed', active: false },
//                 { label: 'Shipped', active: false },
//                 { label: 'Delivered', active: false },
//               ].map((s, i, arr) => (
//                 <div key={s.label} className="flex items-center gap-0">
//                   <div className="flex flex-col items-center gap-1.5">
//                     <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s.active ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
//                       {s.active ? <Check size={14} strokeWidth={3} /> : i + 1}
//                     </div>
//                     <span className="text-[10px] font-medium text-slate-600 text-center whitespace-nowrap">{s.label}</span>
//                   </div>
//                   {i < arr.length - 1 && (
//                     <div className={`h-0.5 w-10 sm:w-14 mx-1 mb-4 ${s.active && arr[i + 1].active ? 'bg-green-500' : 'bg-slate-200'}`} />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="flex flex-col sm:flex-row gap-3">
//             <Link href="/" className="flex-1">
//               <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm">
//                 <Home size={16} /> Continue Shopping
//               </button>
//             </Link>
//             <button
//               onClick={() => toast.info('Invoice download will be available soon!')}
//               className="flex-1 flex items-center justify-center gap-2 border-2 border-indigo-200 text-indigo-700 font-bold py-3.5 rounded-xl hover:bg-indigo-50 hover:border-indigo-400 transition-all text-sm"
//             >
//               <Download size={16} /> Download Invoice
//             </button>
//             <Link href="/profile/orders" className="flex-1">
//               <button className="w-full flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 font-bold py-3.5 rounded-xl hover:bg-slate-50 transition-all text-sm">
//                 <ShoppingBag size={16} /> My Orders
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }
import { useEffect, useState, useCallback } from 'react';
import { Link, useRoute } from 'wouter';
import { Check, Download, ShoppingBag, Home, AlertTriangle, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { authedRequest } from '../lib/auth-api'; // adjust path to wherever auth-api.ts actually lives

interface OrderItem {
  productId: number;
  productName: string;
  productImageSnapshot: string | null;
  price: number;
  quantity: number;
}

interface OrderStatus {
  id: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: string;
  createdAt: string;
  totalAmount: number;
  items: OrderItem[];
}

// The backend wraps every CustomerController response in this envelope
// (see CustomerResultDto: Success / Message / Data) — always unwrap `.data`.
interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

// Matches orders.status CHECK constraint (minus 'cancelled', handled separately below).
const STATUS_STEPS: Array<{ key: OrderStatus['status']; label: string }> = [
  { key: 'pending', label: 'Ordered' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'processing', label: 'Packed' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'delivered', label: 'Delivered' },
];

const POLL_MS = 15000;

export default function OrderSuccess() {
  const [, params] = useRoute('/order-success/:id');
  const orderId = params?.id;

  const [visible, setVisible] = useState(false);
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  const loadOrder = useCallback(async () => {
    if (!orderId) return;
    try {
      const res = await authedRequest<ApiEnvelope<OrderStatus>>(`/customer/orders/${orderId}`, 'GET');

      if (!res.success || !res.data) {
        throw new Error(res.message || 'Could not load your order.');
      }

      setOrder(res.data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load your order.');
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  // Initial load + poll so admin-side status changes (Orders.tsx → status update) show up here live.
  useEffect(() => {
    loadOrder();
    const interval = setInterval(loadOrder, POLL_MS);
    return () => clearInterval(interval);
  }, [loadOrder]);

  const deliveryDate = order
    ? new Date(new Date(order.createdAt).getTime() + 5 * 86400000).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    : '';

  const currentStepIndex = order && order.status !== 'cancelled'
    ? STATUS_STEPS.findIndex(s => s.key === order.status)
    : -1;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <Loader2 size={28} className="mx-auto text-slate-300 mb-3 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading your order…</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <AlertTriangle size={32} className="mx-auto text-rose-300 mb-3" />
          <p className="text-sm font-semibold text-rose-500 mb-4">{error ?? 'Order not found.'}</p>
          <Link href="/"><button className="text-sm font-semibold px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50">Back to Home</button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        {/* Animated checkmark */}
        <div
          className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-700 ${order.status === 'cancelled' ? 'bg-rose-100' : 'bg-green-100'}`}
          style={{ transform: visible ? 'scale(1)' : 'scale(0)', opacity: visible ? 1 : 0 }}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${order.status === 'cancelled' ? 'bg-rose-500' : 'bg-green-500'}`}>
            {order.status === 'cancelled'
              ? <AlertTriangle size={28} strokeWidth={2.5} className="text-white" />
              : <Check size={32} strokeWidth={3} className="text-white" />}
          </div>
        </div>

        <div
          className="transition-all duration-700 delay-300"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <div className={`inline-block text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border ${
            order.status === 'cancelled'
              ? 'bg-rose-50 text-rose-700 border-rose-100'
              : 'bg-green-50 text-green-700 border-green-100'
          }`}>
            {order.status === 'cancelled' ? 'Order Cancelled' : 'Order Confirmed'}
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
            {order.status === 'cancelled' ? 'This order was cancelled' : 'Order Placed Successfully!'}
          </h1>
          <p className="text-slate-600 text-base mb-6">
            {order.status === 'cancelled'
              ? 'If you believe this was a mistake, please contact support.'
              : 'Thank you for your purchase. Your order has been received and is being processed.'}
          </p>

          {/* Order info card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-500 font-medium mb-1">Order Number</p>
                <p className="text-lg font-extrabold text-indigo-700">#{order.id}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-500 font-medium mb-1">
                  {order.status === 'cancelled' ? 'Total' : 'Estimated Delivery'}
                </p>
                <p className="text-sm font-bold text-slate-800">
                  {order.status === 'cancelled' ? `$${order.totalAmount.toFixed(2)}` : deliveryDate}
                </p>
              </div>
            </div>
            <div className="mt-4 bg-indigo-50 rounded-xl px-4 py-3 border border-indigo-100">
              <p className="text-xs text-indigo-700 font-medium text-center">
                A confirmation email has been sent to your registered email address.
              </p>
            </div>
          </div>

          {/* Product details for this order */}
          {order.items && order.items.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6 text-left">
              <h3 className="text-sm font-bold text-slate-800 mb-4">Items in this Order</h3>
              <div className="divide-y divide-slate-50">
                {order.items.map(item => (
                  <div key={item.productId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <img
                      src={item.productImageSnapshot || 'https://via.placeholder.com/48'}
                      alt={item.productName}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{item.productName}</p>
                      <p className="text-xs text-slate-400">Qty {item.quantity} · ${item.price.toFixed(2)} each</p>
                    </div>
                    <p className="text-sm font-bold text-slate-900 flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Order timeline — reflects the real status, updates automatically if the admin changes it */}
          {order.status !== 'cancelled' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
              <h3 className="text-sm font-bold text-slate-800 mb-4 text-left">Order Status</h3>
              <div className="flex items-center justify-between">
                {STATUS_STEPS.map((s, i, arr) => {
                  const active = i <= currentStepIndex;
                  return (
                    <div key={s.key} className="flex items-center gap-0">
                      <div className="flex flex-col items-center gap-1.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${active ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                          {active ? <Check size={14} strokeWidth={3} /> : i + 1}
                        </div>
                        <span className="text-[10px] font-medium text-slate-600 text-center whitespace-nowrap">{s.label}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <div className={`h-0.5 w-10 sm:w-14 mx-1 mb-4 ${i < currentStepIndex ? 'bg-green-500' : 'bg-slate-200'}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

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