// import { useRoute, Link } from 'wouter';
// import { Package, MapPin, CreditCard, ChevronLeft, CheckCircle2, Truck, Clock, RefreshCw, Download } from 'lucide-react';
// import ProfileLayout from '@/components/ProfileLayout';

// const MOCK_ORDERS: Record<string, object> = {
//   'SZ-78234': {
//     id: 'SZ-78234', date: 'Jul 20, 2025', placedAt: 'Jul 15, 2025 – 10:34 AM', status: 'Delivered',
//     items: [
//       { name: 'Sony WH-1000XM5 Wireless Headphones', sku: 'SONY-WH1000', qty: 1, price: 279.99, img: 'https://picsum.photos/seed/od1a/80/80' },
//       { name: '6ft USB-C Cable Pack (3-Pack)', sku: 'CBL-USBC-3', qty: 1, price: 12.99, img: 'https://picsum.photos/seed/od1b/80/80' },
//     ],
//     shipping: { name: 'Alex Johnson', address: '123 Main Street, Apt 4B', city: 'New York', state: 'NY', zip: '10001', phone: '+1 (555) 234-5678', method: 'Standard Shipping (3-5 days)' },
//     payment: 'Credit Card ending in 4242',
//     subtotal: 292.98, shippingFee: 0, tax: 29.30, total: 322.28,
//     timeline: [
//       { status: 'Order Placed', date: 'Jul 15, 2025 – 10:34 AM', done: true },
//       { status: 'Order Confirmed', date: 'Jul 15, 2025 – 11:02 AM', done: true },
//       { status: 'Packed & Dispatched', date: 'Jul 16, 2025 – 2:15 PM', done: true },
//       { status: 'Out for Delivery', date: 'Jul 20, 2025 – 9:00 AM', done: true },
//       { status: 'Delivered', date: 'Jul 20, 2025 – 2:45 PM', done: true },
//     ],
//   },
//   'SZ-78105': {
//     id: 'SZ-78105', date: 'Jul 12, 2025', placedAt: 'Jul 10, 2025 – 3:22 PM', status: 'In Transit',
//     items: [{ name: 'Nike Air Max 270 Running Shoes', sku: 'NIKE-AM270-10', qty: 1, price: 89.99, img: 'https://picsum.photos/seed/od2a/80/80' }],
//     shipping: { name: 'Alex Johnson', address: '123 Main Street, Apt 4B', city: 'New York', state: 'NY', zip: '10001', phone: '+1 (555) 234-5678', method: 'Express Shipping (1-2 days)' },
//     payment: 'JazzCash',
//     subtotal: 89.99, shippingFee: 5.99, tax: 9.00, total: 104.98,
//     timeline: [
//       { status: 'Order Placed', date: 'Jul 10, 2025 – 3:22 PM', done: true },
//       { status: 'Order Confirmed', date: 'Jul 10, 2025 – 3:45 PM', done: true },
//       { status: 'Packed & Dispatched', date: 'Jul 11, 2025 – 10:30 AM', done: true },
//       { status: 'Out for Delivery', date: 'Expected Jul 12, 2025', done: false },
//       { status: 'Delivered', date: 'Pending', done: false },
//     ],
//   },
// };

// const STATUS_STYLES: Record<string, string> = {
//   'Delivered': 'bg-green-100 text-green-700',
//   'In Transit': 'bg-blue-100 text-blue-700',
//   'Processing': 'bg-amber-100 text-amber-700',
//   'Cancelled': 'bg-red-100 text-red-700',
// };

// const DEFAULT_ORDER = MOCK_ORDERS['SZ-78234'] as any;

// export default function OrderDetail() {
//   const [, params] = useRoute('/profile/orders/:id');
//   const orderId = params?.id ?? '';
//   const order: any = (MOCK_ORDERS[orderId] ?? { ...DEFAULT_ORDER, id: orderId || 'SZ-00000' });

//   return (
//     <ProfileLayout title={`Order ${order.id}`}>
//       {/* Back */}
//       <Link href="/profile/orders">
//         <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-5 transition-colors font-medium">
//           <ChevronLeft size={16} /> Back to Orders
//         </button>
//       </Link>

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
//         <div>
//           <h1 className="text-xl font-extrabold text-slate-900">Order {order.id}</h1>
//           <p className="text-sm text-slate-500">Placed on {order.placedAt}</p>
//         </div>
//         <div className="flex gap-2">
//           <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${STATUS_STYLES[order.status] ?? 'bg-slate-100 text-slate-600'}`}>{order.status}</span>
//           <button className="flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-3 py-1.5 rounded-lg text-xs transition-colors">
//             <Download size={13} /> Invoice
//           </button>
//         </div>
//       </div>

//       <div className="grid lg:grid-cols-3 gap-5">
//         <div className="lg:col-span-2 space-y-4">
//           {/* Order timeline */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><Truck size={15} className="text-indigo-500" /> Tracking</h2>
//             <div className="space-y-0">
//               {order.timeline.map((step: any, i: number) => (
//                 <div key={i} className="flex gap-3">
//                   <div className="flex flex-col items-center">
//                     <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-indigo-600' : 'bg-slate-100 border-2 border-slate-200'}`}>
//                       {step.done ? <CheckCircle2 size={14} className="text-white" /> : <Clock size={12} className="text-slate-400" />}
//                     </div>
//                     {i < order.timeline.length - 1 && <div className={`w-0.5 h-8 mt-0.5 ${step.done ? 'bg-indigo-200' : 'bg-slate-100'}`} />}
//                   </div>
//                   <div className="pb-6">
//                     <p className={`text-sm font-semibold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>{step.status}</p>
//                     <p className="text-xs text-slate-400">{step.date}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Items */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><Package size={15} className="text-indigo-500" /> Items Ordered ({order.items.length})</h2>
//             <div className="divide-y divide-slate-50">
//               {order.items.map((item: any, i: number) => (
//                 <div key={i} className="flex gap-3 py-3">
//                   <img src={item.img} alt="" className="w-16 h-16 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-semibold text-slate-900 leading-snug">{item.name}</p>
//                     <p className="text-xs text-slate-400 mt-0.5">SKU: {item.sku} · Qty: {item.qty}</p>
//                   </div>
//                   <p className="text-sm font-bold text-slate-900 flex-shrink-0">${(item.price * item.qty).toFixed(2)}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           {/* Order summary */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h2 className="text-sm font-bold text-slate-900 mb-4">Order Summary</h2>
//             <div className="space-y-2 text-sm">
//               <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-medium">${order.subtotal.toFixed(2)}</span></div>
//               <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span className={`font-medium ${order.shippingFee === 0 ? 'text-green-600' : ''}`}>{order.shippingFee === 0 ? 'FREE' : `$${order.shippingFee.toFixed(2)}`}</span></div>
//               <div className="flex justify-between"><span className="text-slate-500">Tax</span><span className="font-medium">${order.tax.toFixed(2)}</span></div>
//               <div className="border-t border-slate-100 pt-2 flex justify-between"><span className="font-bold text-slate-900">Total</span><span className="font-extrabold text-indigo-700">${order.total.toFixed(2)}</span></div>
//             </div>
//           </div>

//           {/* Shipping info */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2"><MapPin size={14} className="text-indigo-500" /> Shipping To</h2>
//             <p className="text-sm font-semibold text-slate-900">{order.shipping.name}</p>
//             <p className="text-xs text-slate-500 mt-0.5">{order.shipping.address}</p>
//             <p className="text-xs text-slate-500">{order.shipping.city}, {order.shipping.state} {order.shipping.zip}</p>
//             <p className="text-xs text-slate-500 mt-0.5">{order.shipping.phone}</p>
//             <div className="mt-3 pt-3 border-t border-slate-100">
//               <p className="text-xs text-slate-400">Method</p>
//               <p className="text-xs font-semibold text-slate-700">{order.shipping.method}</p>
//             </div>
//           </div>

//           {/* Payment */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h2 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2"><CreditCard size={14} className="text-indigo-500" /> Payment</h2>
//             <p className="text-sm text-slate-600">{order.payment}</p>
//           </div>

//           {/* Actions */}
//           {order.status === 'Delivered' && (
//             <button className="w-full flex items-center justify-center gap-2 border border-indigo-200 text-indigo-700 font-semibold py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm">
//               <RefreshCw size={14} /> Request Return
//             </button>
//           )}
//         </div>
//       </div>
//     </ProfileLayout>
//   );
// }



import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { Package, MapPin, CreditCard, ChevronLeft, CheckCircle2, Truck, Clock, RefreshCw, Download, Loader2, LogIn } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'https://localhost:7001/api/';

interface OrderItem {
  name: string;
  sku: string;
  qty: number;
  price: number;
  img: string;
}

interface OrderShipping {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  method: string;
}

interface OrderTimelineStep {
  status: string;
  date: string;
  done: boolean;
}

interface OrderDetail {
  id: string;
  date: string;
  placedAt: string;
  status: string;
  items: OrderItem[];
  shipping: OrderShipping;
  payment: string;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  timeline: OrderTimelineStep[];
}

// Same lightweight auth approach as Orders.tsx — cookie by default, Bearer
// token attached too if one was saved at login. No separate api file needed.
function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('shopzone_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchMyOrder(id: string): Promise<OrderDetail> {
  const res = await fetch(`${API_BASE_URL}/home/orders/${id}`, {
    credentials: 'include',
    headers: { ...authHeaders() },
  });
  if (!res.ok) {
    let message = res.status === 401
      ? 'Please log in to view this order.'
      : res.status === 404
      ? 'Order not found.'
      : `Request failed (${res.status})`;
    try { const body = await res.json(); message = body?.message || message; } catch { /* no body */ }
    throw new Error(message);
  }
  return res.json();
}

const STATUS_STYLES: Record<string, string> = {
  'Delivered': 'bg-green-100 text-green-700',
  'In Transit': 'bg-blue-100 text-blue-700',
  'Processing': 'bg-amber-100 text-amber-700',
  'Cancelled': 'bg-red-100 text-red-700',
};

export default function OrderDetailPage() {
  const [, params] = useRoute('/profile/orders/:id');
  const orderId = params?.id ?? '';

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setUnauthorized(false);

    fetchMyOrder(orderId)
      .then(data => { if (!cancelled) setOrder(data); })
      .catch(err => {
        if (cancelled) return;
        if (String(err.message).toLowerCase().includes('log in')) setUnauthorized(true);
        setError(err.message || 'Failed to load this order.');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [orderId]);

  if (loading) {
    return (
      <ProfileLayout title="Order">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Loader2 size={28} className="mx-auto text-indigo-400 animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading order...</p>
        </div>
      </ProfileLayout>
    );
  }

  if (unauthorized) {
    return (
      <ProfileLayout title="Order">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <LogIn size={36} className="mx-auto text-slate-200 mb-3" />
          <h3 className="font-bold text-slate-900 mb-1">Please log in</h3>
          <p className="text-sm text-slate-500 mb-4">Log in to view this order</p>
          <Link href="/login"><button className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Log In</button></Link>
        </div>
      </ProfileLayout>
    );
  }

  if (error || !order) {
    return (
      <ProfileLayout title="Order">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <p className="text-sm text-red-500 mb-4">{error || 'Order not found.'}</p>
          <Link href="/profile/orders">
            <button className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-4 py-2 rounded-xl text-sm transition-colors">
              Back to Orders
            </button>
          </Link>
        </div>
      </ProfileLayout>
    );
  }

  return (
    <ProfileLayout title={`Order ${order.id}`}>
      {/* Back */}
      <Link href="/profile/orders">
        <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-5 transition-colors font-medium">
          <ChevronLeft size={16} /> Back to Orders
        </button>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Order {order.id}</h1>
          <p className="text-sm text-slate-500">Placed on {order.placedAt}</p>
        </div>
        <div className="flex gap-2">
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${STATUS_STYLES[order.status] ?? 'bg-slate-100 text-slate-600'}`}>{order.status}</span>
          <button className="flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-3 py-1.5 rounded-lg text-xs transition-colors">
            <Download size={13} /> Invoice
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          {/* Order timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><Truck size={15} className="text-indigo-500" /> Tracking</h2>
            <div className="space-y-0">
              {order.timeline.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-indigo-600' : 'bg-slate-100 border-2 border-slate-200'}`}>
                      {step.done ? <CheckCircle2 size={14} className="text-white" /> : <Clock size={12} className="text-slate-400" />}
                    </div>
                    {i < order.timeline.length - 1 && <div className={`w-0.5 h-8 mt-0.5 ${step.done ? 'bg-indigo-200' : 'bg-slate-100'}`} />}
                  </div>
                  <div className="pb-6">
                    <p className={`text-sm font-semibold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>{step.status}</p>
                    <p className="text-xs text-slate-400">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><Package size={15} className="text-indigo-500" /> Items Ordered ({order.items.length})</h2>
            <div className="divide-y divide-slate-50">
              {order.items.map((item, i) => (
                <div key={i} className="flex gap-3 py-3">
                  <img src={item.img} alt="" className="w-16 h-16 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 leading-snug">{item.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">SKU: {item.sku} · Qty: {item.qty}</p>
                  </div>
                  <p className="text-sm font-bold text-slate-900 flex-shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Order summary */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-medium">${order.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span className={`font-medium ${order.shippingFee === 0 ? 'text-green-600' : ''}`}>{order.shippingFee === 0 ? 'FREE' : `$${order.shippingFee.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Tax</span><span className="font-medium">${order.tax.toFixed(2)}</span></div>
              <div className="border-t border-slate-100 pt-2 flex justify-between"><span className="font-bold text-slate-900">Total</span><span className="font-extrabold text-indigo-700">${order.total.toFixed(2)}</span></div>
            </div>
          </div>

          {/* Shipping info */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2"><MapPin size={14} className="text-indigo-500" /> Shipping To</h2>
            <p className="text-sm font-semibold text-slate-900">{order.shipping.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">{order.shipping.address}</p>
            <p className="text-xs text-slate-500">{order.shipping.city}, {order.shipping.state} {order.shipping.zip}</p>
            <p className="text-xs text-slate-500 mt-0.5">{order.shipping.phone}</p>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-400">Method</p>
              <p className="text-xs font-semibold text-slate-700">{order.shipping.method}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2"><CreditCard size={14} className="text-indigo-500" /> Payment</h2>
            <p className="text-sm text-slate-600">{order.payment}</p>
          </div>

          {/* Actions */}
          {order.status === 'Delivered' && (
            <button className="w-full flex items-center justify-center gap-2 border border-indigo-200 text-indigo-700 font-semibold py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm">
              <RefreshCw size={14} /> Request Return
            </button>
          )}
        </div>
      </div>
    </ProfileLayout>
  );
}