// import { useState } from 'react';
// import { Link, useParams } from 'wouter';
// import { ArrowLeft, MapPin, CreditCard, Package, Truck, CheckCircle2, Clock, User } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';
// import { toast } from 'sonner';

// // ─── Mock Data ───────────────────────────────────────────────────────────────
// const MOCK_ORDERS: Record<string, any> = {
//   'SZ-80312': {
//     id: 'SZ-80312', customer: 'Zara Ahmed', email: 'zara@example.com', phone: '+1 (555) 012-3456',
//     total: 349.99, subtotal: 299.99, shipping: 0, tax: 26.00, discount: 0,
//     status: 'Pending', payment: 'Credit Card', date: 'Jul 27, 2026 10:32 AM',
//     address: { line1: '123 Elm Street', city: 'New York', state: 'NY', zip: '10001', country: 'USA' },
//     items: [
//       { id: 1, name: 'Sony WH-1000XM5 Wireless Headphones', brand: 'Sony', price: 279.99, qty: 1, image: 'https://picsum.photos/seed/adm1/64/64', sku: 'SKU-0001' },
//       { id: 2, name: 'USB-C Cable 3-Pack', brand: 'Anker', price: 19.99, qty: 1, image: 'https://picsum.photos/seed/cable1/64/64', sku: 'SKU-1122' },
//     ],
//     timeline: [
//       { status: 'Order Placed', time: 'Jul 27, 2026 10:32 AM', done: true },
//       { status: 'Payment Confirmed', time: 'Jul 27, 2026 10:33 AM', done: true },
//       { status: 'Confirmed by Admin', time: 'Pending', done: false },
//       { status: 'Processing', time: 'Pending', done: false },
//       { status: 'Shipped', time: 'Pending', done: false },
//       { status: 'Delivered', time: 'Pending', done: false },
//     ],
//   },
//   'SZ-80241': {
//     id: 'SZ-80241', customer: 'Priya Sharma', email: 'priya@example.com', phone: '+1 (555) 234-5678',
//     total: 599.97, subtotal: 549.97, shipping: 0, tax: 50.00, discount: 0,
//     status: 'Confirmed', payment: 'COD', date: 'Jul 26, 2026 3:14 PM',
//     address: { line1: '789 Pine Road', city: 'Chicago', state: 'IL', zip: '60601', country: 'USA' },
//     items: [
//       { id: 1, name: 'KitchenAid Artisan Stand Mixer', brand: 'KitchenAid', price: 299.99, qty: 1, image: 'https://picsum.photos/seed/adm7/64/64', sku: 'SKU-0007' },
//       { id: 2, name: 'Manduka PRO Yoga Mat', brand: 'Manduka', price: 79.99, qty: 1, image: 'https://picsum.photos/seed/adm12/64/64', sku: 'SKU-0012' },
//       { id: 3, name: 'CeraVe Hydrating Cleanser', brand: 'CeraVe', price: 14.99, qty: 1, image: 'https://picsum.photos/seed/adm14/64/64', sku: 'SKU-0014' },
//     ],
//     timeline: [
//       { status: 'Order Placed', time: 'Jul 26, 2026 3:14 PM', done: true },
//       { status: 'Payment Confirmed', time: 'Jul 26, 2026 3:15 PM', done: true },
//       { status: 'Confirmed by Admin', time: 'Jul 26, 2026 4:00 PM', done: true },
//       { status: 'Processing', time: 'Pending', done: false },
//       { status: 'Shipped', time: 'Pending', done: false },
//       { status: 'Delivered', time: 'Pending', done: false },
//     ],
//   },
// };

// const STATUS_FLOW: Record<string, string> = {
//   Pending: 'Confirmed',
//   Confirmed: 'Processing',
//   Processing: 'Shipped',
//   Shipped: 'Delivered',
// };

// const STATUS_STYLES: Record<string, string> = {
//   Pending: 'bg-amber-100 text-amber-700 border-amber-200',
//   Confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
//   Processing: 'bg-violet-100 text-violet-700 border-violet-200',
//   Shipped: 'bg-cyan-100 text-cyan-700 border-cyan-200',
//   Delivered: 'bg-green-100 text-green-700 border-green-200',
//   Cancelled: 'bg-red-100 text-red-700 border-red-200',
// };
// // ─────────────────────────────────────────────────────────────────────────────

// export default function AdminOrderDetail() {
//   const { id } = useParams<{ id: string }>();
//   const fallback = MOCK_ORDERS['SZ-80312'];
//   const [order, setOrder] = useState(MOCK_ORDERS[id || ''] || { ...fallback, id: id || 'SZ-80312' });

//   const updateStatus = (newStatus: string) => {
//     setOrder((prev: any) => ({
//       ...prev,
//       status: newStatus,
//       timeline: prev.timeline.map((t: any) => {
//         const now = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
//         if (!t.done && t.status.toLowerCase().includes(newStatus.toLowerCase())) return { ...t, done: true, time: now };
//         return t;
//       }),
//     }));
//     toast.success(`Order status updated to ${newStatus}`);
//   };

//   const nextStatus = STATUS_FLOW[order.status];

//   return (
//     <AdminLayout title={`Order ${order.id}`}>
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
//         <Link href="/admin/orders">
//           <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 flex-shrink-0">
//             <ArrowLeft size={16} />
//           </button>
//         </Link>
//         <div className="flex-1">
//           <div className="flex items-center gap-3 flex-wrap">
//             <h2 className="text-xl font-extrabold text-slate-900">{order.id}</h2>
//             <span className={`text-xs font-bold px-3 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}>{order.status}</span>
//           </div>
//           <p className="text-sm text-slate-500 mt-0.5">Placed on {order.date}</p>
//         </div>
//         {nextStatus && (
//           <div className="flex gap-2">
//             <button
//               onClick={() => updateStatus(nextStatus)}
//               className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
//             >
//               <Truck size={15} />
//               Mark as {nextStatus}
//             </button>
//           </div>
//         )}
//         {order.status === 'Delivered' && (
//           <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2.5 rounded-xl text-sm font-semibold">
//             <CheckCircle2 size={15} /> Order Complete
//           </div>
//         )}
//       </div>

//       <div className="grid lg:grid-cols-3 gap-5">
//         {/* Left: Order Items + Timeline */}
//         <div className="lg:col-span-2 space-y-5">
//           {/* Items */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//             <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
//               <Package size={15} className="text-blue-500" />
//               <h3 className="text-sm font-bold text-slate-900">Order Items</h3>
//               <span className="text-xs text-slate-400 ml-1">({order.items.length} item{order.items.length > 1 ? 's' : ''})</span>
//             </div>
//             <div className="divide-y divide-slate-50">
//               {order.items.map((item: any) => (
//                 <div key={item.id} className="flex items-center gap-4 px-5 py-4">
//                   <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-semibold text-slate-900 line-clamp-1">{item.name}</p>
//                     <p className="text-xs text-slate-400 mt-0.5">{item.brand} · {item.sku}</p>
//                     <p className="text-xs text-slate-500 mt-0.5">Qty: {item.qty}</p>
//                   </div>
//                   <p className="font-bold text-slate-900 flex-shrink-0">${(item.price * item.qty).toFixed(2)}</p>
//                 </div>
//               ))}
//             </div>
//             {/* Totals */}
//             <div className="px-5 py-4 bg-slate-50/60 border-t border-slate-100 space-y-2">
//               <div className="flex justify-between text-sm text-slate-600">
//                 <span>Subtotal</span>
//                 <span className="font-medium">${order.subtotal.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between text-sm text-slate-600">
//                 <span>Shipping</span>
//                 <span className={`font-medium ${order.shipping === 0 ? 'text-emerald-600' : ''}`}>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
//               </div>
//               <div className="flex justify-between text-sm text-slate-600">
//                 <span>Tax</span>
//                 <span className="font-medium">${order.tax.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
//                 <span>Total</span>
//                 <span className="text-blue-700">${order.total.toFixed(2)}</span>
//               </div>
//             </div>
//           </div>

//           {/* Order Timeline */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <Clock size={15} className="text-blue-500" /> Order Timeline
//             </h3>
//             <div className="space-y-4">
//               {order.timeline.map((step: any, i: number) => (
//                 <div key={i} className="flex items-start gap-3">
//                   <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${step.done ? 'bg-blue-600' : 'bg-slate-100'}`}>
//                     {step.done
//                       ? <CheckCircle2 size={14} className="text-white" />
//                       : <div className="w-2 h-2 rounded-full bg-slate-300" />
//                     }
//                   </div>
//                   {i < order.timeline.length - 1 && (
//                     <div className="absolute ml-2.5 mt-7 w-0.5 h-6 bg-slate-100" style={{ position: 'absolute' }} />
//                   )}
//                   <div>
//                     <p className={`text-sm font-semibold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>{step.status}</p>
//                     <p className={`text-xs mt-0.5 ${step.done ? 'text-slate-500' : 'text-slate-300'}`}>{step.time}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Right: Customer + Address + Payment */}
//         <div className="space-y-5">
//           {/* Customer */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <User size={15} className="text-blue-500" /> Customer
//             </h3>
//             <div className="flex items-center gap-3 mb-3">
//               <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
//                 {order.customer.charAt(0)}
//               </div>
//               <div className="min-w-0">
//                 <p className="text-sm font-bold text-slate-900">{order.customer}</p>
//                 <p className="text-xs text-slate-500">{order.email}</p>
//               </div>
//             </div>
//             <p className="text-xs text-slate-500">{order.phone}</p>
//             <Link href={`/admin/customers`}>
//               <button className="mt-3 w-full text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 py-2 rounded-xl transition-colors">
//                 View Customer Profile
//               </button>
//             </Link>
//           </div>

//           {/* Shipping Address */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <MapPin size={15} className="text-blue-500" /> Shipping Address
//             </h3>
//             <div className="text-sm text-slate-600 space-y-0.5">
//               <p className="font-semibold text-slate-800">{order.customer}</p>
//               <p>{order.address.line1}</p>
//               <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
//               <p>{order.address.country}</p>
//             </div>
//           </div>

//           {/* Payment */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <CreditCard size={15} className="text-blue-500" /> Payment
//             </h3>
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-slate-800">{order.payment}</p>
//                 <p className="text-xs text-slate-400 mt-0.5">Payment received</p>
//               </div>
//               <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-100">Paid</span>
//             </div>
//             <p className="text-xs text-slate-400 mt-3 bg-slate-50 rounded-lg px-3 py-2">
//               ℹ️ Refunds are handled by the admin team. Contact support to process a refund.
//             </p>
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }


import { useState, useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { ArrowLeft, MapPin, CreditCard, Package, Truck, CheckCircle2, Clock, User, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { orderApi, OrderDetail } from '../../lib/adminapi';

const STATUS_FLOW: Record<string, string> = {
  Pending: 'Confirmed',
  Confirmed: 'Processing',
  Processing: 'Shipped',
  Shipped: 'Delivered',
};

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700 border-amber-200',
  Confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  Processing: 'bg-violet-100 text-violet-700 border-violet-200',
  Shipped: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  Delivered: 'bg-green-100 text-green-700 border-green-200',
  Cancelled: 'bg-red-100 text-red-700 border-red-200',
};
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    orderApi
      .getById(id)
      .then(data => { if (!cancelled) setOrder(data); })
      .catch(err => {
        if (cancelled) return;
        setError(err.message || 'Failed to load order.');
        toast.error(err.message || 'Failed to load order.');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    if (!order) return;
    setUpdating(true);
    try {
      const updated = await orderApi.updateStatus(order.id, newStatus);
      setOrder(updated);
      toast.success(`Order status updated to ${newStatus}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update order status.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Order">
        <div className="flex items-center justify-center py-24 text-slate-400 text-sm">
          <Loader2 size={18} className="animate-spin mr-2" /> Loading order...
        </div>
      </AdminLayout>
    );
  }

  if (error || !order) {
    return (
      <AdminLayout title="Order">
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <p className="text-sm text-red-500">{error || 'Order not found.'}</p>
          <Link href="/admin/orders">
            <button className="text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors">
              Back to Orders
            </button>
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const nextStatus = STATUS_FLOW[order.status];

  return (
    <AdminLayout title={`Order ${order.id}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
        <Link href="/admin/orders">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 flex-shrink-0">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl font-extrabold text-slate-900">{order.id}</h2>
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}>{order.status}</span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">Placed on {order.date}</p>
        </div>
        {nextStatus && (
          <div className="flex gap-2">
            <button
              onClick={() => updateStatus(nextStatus)}
              disabled={updating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
            >
              {updating ? <Loader2 size={15} className="animate-spin" /> : <Truck size={15} />}
              Mark as {nextStatus}
            </button>
          </div>
        )}
        {order.status === 'Delivered' && (
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2.5 rounded-xl text-sm font-semibold">
            <CheckCircle2 size={15} /> Order Complete
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Order Items + Timeline */}
        <div className="lg:col-span-2 space-y-5">
          {/* Items */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
              <Package size={15} className="text-blue-500" />
              <h3 className="text-sm font-bold text-slate-900">Order Items</h3>
              <span className="text-xs text-slate-400 ml-1">({order.items.length} item{order.items.length > 1 ? 's' : ''})</span>
            </div>
            <div className="divide-y divide-slate-50">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 px-5 py-4">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.brand ?? 'Unbranded'} · {item.sku}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Qty: {item.qty}</p>
                  </div>
                  <p className="font-bold text-slate-900 flex-shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                </div>
              ))}
            </div>
            {/* Totals */}
            <div className="px-5 py-4 bg-slate-50/60 border-t border-slate-100 space-y-2">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium">${order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Discount</span>
                  <span className="font-medium text-emerald-600">-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span className={`font-medium ${order.shipping === 0 ? 'text-emerald-600' : ''}`}>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Tax</span>
                <span className="font-medium">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="text-blue-700">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={15} className="text-blue-500" /> Order Timeline
            </h3>
            <div className="space-y-4">
              {order.timeline.map((step, i) => (
                <div key={i} className="flex items-start gap-3 relative">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${step.done ? 'bg-blue-600' : 'bg-slate-100'}`}>
                    {step.done
                      ? <CheckCircle2 size={14} className="text-white" />
                      : <div className="w-2 h-2 rounded-full bg-slate-300" />
                    }
                  </div>
                  {i < order.timeline.length - 1 && (
                    <div className="absolute ml-2.5 mt-7 w-0.5 h-6 bg-slate-100" style={{ position: 'absolute' }} />
                  )}
                  <div>
                    <p className={`text-sm font-semibold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>{step.status}</p>
                    <p className={`text-xs mt-0.5 ${step.done ? 'text-slate-500' : 'text-slate-300'}`}>{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Customer + Address + Payment */}
        <div className="space-y-5">
          {/* Customer */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <User size={15} className="text-blue-500" /> Customer
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                {order.customer.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">{order.customer}</p>
                <p className="text-xs text-slate-500">{order.email}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">{order.phone}</p>
            <Link href={`/admin/customers`}>
              <button className="mt-3 w-full text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 py-2 rounded-xl transition-colors">
                View Customer Profile
              </button>
            </Link>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin size={15} className="text-blue-500" /> Shipping Address
            </h3>
            <div className="text-sm text-slate-600 space-y-0.5">
              <p className="font-semibold text-slate-800">{order.customer}</p>
              <p>{order.address.line1}</p>
              {order.address.line2 && <p>{order.address.line2}</p>}
              <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
              <p>{order.address.country}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CreditCard size={15} className="text-blue-500" /> Payment
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">{order.payment}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {order.paymentStatus === 'Paid' ? 'Payment received' : `Payment ${order.paymentStatus.toLowerCase()}`}
                </p>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                order.paymentStatus === 'Paid'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  : order.paymentStatus === 'Failed'
                  ? 'bg-red-50 text-red-700 border-red-100'
                  : 'bg-amber-50 text-amber-700 border-amber-100'
              }`}>{order.paymentStatus}</span>
            </div>
            <p className="text-xs text-slate-400 mt-3 bg-slate-50 rounded-lg px-3 py-2">
              ℹ️ Refunds are handled by the admin team. Contact support to process a refund.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}