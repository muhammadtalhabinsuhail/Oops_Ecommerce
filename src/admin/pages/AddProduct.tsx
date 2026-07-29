import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, Package, ImageIcon, Save } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { productApi, categoryApi, CategoryDto, BrandDto, BADGE_OPTIONS } from '../../lib/adminapi';

const INIT = {
  name: '', categoryId: '', brandId: '', price: '', originalPrice: '',
  stock: '', description: '', badge: '', sku: '',
};

export default function AddProduct() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [brands, setBrands] = useState<BrandDto[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    categoryApi.getAll().then(list => {
      const active = list.filter(c => c.isActive);
      setCategories(active);
      if (active.length && !form.categoryId) setForm(f => ({ ...f, categoryId: String(active[0].id) }));
    }).catch(() => toast.error('Failed to load categories'));

    productApi.getBrands().then(setBrands).catch(() => toast.error('Failed to load brands'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Product name is required';
    if (!form.categoryId) e.categoryId = 'Category is required';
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
    try {
      const fd = new FormData();
      fd.append('Name', form.name);
      fd.append('CategoryId', form.categoryId);
      if (form.brandId) fd.append('BrandId', form.brandId);
      if (form.sku) fd.append('Sku', form.sku);
      fd.append('Description', form.description);
      fd.append('Price', form.price);
      if (form.originalPrice) fd.append('OriginalPrice', form.originalPrice);
      fd.append('Stock', form.stock);
      fd.append('Badge', form.badge);
      fd.append('Status', 'active');
      if (imageFile) fd.append('ImageFile', imageFile);

      await productApi.create(fd);
      toast.success('Product added successfully!');
      navigate('/admin/products');
    } catch (err: any) {
      toast.error(err.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

  return (
    <AdminLayout title="Add Product">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Add New Product</h2>
          <p className="text-sm text-slate-500 mt-0.5">Fill in the details to list a new product</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left: main details */}
          <div className="lg:col-span-2 space-y-5">
            {/* Basic Info */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Package size={15} className="text-blue-500" /> Basic Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Product Name <span className="text-red-500">*</span></label>
                  <input value={form.name} onChange={set('name')} placeholder="e.g. Sony WH-1000XM5 Headphones" className={inp(errors.name)} />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Brand</label>
                    <select value={form.brandId} onChange={set('brandId')} className={inp()}>
                      <option value="">Select brand...</option>
                      {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Category <span className="text-red-500">*</span></label>
                    <select value={form.categoryId} onChange={set('categoryId')} className={inp(errors.categoryId)}>
                      <option value="">Select category...</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    {errors.categoryId && <p className="text-xs text-red-500 mt-1">{errors.categoryId}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">SKU / Product Code</label>
                  <input value={form.sku} onChange={set('sku')} placeholder="e.g. SONY-WH5-BLK (auto-generated if empty)" className={inp()} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Description</label>
                  <textarea value={form.description} onChange={set('description')} rows={4} className={`${inp()} resize-none`} placeholder="Describe the product features, specifications, and benefits..." />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Pricing</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Selling Price ($) <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      type="number" min="0" step="0.01"
                      value={form.price} onChange={set('price')}
                      placeholder="0.00"
                      className={`${inp(errors.price)} pl-7`}
                    />
                  </div>
                  {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Original Price ($) <span className="text-slate-400 font-normal">(for discount display)</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      type="number" min="0" step="0.01"
                      value={form.originalPrice} onChange={set('originalPrice')}
                      placeholder="0.00"
                      className={`${inp(errors.originalPrice)} pl-7`}
                    />
                  </div>
                  {errors.originalPrice && <p className="text-xs text-red-500 mt-1">{errors.originalPrice}</p>}
                  {form.price && form.originalPrice && Number(form.originalPrice) > Number(form.price) && (
                    <p className="text-xs text-emerald-600 font-semibold mt-1">
                      {Math.round((1 - Number(form.price) / Number(form.originalPrice)) * 100)}% discount will be shown
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: media + stock + badge */}
          <div className="space-y-5">
            {/* Product Image */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ImageIcon size={15} className="text-blue-500" /> Product Image
              </h3>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Upload Image</label>
                <input type="file" accept="image/*" onChange={onImageChange} className={inp()} />
              </div>
              {imagePreview ? (
                <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 aspect-square">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="mt-3 rounded-xl border-2 border-dashed border-slate-200 aspect-square flex flex-col items-center justify-center text-slate-300">
                  <ImageIcon size={32} />
                  <p className="text-xs mt-2">No image yet</p>
                </div>
              )}
            </div>

            {/* Stock */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Inventory</h3>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Initial Stock Quantity <span className="text-red-500">*</span></label>
                <input
                  type="number" min="0"
                  value={form.stock} onChange={set('stock')}
                  placeholder="0"
                  className={inp(errors.stock)}
                />
                {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock}</p>}
              </div>
              {form.stock && Number(form.stock) <= 10 && Number(form.stock) > 0 && (
                <p className="text-xs text-amber-600 font-medium mt-2">⚠ Low initial stock — consider ordering more</p>
              )}
            </div>

            {/* Badge */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Product Badge</h3>
              <select value={form.badge} onChange={set('badge')} className={inp()}>
                {BADGE_OPTIONS.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
              </select>
              {form.badge && (
                <div className="mt-3">
                  <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {BADGE_OPTIONS.find(b => b.value === form.badge)?.label}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 mt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm"
          >
            <Save size={15} />
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
          <Link href="/admin/products">
            <button type="button" className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-6 py-3 rounded-xl transition-all text-sm">
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}