import { useState } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { ArrowLeft, Package, ImageIcon, Save } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'];
const BRANDS = ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Dell', 'Canon', 'KitchenAid', 'Dyson', 'Instant Pot', 'Manduka', "Levi's", 'Bowflex', 'Garmin', 'CeraVe', 'Other'];
const BADGES = ['', 'Best Seller', 'New', 'Sale', 'Featured', 'Limited'];

// Mock: load existing product by ID
const PRODUCTS: Record<string, { name: string; brand: string; category: string; price: string; originalPrice: string; stock: string; description: string; image: string; badge: string; sku: string }> = {
  '1': { name: 'Sony WH-1000XM5 Wireless Headphones', brand: 'Sony', category: 'Electronics', price: '279.99', originalPrice: '399.99', stock: '23', description: 'Industry-leading noise cancellation with Dual Noise Sensor technology.', image: 'https://picsum.photos/seed/adm1/300/300', badge: 'Best Seller', sku: 'SKU-0001' },
  '2': { name: 'Samsung 55" 4K QLED Smart TV', brand: 'Samsung', category: 'Electronics', price: '749.99', originalPrice: '1299.99', stock: '12', description: 'Quantum Dot technology for vibrant, lifelike picture quality.', image: 'https://picsum.photos/seed/adm2/300/300', badge: '', sku: 'SKU-0002' },
  '3': { name: 'Apple AirPods Pro (2nd Gen)', brand: 'Apple', category: 'Electronics', price: '199.99', originalPrice: '249.99', stock: '5', description: 'Active Noise Cancellation for immersive sound.', image: 'https://picsum.photos/seed/adm3/300/300', badge: '', sku: 'SKU-0003' },
};

const DEFAULT_PRODUCT = { name: 'Product Not Found', brand: 'Unknown', category: 'Electronics', price: '0', originalPrice: '0', stock: '0', description: '', image: '', badge: '', sku: '' };

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const existing = PRODUCTS[id || ''] || DEFAULT_PRODUCT;
  const [form, setForm] = useState(existing);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Product name is required';
    if (!form.brand) e.brand = 'Brand is required';
    if (!form.price) e.price = 'Selling price is required';
    else if (isNaN(Number(form.price)) || Number(form.price) <= 0) e.price = 'Enter a valid price';
    if (form.originalPrice && (isNaN(Number(form.originalPrice)) || Number(form.originalPrice) <= 0)) e.originalPrice = 'Enter a valid price';
    if (!form.stock) e.stock = 'Stock quantity is required';
    else if (isNaN(Number(form.stock)) || Number(form.stock) < 0) e.stock = 'Enter a valid stock quantity';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    toast.success('Product updated successfully!');
    navigate('/admin/products');
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

  return (
    <AdminLayout title="Edit Product">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Edit Product</h2>
          <p className="text-sm text-slate-500 mt-0.5">Updating: <span className="font-semibold text-slate-700">{form.name}</span></p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left: main details */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Package size={15} className="text-blue-500" /> Basic Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Product Name <span className="text-red-500">*</span></label>
                  <input value={form.name} onChange={set('name')} className={inp(errors.name)} />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Brand <span className="text-red-500">*</span></label>
                    <select value={form.brand} onChange={set('brand')} className={inp(errors.brand)}>
                      <option value="">Select brand...</option>
                      {BRANDS.map(b => <option key={b}>{b}</option>)}
                    </select>
                    {errors.brand && <p className="text-xs text-red-500 mt-1">{errors.brand}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Category <span className="text-red-500">*</span></label>
                    <select value={form.category} onChange={set('category')} className={inp()}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">SKU / Product Code</label>
                  <input value={form.sku} onChange={set('sku')} className={inp()} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Description</label>
                  <textarea value={form.description} onChange={set('description')} rows={4} className={`${inp()} resize-none`} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Pricing</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Selling Price ($) <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input type="number" min="0" step="0.01" value={form.price} onChange={set('price')} className={`${inp(errors.price)} pl-7`} />
                  </div>
                  {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Original Price ($)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input type="number" min="0" step="0.01" value={form.originalPrice} onChange={set('originalPrice')} className={`${inp(errors.originalPrice)} pl-7`} />
                  </div>
                  {errors.originalPrice && <p className="text-xs text-red-500 mt-1">{errors.originalPrice}</p>}
                  {form.price && form.originalPrice && Number(form.originalPrice) > Number(form.price) && (
                    <p className="text-xs text-emerald-600 font-semibold mt-1">
                      {Math.round((1 - Number(form.price) / Number(form.originalPrice)) * 100)}% discount displayed
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ImageIcon size={15} className="text-blue-500" /> Product Image
              </h3>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Image URL</label>
                <input value={form.image} onChange={set('image')} className={inp()} />
              </div>
              {form.image ? (
                <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 aspect-square">
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = 'https://picsum.photos/200'; }} />
                </div>
              ) : (
                <div className="mt-3 rounded-xl border-2 border-dashed border-slate-200 aspect-square flex flex-col items-center justify-center text-slate-300">
                  <ImageIcon size={32} />
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Inventory</h3>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Stock Quantity <span className="text-red-500">*</span></label>
                <input type="number" min="0" value={form.stock} onChange={set('stock')} className={inp(errors.stock)} />
                {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock}</p>}
              </div>
              <p className="text-xs text-slate-400 mt-2">To adjust stock via history, use the <Link href="/admin/inventory" className="text-blue-600 hover:underline">Inventory page</Link>.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Product Badge</h3>
              <select value={form.badge} onChange={set('badge')} className={inp()}>
                {BADGES.map(b => <option key={b} value={b}>{b || 'No badge'}</option>)}
              </select>
              {form.badge && (
                <div className="mt-3">
                  <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{form.badge}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm"
          >
            <Save size={15} />
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => setForm(existing)}
            className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-6 py-3 rounded-xl transition-all text-sm"
          >
            Reset
          </button>
          <Link href="/admin/products">
            <button type="button" className="text-slate-500 hover:text-slate-700 font-medium px-4 py-3 transition-all text-sm">
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}
