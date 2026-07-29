// import { useState } from 'react';
// import { AlertTriangle, Plus, Minus, History, Search, TrendingUp, TrendingDown, Package } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';
// import { toast } from 'sonner';

// // ─── Mock Data ───────────────────────────────────────────────────────────────
// interface StockItem {
//   id: number;
//   name: string;
//   sku: string;
//   image: string;
//   brand: string;
//   category: string;
//   stock: number;
//   minStock: number;
// }

// const INVENTORY: StockItem[] = [
//   { id: 1, name: 'Sony WH-1000XM5 Headphones', sku: 'SKU-0001', image: 'https://picsum.photos/seed/adm1/48/48', brand: 'Sony', category: 'Electronics', stock: 23, minStock: 10 },
//   { id: 2, name: 'Samsung 55" 4K QLED Smart TV', sku: 'SKU-0002', image: 'https://picsum.photos/seed/adm2/48/48', brand: 'Samsung', category: 'Electronics', stock: 12, minStock: 5 },
//   { id: 3, name: 'Apple AirPods Pro (2nd Gen)', sku: 'SKU-0003', image: 'https://picsum.photos/seed/adm3/48/48', brand: 'Apple', category: 'Electronics', stock: 5, minStock: 10 },
//   { id: 4, name: 'Nike Air Max 270 Running Shoes', sku: 'SKU-0004', image: 'https://picsum.photos/seed/adm4/48/48', brand: 'Nike', category: 'Fashion', stock: 38, minStock: 15 },
//   { id: 5, name: 'Adidas Ultraboost 22 Sneakers', sku: 'SKU-0005', image: 'https://picsum.photos/seed/adm5/48/48', brand: 'Adidas', category: 'Fashion', stock: 24, minStock: 10 },
//   { id: 6, name: 'KitchenAid Artisan Stand Mixer', sku: 'SKU-0007', image: 'https://picsum.photos/seed/adm7/48/48', brand: 'KitchenAid', category: 'Home & Kitchen', stock: 9, minStock: 5 },
//   { id: 7, name: 'Dyson V15 Detect Cordless Vacuum', sku: 'SKU-0009', image: 'https://picsum.photos/seed/adm9/48/48', brand: 'Dyson', category: 'Home & Kitchen', stock: 3, minStock: 5 },
//   { id: 8, name: 'Garmin Forerunner 255 GPS Watch', sku: 'SKU-0011', image: 'https://picsum.photos/seed/adm11/48/48', brand: 'Garmin', category: 'Sports', stock: 2, minStock: 5 },
//   { id: 9, name: 'Dell XPS 15 Laptop 12th Gen', sku: 'SKU-0015', image: 'https://picsum.photos/seed/adm15/48/48', brand: 'Dell', category: 'Electronics', stock: 6, minStock: 3 },
//   { id: 10, name: 'Canon EOS R50 Mirrorless Camera', sku: 'SKU-0016', image: 'https://picsum.photos/seed/adm16/48/48', brand: 'Canon', category: 'Electronics', stock: 3, minStock: 3 },
// ];

// type HistoryEntry = { id: number; productId: number; type: 'increase' | 'decrease' | 'update'; amount: number; note: string; time: string; before: number; after: number };

// const INITIAL_HISTORY: HistoryEntry[] = [
//   { id: 1, productId: 1, type: 'increase', amount: 10, note: 'Restocked from supplier', time: 'Jul 27, 2026 09:15', before: 13, after: 23 },
//   { id: 2, productId: 3, type: 'decrease', amount: 2, note: 'Returned to supplier (defective)', time: 'Jul 26, 2026 14:30', before: 7, after: 5 },
//   { id: 3, productId: 7, type: 'decrease', amount: 4, note: 'Sold out (orders fulfilled)', time: 'Jul 26, 2026 11:00', before: 7, after: 3 },
//   { id: 4, productId: 8, type: 'decrease', amount: 3, note: 'Damaged in warehouse', time: 'Jul 25, 2026 16:45', before: 5, after: 2 },
// ];
// // ─────────────────────────────────────────────────────────────────────────────

// const getStockStatus = (stock: number, min: number) => {
//   if (stock === 0) return { label: 'Out of Stock', class: 'bg-red-100 text-red-700', severity: 3 };
//   if (stock < min) return { label: 'Low Stock', class: 'bg-amber-100 text-amber-700', severity: 2 };
//   return { label: 'In Stock', class: 'bg-green-100 text-green-700', severity: 1 };
// };

// type ModalState = { open: boolean; item: StockItem | null; mode: 'increase' | 'decrease' | 'update' };

// export default function Inventory() {
//   const [items, setItems] = useState(INVENTORY);
//   const [history, setHistory] = useState(INITIAL_HISTORY);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'out'>('all');
//   const [modal, setModal] = useState<ModalState>({ open: false, item: null, mode: 'increase' });
//   const [modalValue, setModalValue] = useState('');
//   const [modalNote, setModalNote] = useState('');
//   const [historyItem, setHistoryItem] = useState<StockItem | null>(null);

//   const filtered = items.filter(i => {
//     const matchSearch = !search.trim() || i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase());
//     const status = getStockStatus(i.stock, i.minStock);
//     const matchFilter = filterStatus === 'all' || (filterStatus === 'low' && status.severity === 2) || (filterStatus === 'out' && status.severity === 3);
//     return matchSearch && matchFilter;
//   });

//   const lowStock = items.filter(i => getStockStatus(i.stock, i.minStock).severity >= 2);

//   const openModal = (item: StockItem, mode: 'increase' | 'decrease' | 'update') => {
//     setModal({ open: true, item, mode });
//     setModalValue(mode === 'update' ? String(item.stock) : '');
//     setModalNote('');
//   };

//   const applyChange = () => {
//     if (!modal.item) return;
//     const val = parseInt(modalValue);
//     if (isNaN(val) || val <= 0) { toast.error('Enter a valid positive number'); return; }

//     const item = modal.item;
//     setItems(prev => prev.map(i => {
//       if (i.id !== item.id) return i;
//       let newStock = i.stock;
//       if (modal.mode === 'increase') newStock += val;
//       else if (modal.mode === 'decrease') newStock = Math.max(0, i.stock - val);
//       else newStock = val;
//       return { ...i, stock: newStock };
//     }));

//     const current = items.find(i => i.id === item.id)!;
//     let after = current.stock;
//     if (modal.mode === 'increase') after += val;
//     else if (modal.mode === 'decrease') after = Math.max(0, current.stock - val);
//     else after = val;

//     const entry: HistoryEntry = {
//       id: history.length + 1,
//       productId: item.id,
//       type: modal.mode === 'update' ? 'update' : modal.mode,
//       amount: val,
//       note: modalNote || 'Manual adjustment',
//       time: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
//       before: current.stock,
//       after,
//     };
//     setHistory(prev => [entry, ...prev]);
//     toast.success(`Stock ${modal.mode}d successfully!`);
//     setModal({ open: false, item: null, mode: 'increase' });
//   };

//   const modeLabel = { increase: 'Increase Stock', decrease: 'Decrease Stock', update: 'Update Stock' };
//   const modeIcon = { increase: <Plus size={15} />, decrease: <Minus size={15} />, update: <Package size={15} /> };
//   const modeColor = { increase: 'bg-emerald-600 hover:bg-emerald-700', decrease: 'bg-rose-600 hover:bg-rose-700', update: 'bg-blue-600 hover:bg-blue-700' };

//   return (
//     <AdminLayout title="Inventory">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h2 className="text-xl font-extrabold text-slate-900">Inventory</h2>
//           <p className="text-sm text-slate-500 mt-0.5">Manage product stock levels</p>
//         </div>
//       </div>

//       {/* Low Stock Alert Banner */}
//       {lowStock.length > 0 && (
//         <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5 flex items-start gap-3">
//           <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
//           <div className="flex-1">
//             <p className="text-sm font-bold text-amber-900">{lowStock.length} item{lowStock.length > 1 ? 's' : ''} need attention</p>
//             <p className="text-xs text-amber-700 mt-0.5">
//               {lowStock.map(i => i.name.split(' ').slice(0, 3).join(' ')).join(' · ')}
//             </p>
//           </div>
//           <button onClick={() => setFilterStatus('low')} className="text-xs font-semibold text-amber-700 hover:text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors flex-shrink-0">
//             View Low Stock
//           </button>
//         </div>
//       )}

//       {/* Filters */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">
//         <div className="flex flex-col sm:flex-row gap-3">
//           <div className="relative flex-1">
//             <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//               placeholder="Search by product name or SKU..."
//               className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
//             />
//           </div>
//           <div className="flex gap-2">
//             {(['all', 'low', 'out'] as const).map(s => (
//               <button key={s} onClick={() => setFilterStatus(s)} className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${filterStatus === s ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
//                 {s === 'all' ? 'All' : s === 'low' ? 'Low Stock' : 'Out of Stock'}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/60">
//                 <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Category</th>
//                 <th className="px-4 py-3.5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</th>
//                 <th className="px-4 py-3.5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Min</th>
//                 <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
//                 <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {filtered.map(item => {
//                 const status = getStockStatus(item.stock, item.minStock);
//                 return (
//                   <tr key={item.id} className={`transition-colors ${status.severity >= 2 ? 'bg-amber-50/30 hover:bg-amber-50/50' : 'hover:bg-slate-50/40'}`}>
//                     <td className="px-5 py-3.5">
//                       <div className="flex items-center gap-3">
//                         <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
//                         <div className="min-w-0">
//                           <p className="font-semibold text-slate-900 text-sm line-clamp-1">{item.name}</p>
//                           <p className="text-xs text-slate-400">{item.sku}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3.5 hidden md:table-cell">
//                       <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{item.category}</span>
//                     </td>
//                     <td className="px-4 py-3.5 text-center">
//                       <span className={`text-lg font-extrabold ${item.stock <= 3 ? 'text-red-600' : item.stock < item.minStock ? 'text-amber-600' : 'text-slate-900'}`}>{item.stock}</span>
//                     </td>
//                     <td className="px-4 py-3.5 text-center hidden sm:table-cell">
//                       <span className="text-sm text-slate-400 font-medium">{item.minStock}</span>
//                     </td>
//                     <td className="px-4 py-3.5">
//                       <div className="flex items-center gap-1.5">
//                         {status.severity >= 2 && <AlertTriangle size={12} className="text-amber-500 flex-shrink-0" />}
//                         <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.class}`}>{status.label}</span>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3.5">
//                       <div className="flex items-center justify-end gap-1.5">
//                         <button onClick={() => openModal(item, 'increase')} className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors" title="Increase">
//                           <Plus size={14} />
//                         </button>
//                         <button onClick={() => openModal(item, 'decrease')} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors" title="Decrease">
//                           <Minus size={14} />
//                         </button>
//                         <button onClick={() => openModal(item, 'update')} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" title="Set Stock">
//                           <Package size={14} />
//                         </button>
//                         <button onClick={() => setHistoryItem(historyItem?.id === item.id ? null : item)} className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors" title="View History">
//                           <History size={14} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//               {filtered.length === 0 && (
//                 <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">No items found.</td></tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Stock History Panel */}
//       {historyItem && (
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
//           <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
//             <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
//               <History size={15} className="text-blue-500" /> Stock History — {historyItem.name}
//             </h3>
//             <button onClick={() => setHistoryItem(null)} className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors">Close</button>
//           </div>
//           <div className="divide-y divide-slate-50">
//             {history.filter(h => h.productId === historyItem.id).length === 0 ? (
//               <div className="px-5 py-8 text-center text-sm text-slate-400">No history records for this product.</div>
//             ) : (
//               history.filter(h => h.productId === historyItem.id).map(h => (
//                 <div key={h.id} className="flex items-center gap-4 px-5 py-3.5">
//                   <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${h.type === 'increase' ? 'bg-emerald-50 text-emerald-600' : h.type === 'decrease' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}`}>
//                     {h.type === 'increase' ? <TrendingUp size={15} /> : h.type === 'decrease' ? <TrendingDown size={15} /> : <Package size={15} />}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-semibold text-slate-900 capitalize">{h.type === 'update' ? 'Set to' : h.type}: {h.type === 'update' ? h.after : h.amount} units</p>
//                     <p className="text-xs text-slate-500">{h.note}</p>
//                   </div>
//                   <div className="text-right flex-shrink-0">
//                     <p className="text-xs font-semibold text-slate-700">{h.before} → {h.after}</p>
//                     <p className="text-xs text-slate-400">{h.time}</p>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       )}

//       {/* Stock Adjustment Modal */}
//       {modal.open && modal.item && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-black/40" onClick={() => setModal({ open: false, item: null, mode: 'increase' })} />
//           <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md p-6">
//             <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
//               {modeIcon[modal.mode]} {modeLabel[modal.mode]}
//             </h3>
//             <p className="text-sm text-slate-500 mb-5">{modal.item.name}</p>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-xs font-semibold text-slate-600 mb-1.5">
//                   {modal.mode === 'update' ? 'New Stock Quantity' : `${modal.mode === 'increase' ? 'Amount to Add' : 'Amount to Remove'}`}
//                 </label>
//                 <input
//                   type="number"
//                   min="1"
//                   value={modalValue}
//                   onChange={e => setModalValue(e.target.value)}
//                   placeholder={modal.mode === 'update' ? `Current: ${modal.item.stock}` : '0'}
//                   className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
//                   autoFocus
//                 />
//                 {modal.mode !== 'update' && modalValue && (
//                   <p className="text-xs text-slate-500 mt-1">
//                     Stock will change: {modal.item.stock} → {modal.mode === 'increase' ? modal.item.stock + (parseInt(modalValue) || 0) : Math.max(0, modal.item.stock - (parseInt(modalValue) || 0))}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-600 mb-1.5">Note <span className="text-slate-400 font-normal">(optional)</span></label>
//                 <input
//                   type="text"
//                   value={modalNote}
//                   onChange={e => setModalNote(e.target.value)}
//                   placeholder="e.g. Restocked from supplier"
//                   className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
//                 />
//               </div>
//             </div>

//             <div className="flex gap-3 mt-6">
//               <button onClick={applyChange} className={`flex-1 text-white font-bold py-2.5 rounded-xl transition-all text-sm ${modeColor[modal.mode]}`}>
//                 Confirm
//               </button>
//               <button onClick={() => setModal({ open: false, item: null, mode: 'increase' })} className="border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-all">
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }


import { useState, useEffect } from 'react';
import { AlertTriangle, Plus, Minus, History, Search, TrendingUp, TrendingDown, Package } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { inventoryApi, InventoryItem, InventoryLog } from '../../lib/adminapi';

const getStockStatus = (stock: number, min: number) => {
  if (stock === 0) return { label: 'Out of Stock', class: 'bg-red-100 text-red-700', severity: 3 };
  if (stock < min) return { label: 'Low Stock', class: 'bg-amber-100 text-amber-700', severity: 2 };
  return { label: 'In Stock', class: 'bg-green-100 text-green-700', severity: 1 };
};

type ModalState = { open: boolean; item: InventoryItem | null; mode: 'increase' | 'decrease' | 'update' };

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'out'>('all');
  const [modal, setModal] = useState<ModalState>({ open: false, item: null, mode: 'increase' });
  const [modalValue, setModalValue] = useState('');
  const [modalNote, setModalNote] = useState('');
  const [saving, setSaving] = useState(false);

  const [historyItem, setHistoryItem] = useState<InventoryItem | null>(null);
  const [history, setHistory] = useState<InventoryLog[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await inventoryApi.getAll();
      setItems(data);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = items.filter(i => {
    const matchSearch = !search.trim() || i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase());
    const status = getStockStatus(i.stock, i.minStock);
    const matchFilter = filterStatus === 'all' || (filterStatus === 'low' && status.severity === 2) || (filterStatus === 'out' && status.severity === 3);
    return matchSearch && matchFilter;
  });

  const lowStock = items.filter(i => getStockStatus(i.stock, i.minStock).severity >= 2);

  const openModal = (item: InventoryItem, mode: 'increase' | 'decrease' | 'update') => {
    setModal({ open: true, item, mode });
    setModalValue(mode === 'update' ? String(item.stock) : '');
    setModalNote('');
  };

  const closeModal = () => setModal({ open: false, item: null, mode: 'increase' });

  const applyChange = async () => {
    if (!modal.item) return;
    const val = parseInt(modalValue);
    if (isNaN(val) || val <= 0) { toast.error('Enter a valid positive number'); return; }

    const item = modal.item;
    let newStock = item.stock;
    if (modal.mode === 'increase') newStock = item.stock + val;
    else if (modal.mode === 'decrease') newStock = Math.max(0, item.stock - val);
    else newStock = val;

    setSaving(true);
    try {
      await inventoryApi.adjustStock(item.id, newStock, modalNote || undefined);
      toast.success(`Stock ${modal.mode}d successfully!`);
      closeModal();
      load();
      if (historyItem?.id === item.id) loadHistory(item.id);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update stock');
    } finally {
      setSaving(false);
    }
  };

  const loadHistory = async (productId: number) => {
    setHistoryLoading(true);
    try {
      const data = await inventoryApi.getHistory(productId);
      setHistory(data);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load history');
    } finally {
      setHistoryLoading(false);
    }
  };

  const toggleHistory = (item: InventoryItem) => {
    if (historyItem?.id === item.id) {
      setHistoryItem(null);
      setHistory([]);
    } else {
      setHistoryItem(item);
      loadHistory(item.id);
    }
  };

  const modeLabel = { increase: 'Increase Stock', decrease: 'Decrease Stock', update: 'Update Stock' };
  const modeIcon = { increase: <Plus size={15} />, decrease: <Minus size={15} />, update: <Package size={15} /> };
  const modeColor = { increase: 'bg-emerald-600 hover:bg-emerald-700', decrease: 'bg-rose-600 hover:bg-rose-700', update: 'bg-blue-600 hover:bg-blue-700' };

  // Backend change types (increase/decrease/update/initial/order_deduct/order_cancel_restore)
  // are collapsed down to a simple up/down/neutral icon for display purposes.
  const logVisual = (type: InventoryLog['changeType']) => {
    if (type === 'increase' || type === 'order_cancel_restore') return { icon: <TrendingUp size={15} />, cls: 'bg-emerald-50 text-emerald-600' };
    if (type === 'decrease' || type === 'order_deduct') return { icon: <TrendingDown size={15} />, cls: 'bg-rose-50 text-rose-600' };
    return { icon: <Package size={15} />, cls: 'bg-blue-50 text-blue-600' };
  };

  return (
    <AdminLayout title="Inventory">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Inventory</h2>
          <p className="text-sm text-slate-500 mt-0.5">Manage product stock levels</p>
        </div>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStock.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5 flex items-start gap-3">
          <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-bold text-amber-900">{lowStock.length} item{lowStock.length > 1 ? 's' : ''} need attention</p>
            <p className="text-xs text-amber-700 mt-0.5">
              {lowStock.map(i => i.name.split(' ').slice(0, 3).join(' ')).join(' · ')}
            </p>
          </div>
          <button onClick={() => setFilterStatus('low')} className="text-xs font-semibold text-amber-700 hover:text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors flex-shrink-0">
            View Low Stock
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by product name or SKU..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'low', 'out'] as const).map(s => (
              <button key={s} onClick={() => setFilterStatus(s)} className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${filterStatus === s ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                {s === 'all' ? 'All' : s === 'low' ? 'Low Stock' : 'Out of Stock'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="px-4 py-3.5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</th>
                <th className="px-4 py-3.5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Min</th>
                <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">Loading inventory...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">No items found.</td></tr>
              ) : filtered.map(item => {
                const status = getStockStatus(item.stock, item.minStock);
                return (
                  <tr key={item.id} className={`transition-colors ${status.severity >= 2 ? 'bg-amber-50/30 hover:bg-amber-50/50' : 'hover:bg-slate-50/40'}`}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src={item.imageUrl || 'https://picsum.photos/48'} alt={item.name} className="w-10 h-10 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-slate-400">{item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{item.categoryName}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`text-lg font-extrabold ${item.stock <= 3 ? 'text-red-600' : item.stock < item.minStock ? 'text-amber-600' : 'text-slate-900'}`}>{item.stock}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center hidden sm:table-cell">
                      <span className="text-sm text-slate-400 font-medium">{item.minStock}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {status.severity >= 2 && <AlertTriangle size={12} className="text-amber-500 flex-shrink-0" />}
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.class}`}>{status.label}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => openModal(item, 'increase')} className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors" title="Increase">
                          <Plus size={14} />
                        </button>
                        <button onClick={() => openModal(item, 'decrease')} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors" title="Decrease">
                          <Minus size={14} />
                        </button>
                        <button onClick={() => openModal(item, 'update')} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" title="Set Stock">
                          <Package size={14} />
                        </button>
                        <button onClick={() => toggleHistory(item)} className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors" title="View History">
                          <History size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock History Panel */}
      {historyItem && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <History size={15} className="text-blue-500" /> Stock History — {historyItem.name}
            </h3>
            <button onClick={() => { setHistoryItem(null); setHistory([]); }} className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors">Close</button>
          </div>
          <div className="divide-y divide-slate-50">
            {historyLoading ? (
              <div className="px-5 py-8 text-center text-sm text-slate-400">Loading history...</div>
            ) : history.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-slate-400">No history records for this product.</div>
            ) : (
              history.map(h => {
                const visual = logVisual(h.changeType);
                return (
                  <div key={h.id} className="flex items-center gap-4 px-5 py-3.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${visual.cls}`}>
                      {visual.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 capitalize">
                        {h.changeType.replace(/_/g, ' ')}: {Math.abs(h.quantityDelta)} units
                        {h.adminName && <span className="text-xs text-slate-400 font-normal"> · by {h.adminName}</span>}
                      </p>
                      <p className="text-xs text-slate-500">{h.note || '—'}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs font-semibold text-slate-700">{h.quantityBefore} → {h.quantityAfter}</p>
                      <p className="text-xs text-slate-400">{new Date(h.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Stock Adjustment Modal */}
      {modal.open && modal.item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md p-6">
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              {modeIcon[modal.mode]} {modeLabel[modal.mode]}
            </h3>
            <p className="text-sm text-slate-500 mb-5">{modal.item.name}</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {modal.mode === 'update' ? 'New Stock Quantity' : `${modal.mode === 'increase' ? 'Amount to Add' : 'Amount to Remove'}`}
                </label>
                <input
                  type="number"
                  min="1"
                  value={modalValue}
                  onChange={e => setModalValue(e.target.value)}
                  placeholder={modal.mode === 'update' ? `Current: ${modal.item.stock}` : '0'}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
                  autoFocus
                />
                {modal.mode !== 'update' && modalValue && (
                  <p className="text-xs text-slate-500 mt-1">
                    Stock will change: {modal.item.stock} → {modal.mode === 'increase' ? modal.item.stock + (parseInt(modalValue) || 0) : Math.max(0, modal.item.stock - (parseInt(modalValue) || 0))}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Note <span className="text-slate-400 font-normal">(optional)</span></label>
                <input
                  type="text"
                  value={modalNote}
                  onChange={e => setModalNote(e.target.value)}
                  placeholder="e.g. Restocked from supplier"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={applyChange} disabled={saving} className={`flex-1 text-white font-bold py-2.5 rounded-xl transition-all text-sm disabled:opacity-60 ${modeColor[modal.mode]}`}>
                {saving ? 'Saving...' : 'Confirm'}
              </button>
              <button onClick={closeModal} className="border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-all">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}