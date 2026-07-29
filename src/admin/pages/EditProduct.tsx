import { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { ArrowLeft, Package, ImageIcon, Save } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { productApi, categoryApi, CategoryDto, BrandDto, ProductDetail, BADGE_OPTIONS } from '../../lib/adminapi';

const toFormState = (p: ProductDetail) => ({
  name: p.name,
  categoryId: String(p.categoryId),
  brandId: p.brandId ? String(p.brandId) : '',
  price: String(p.price),
  originalPrice: p.originalPrice != null ? String(p.originalPrice) : '',
  stock: String(p.stock),
  description: p.description || '',
  badge: p.badge || '',
  sku: p.sku,
});

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [form, setForm] = useState<ReturnType<typeof toFormState> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [brands, setBrands] = useState<BrandDto[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (!id) return;
    setFetching(true);
    Promise.all([
      productApi.getById(Number(id)),
      categoryApi.getAll(),
      productApi.getBrands(),
    ]).then(([p, cats, brandList]) => {
      setProduct(p);
      setForm(toFormState(p));
      setImagePreview(p.imageUrl || '');
      setCategories(cats.filter(c => c.isActive));
      setBrands(brandList);
    }).catch((err: any) => {
      toast.error(err.message || 'Failed to load product');
    }).finally(() => setFetching(false));
  }, [id]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => (f ? { ...f, [k]: e.target.value } : f));

  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const validate = () => {
    if (!form) return false;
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
    if (!form || !id || !validate()) return;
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

      await productApi.update(Number(id), fd);
      toast.success('Product updated successfully!');
      navigate('/admin/products');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

  if (fetching || !form || !product) {
    return (
      <AdminLayout title="Edit Product">
        <p className="text-sm text-slate-400 text-center py-16">Loading product...</p>
      </AdminLayout>
    );
  }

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
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Brand</label>
                    <select value={form.brandId} onChange={set('brandId')} className={inp()}>
                      <option value="">Select brand...</option>
                      {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Category <span className="text-red-500">*</span></label>
                    <select value={form.categoryId} onChange={set('categoryId')} className={inp(errors.categoryId)}>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Upload New Image</label>
                <input type="file" accept="image/*" onChange={onImageChange} className={inp()} />
              </div>
              {imagePreview ? (
                <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 aspect-square">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = 'https://picsum.photos/200'; }} />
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
            onClick={() => { setForm(toFormState(product)); setImagePreview(product.imageUrl || ''); setImageFile(null); }}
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