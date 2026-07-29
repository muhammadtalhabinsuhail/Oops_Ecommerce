// import { useState } from 'react';
// import { Link, useLocation } from 'wouter';
// import { ChevronRight, CreditCard, Truck, Package, Check } from 'lucide-react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import { toast } from 'sonner';

// const ORDER_ITEMS = [
//   { id: 1, name: 'Sony WH-1000XM5 Headphones', price: 279.99, qty: 1, image: 'https://picsum.photos/seed/co1/60/60' },
//   { id: 2, name: 'Manduka PRO Yoga Mat', price: 79.99, qty: 2, image: 'https://picsum.photos/seed/co2/60/60' },
//   { id: 3, name: 'Apple AirPods Pro', price: 199.99, qty: 1, image: 'https://picsum.photos/seed/co3/60/60' },
// ];

// const PAYMENT_METHODS = [
//   { id: 'cod', label: 'Cash on Delivery', icon: '&#128181;', desc: 'Pay when your order arrives' },
// ];

// const STEPS = [
//   { id: 1, label: 'Shipping', icon: Truck },
//   { id: 2, label: 'Payment', icon: CreditCard },
//   { id: 3, label: 'Review', icon: Package },
// ];

// const inputCls = 'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 transition-all';

// export default function Checkout() {
//   const [step, setStep] = useState(1);
//   const [payMethod, setPayMethod] = useState('cod');
//   const [, navigate] = useLocation();

//   const [shipping, setShipping] = useState({
//     firstName: '', lastName: '', email: '', phone: '',
//     address: '', city: '', state: '', zip: '', country: 'United States',
//   });
//   const [card, setCard] = useState({ number: '', expiry: '', cvv: '' });
//   const [shipErrors, setShipErrors] = useState<Record<string, string>>({});

//   const subtotal = ORDER_ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
//   const shipping_fee = subtotal >= 50 ? 0 : 5.99;
//   const tax = subtotal * 0.08;
//   const total = subtotal + shipping_fee + tax;

//   const validateShipping = () => {
//     const e: Record<string, string> = {};
//     if (!shipping.firstName.trim()) e.firstName = 'Required';
//     if (!shipping.lastName.trim()) e.lastName = 'Required';
//     if (!shipping.email.trim()) e.email = 'Required';
//     if (!shipping.phone.trim()) e.phone = 'Required';
//     if (!shipping.address.trim()) e.address = 'Required';
//     if (!shipping.city.trim()) e.city = 'Required';
//     if (!shipping.zip.trim()) e.zip = 'Required';
//     setShipErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const setS = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setShipping(s => ({ ...s, [k]: e.target.value }));
//     setShipErrors(er => ({ ...er, [k]: '' }));
//   };

//   const inpCls = (err?: string) => `${inputCls} ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : ''}`;

//   const placeOrder = () => {
//     toast.success('Order placed successfully!');
//     navigate('/order-success');
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
//         {/* Stepper */}
//         <div className="flex items-center justify-center gap-2 mb-8">
//           {STEPS.map((s, i) => (
//             <div key={s.id} className="flex items-center gap-2">
//               <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${step === s.id ? 'bg-indigo-600 text-white shadow-md' : step > s.id ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>
//                 {step > s.id ? <Check size={14} /> : <s.icon size={14} />}
//                 <span className="hidden sm:block">{s.label}</span>
//               </div>
//               {i < STEPS.length - 1 && <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />}
//             </div>
//           ))}
//         </div>

//         <div className="flex flex-col lg:flex-row gap-6">
//           {/* Left panel */}
//           <div className="flex-1">
//             {/* Step 1: Shipping */}
//             {step === 1 && (
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
//                 <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><Truck size={18} className="text-indigo-600" /> Shipping Address</h2>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {[
//                     { k: 'firstName', label: 'First Name', placeholder: 'John' },
//                     { k: 'lastName', label: 'Last Name', placeholder: 'Doe' },
//                     { k: 'email', label: 'Email', placeholder: 'john@example.com' },
//                     { k: 'phone', label: 'Phone', placeholder: '+1 (800) 000-0000' },
//                   ].map(({ k, label, placeholder }) => (
//                     <div key={k}>
//                       <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
//                       <input value={(shipping as any)[k]} onChange={setS(k)} placeholder={placeholder} className={inpCls(shipErrors[k])} />
//                       {shipErrors[k] && <p className="text-xs text-red-500 mt-1">{shipErrors[k]}</p>}
//                     </div>
//                   ))}
//                   <div className="sm:col-span-2">
//                     <label className="block text-xs font-semibold text-slate-600 mb-1.5">Street Address</label>
//                     <input value={shipping.address} onChange={setS('address')} placeholder="123 Main Street, Apt 4B" className={inpCls(shipErrors.address)} />
//                     {shipErrors.address && <p className="text-xs text-red-500 mt-1">{shipErrors.address}</p>}
//                   </div>
//                   {[
//                     { k: 'city', label: 'City', placeholder: 'New York' },
//                     { k: 'state', label: 'State / Province', placeholder: 'NY' },
//                     { k: 'zip', label: 'ZIP / Postal Code', placeholder: '10001' },
//                   ].map(({ k, label, placeholder }) => (
//                     <div key={k}>
//                       <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
//                       <input value={(shipping as any)[k]} onChange={setS(k)} placeholder={placeholder} className={inpCls(shipErrors[k])} />
//                       {shipErrors[k] && <p className="text-xs text-red-500 mt-1">{shipErrors[k]}</p>}
//                     </div>
//                   ))}
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-600 mb-1.5">Country</label>
//                     <select value={shipping.country} onChange={setS('country')} className={inputCls}>
//                       <option>United States</option><option>United Kingdom</option><option>Canada</option>
//                       <option>Pakistan</option><option>Australia</option><option>Germany</option>
//                     </select>
//                   </div>
//                 </div>
//                 <button onClick={() => { if (validateShipping()) setStep(2); }} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm mt-6 text-sm">Continue to Payment</button>
//               </div>
//             )}

//             {/* Step 2: Payment */}
//             {step === 2 && (
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
//                 <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><CreditCard size={18} className="text-indigo-600" /> Payment Method</h2>
//                 <div className="space-y-3 mb-5">
//                   {PAYMENT_METHODS.map(m => (
//                     <label key={m.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${payMethod === m.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-200 bg-white'}`}>
//                       <input type="radio" name="payment" value={m.id} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="accent-indigo-600" />
//                       <span className="text-xl" dangerouslySetInnerHTML={{ __html: m.icon }} />
//                       <div>
//                         <p className="text-sm font-semibold text-slate-800">{m.label}</p>
//                         <p className="text-xs text-slate-500">{m.desc}</p>
//                       </div>
//                     </label>
//                   ))}
//                 </div>

//                 {payMethod === 'card' && (
//                   <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-200 mb-5">
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-600 mb-1.5">Card Number</label>
//                       <input value={card.number} onChange={e => setCard(c => ({ ...c, number: e.target.value }))} placeholder="1234 5678 9012 3456" maxLength={19} className={inputCls} />
//                     </div>
//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <label className="block text-xs font-semibold text-slate-600 mb-1.5">Expiry Date</label>
//                         <input value={card.expiry} onChange={e => setCard(c => ({ ...c, expiry: e.target.value }))} placeholder="MM/YY" maxLength={5} className={inputCls} />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-slate-600 mb-1.5">CVV</label>
//                         <input value={card.cvv} onChange={e => setCard(c => ({ ...c, cvv: e.target.value }))} placeholder="123" maxLength={3} type="password" className={inputCls} />
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex gap-3">
//                   <button onClick={() => setStep(1)} className="flex-1 border-2 border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-all text-sm">Back</button>
//                   <button onClick={() => setStep(3)} className="flex-2 flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm">Review Order</button>
//                 </div>
//               </div>
//             )}

//             {/* Step 3: Review */}
//             {step === 3 && (
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
//                 <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><Package size={18} className="text-indigo-600" /> Review Your Order</h2>

//                 {/* Items */}
//                 <div className="space-y-3 mb-5">
//                   {ORDER_ITEMS.map(item => (
//                     <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
//                       <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
//                       <div className="flex-1 min-w-0">
//                         <p className="text-sm font-medium text-slate-800 line-clamp-1">{item.name}</p>
//                         <p className="text-xs text-slate-500">Qty: {item.qty}</p>
//                       </div>
//                       <span className="text-sm font-bold text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Shipping info */}
//                 <div className="grid sm:grid-cols-2 gap-4 mb-5">
//                   <div className="bg-slate-50 rounded-xl p-4">
//                     <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Shipping To</p>
//                     <p className="text-sm text-slate-800 font-medium">{shipping.firstName || 'John'} {shipping.lastName || 'Doe'}</p>
//                     <p className="text-xs text-slate-500">{shipping.address || '123 Main St'}, {shipping.city || 'New York'}</p>
//                     <p className="text-xs text-slate-500">{shipping.state || 'NY'} {shipping.zip || '10001'}, {shipping.country}</p>
//                   </div>
//                   <div className="bg-slate-50 rounded-xl p-4">
//                     <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Payment Method</p>
//                     <p className="text-sm text-slate-800 font-medium">{PAYMENT_METHODS.find(m => m.id === payMethod)?.label}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-3">
//                   <button onClick={() => setStep(2)} className="flex-1 border-2 border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-all text-sm">Back</button>
//                   <button onClick={placeOrder} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm">Place Order</button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Order Summary sidebar */}
//           <div className="lg:w-72 flex-shrink-0">
//             <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sticky top-24">
//               <h2 className="text-base font-bold text-slate-900 mb-4">Order Summary</h2>
//               <div className="space-y-2 text-sm mb-4">
//                 {ORDER_ITEMS.map(item => (
//                   <div key={item.id} className="flex justify-between text-slate-600">
//                     <span className="truncate pr-2 max-w-[160px]">{item.name} ×{item.qty}</span>
//                     <span className="font-medium text-slate-900 flex-shrink-0">${(item.price * item.qty).toFixed(2)}</span>
//                   </div>
//                 ))}
//                 <div className="border-t border-slate-100 pt-2 space-y-2">
//                   <div className="flex justify-between text-slate-600"><span>Shipping</span><span className={shipping_fee === 0 ? 'text-green-600 font-semibold' : 'font-medium'}>{shipping_fee === 0 ? 'FREE' : `$${shipping_fee.toFixed(2)}`}</span></div>
//                   <div className="flex justify-between text-slate-600"><span>Tax (8%)</span><span className="font-medium">${tax.toFixed(2)}</span></div>
//                   <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-100 pt-2"><span>Total</span><span className="text-indigo-700">${total.toFixed(2)}</span></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }



import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronRight, CreditCard, Truck, Package, Check, MapPin, Plus } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { useCart } from '@/context/CartContext';
import { authedRequest } from '@/lib/auth-api'; // adjust path to wherever auth-api.ts actually lives

interface SavedAddress {
  id: number;
  label: string;
  fullName: string;
  phone?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

const STEPS = [
  { id: 1, label: 'Shipping', icon: Truck },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Review', icon: Package },
];

const inputCls = 'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 transition-all';

export default function Checkout() {
  const { cart, loading: cartLoading } = useCart();
  const [, navigate] = useLocation();

  const [step, setStep] = useState(1);
  const [payMethod] = useState('cod');

  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [addingNew, setAddingNew] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
  });
  const [shipErrors, setShipErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    authedRequest<SavedAddress[]>('/home/addresses', 'GET')
      .then(data => {
        setAddresses(data);
        const def = data.find(a => a.isDefault) ?? data[0];
        if (def) setSelectedAddressId(def.id);
        else setAddingNew(true); // no saved addresses — go straight to the manual form
      })
      .catch(() => setAddingNew(true))
      .finally(() => setAddressesLoading(false));
  }, []);

  const items = cart.items;
  const subtotal = cart.subtotal;
  const discount = cart.discount;
  const shipping_fee = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping_fee + tax;

  const validateShipping = () => {
    if (!addingNew) return selectedAddressId !== null;
    const e: Record<string, string> = {};
    if (!shipping.firstName.trim()) e.firstName = 'Required';
    if (!shipping.lastName.trim()) e.lastName = 'Required';
    if (!shipping.email.trim()) e.email = 'Required';
    if (!shipping.phone.trim()) e.phone = 'Required';
    if (!shipping.address.trim()) e.address = 'Required';
    if (!shipping.city.trim()) e.city = 'Required';
    if (!shipping.zip.trim()) e.zip = 'Required';
    setShipErrors(e);
    return Object.keys(e).length === 0;
  };

  const setS = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setShipping(s => ({ ...s, [k]: e.target.value }));
    setShipErrors(er => ({ ...er, [k]: '' }));
  };

  const inpCls = (err?: string) => `${inputCls} ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : ''}`;

  const selectedAddress = addresses.find(a => a.id === selectedAddressId);

 const placeOrder = async () => {
  const shippingAddress = addingNew
    ? { ...shipping }
    : selectedAddress
      ? {
          firstName: selectedAddress.fullName.split(' ')[0] ?? '',
          lastName: selectedAddress.fullName.split(' ').slice(1).join(' '),
          phone: selectedAddress.phone ?? '',
          address: selectedAddress.addressLine1 + (selectedAddress.addressLine2 ? `, ${selectedAddress.addressLine2}` : ''),
          city: selectedAddress.city,
          state: selectedAddress.state,
          zip: selectedAddress.postalCode,
          country: selectedAddress.country,
        }
      : null;

  if (!shippingAddress) {
    toast.error('Please select or enter a shipping address.');
    return;
  }

  try {
    const res = await authedRequest<{ orderId: number }>('/home/orders', 'POST', {
      shippingAddress,
    });
    navigate(`/order-success/${res.orderId}`);
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Could not place your order.');
  }
};

  if (cartLoading || addressesLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${step === s.id ? 'bg-indigo-600 text-white shadow-md' : step > s.id ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>
                {step > s.id ? <Check size={14} /> : <s.icon size={14} />}
                <span className="hidden sm:block">{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left panel */}
          <div className="flex-1">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><Truck size={18} className="text-indigo-600" /> Shipping Address</h2>

                {/* Saved addresses */}
                {addresses.length > 0 && (
                  <div className="space-y-3 mb-5">
                    {addresses.map(a => (
                      <label key={a.id} className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${!addingNew && selectedAddressId === a.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-200 bg-white'}`}>
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={!addingNew && selectedAddressId === a.id}
                          onChange={() => { setAddingNew(false); setSelectedAddressId(a.id); }}
                          className="mt-1 accent-indigo-600"
                        />
                        <MapPin size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">{a.label} {a.isDefault && <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100 px-1.5 py-0.5 rounded-full ml-1">Default</span>}</p>
                          <p className="text-xs text-slate-500">{a.fullName} · {a.phone}</p>
                          <p className="text-xs text-slate-500">{a.addressLine1}{a.addressLine2 ? `, ${a.addressLine2}` : ''}, {a.city}, {a.state} {a.postalCode}, {a.country}</p>
                        </div>
                      </label>
                    ))}

                    <button
                      onClick={() => { setAddingNew(true); setSelectedAddressId(null); }}
                      className={`w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed text-sm font-semibold transition-all ${addingNew ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-500 hover:border-indigo-200'}`}
                    >
                      <Plus size={15} /> Use a new address
                    </button>
                  </div>
                )}

                {/* Manual address form */}
                {addingNew && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { k: 'firstName', label: 'First Name', placeholder: 'John' },
                      { k: 'lastName', label: 'Last Name', placeholder: 'Doe' },
                      { k: 'email', label: 'Email', placeholder: 'john@example.com' },
                      { k: 'phone', label: 'Phone', placeholder: '+1 (800) 000-0000' },
                    ].map(({ k, label, placeholder }) => (
                      <div key={k}>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
                        <input value={(shipping as any)[k]} onChange={setS(k)} placeholder={placeholder} className={inpCls(shipErrors[k])} />
                        {shipErrors[k] && <p className="text-xs text-red-500 mt-1">{shipErrors[k]}</p>}
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Street Address</label>
                      <input value={shipping.address} onChange={setS('address')} placeholder="123 Main Street, Apt 4B" className={inpCls(shipErrors.address)} />
                      {shipErrors.address && <p className="text-xs text-red-500 mt-1">{shipErrors.address}</p>}
                    </div>
                    {[
                      { k: 'city', label: 'City', placeholder: 'New York' },
                      { k: 'state', label: 'State / Province', placeholder: 'NY' },
                      { k: 'zip', label: 'ZIP / Postal Code', placeholder: '10001' },
                    ].map(({ k, label, placeholder }) => (
                      <div key={k}>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
                        <input value={(shipping as any)[k]} onChange={setS(k)} placeholder={placeholder} className={inpCls(shipErrors[k])} />
                        {shipErrors[k] && <p className="text-xs text-red-500 mt-1">{shipErrors[k]}</p>}
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Country</label>
                      <select value={shipping.country} onChange={setS('country')} className={inputCls}>
                        <option>United States</option><option>United Kingdom</option><option>Canada</option>
                        <option>Pakistan</option><option>Australia</option><option>Germany</option>
                      </select>
                    </div>
                  </div>
                )}

                <button onClick={() => { if (validateShipping()) setStep(2); else toast.error('Please select or complete an address.'); }} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm mt-6 text-sm">Continue to Payment</button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><CreditCard size={18} className="text-indigo-600" /> Payment Method</h2>
                <div className="flex items-center gap-4 p-4 rounded-xl border-2 border-indigo-500 bg-indigo-50 mb-5">
                  <span className="text-xl">💵</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Cash on Delivery</p>
                    <p className="text-xs text-slate-500">Pay when your order arrives</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 border-2 border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-all text-sm">Back</button>
                  <button onClick={() => setStep(3)} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm">Review Order</button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2"><Package size={18} className="text-indigo-600" /> Review Your Order</h2>

                <div className="space-y-3 mb-5">
                  {items.map(item => (
                    <div key={item.cartItemId} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 line-clamp-1">{item.name}</p>
                        <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-bold text-slate-900">${item.lineTotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Shipping To</p>
                    {addingNew ? (
                      <>
                        <p className="text-sm text-slate-800 font-medium">{shipping.firstName} {shipping.lastName}</p>
                        <p className="text-xs text-slate-500">{shipping.address}, {shipping.city}</p>
                        <p className="text-xs text-slate-500">{shipping.state} {shipping.zip}, {shipping.country}</p>
                      </>
                    ) : selectedAddress ? (
                      <>
                        <p className="text-sm text-slate-800 font-medium">{selectedAddress.fullName}</p>
                        <p className="text-xs text-slate-500">{selectedAddress.addressLine1}, {selectedAddress.city}</p>
                        <p className="text-xs text-slate-500">{selectedAddress.state} {selectedAddress.postalCode}, {selectedAddress.country}</p>
                      </>
                    ) : (
                      <p className="text-xs text-rose-500">No address selected</p>
                    )}
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Payment Method</p>
                    <p className="text-sm text-slate-800 font-medium">Cash on Delivery</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex-1 border-2 border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-all text-sm">Back</button>
<button onClick={placeOrder} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm">Place Order</button>                </div>
              </div>
            )}
          </div>

          {/* Order Summary sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sticky top-24">
              <h2 className="text-base font-bold text-slate-900 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm mb-4">
                {items.map(item => (
                  <div key={item.cartItemId} className="flex justify-between text-slate-600">
                    <span className="truncate pr-2 max-w-[160px]">{item.name} ×{item.quantity}</span>
                    <span className="font-medium text-slate-900 flex-shrink-0">${item.lineTotal.toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2 space-y-2">
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600"><span>Discount</span><span className="font-medium">-${discount.toFixed(2)}</span></div>
                  )}
                  <div className="flex justify-between text-slate-600"><span>Shipping</span><span className={shipping_fee === 0 ? 'text-green-600 font-semibold' : 'font-medium'}>{shipping_fee === 0 ? 'FREE' : `$${shipping_fee.toFixed(2)}`}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Tax (8%)</span><span className="font-medium">${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-100 pt-2"><span>Total</span><span className="text-indigo-700">${total.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}