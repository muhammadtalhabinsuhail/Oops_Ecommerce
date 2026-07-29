import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Power, ImageIcon, X } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { categoryApi, CategoryDto } from '../../lib/adminapi';

const COLOR_OPTIONS = [
  'bg-blue-50 text-blue-600 border-blue-100',
  'bg-rose-50 text-rose-600 border-rose-100',
  'bg-amber-50 text-amber-600 border-amber-100',
  'bg-green-50 text-green-600 border-green-100',
  'bg-purple-50 text-purple-600 border-purple-100',
  'bg-pink-50 text-pink-600 border-pink-100',
  'bg-indigo-50 text-indigo-600 border-indigo-100',
  'bg-slate-50 text-slate-600 border-slate-200',
];

const FORM_INIT = { name: '', color: COLOR_OPTIONS[0], sortOrder: 0, isActive: true };

export default function AdminCategories() {
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryDto | null>(null);
  const [form, setForm] = useState(FORM_INIT);
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CategoryDto | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const totalProducts = categories.reduce((s, c) => s + c.productCount, 0);
  const activeCount = categories.filter(c => c.isActive).length;

  const openAdd = () => {
    setEditing(null);
    setForm(FORM_INIT);
    setIconFile(null);
    setIconPreview('');
    setModalOpen(true);
  };

  const openEdit = (cat: CategoryDto) => {
    setEditing(cat);
    setForm({ name: cat.name, color: cat.color || COLOR_OPTIONS[0], sortOrder: cat.sortOrder, isActive: cat.isActive });
    setIconFile(null);
    setIconPreview(cat.icon || '');
    setModalOpen(true);
  };

  const onIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIconFile(file);
    setIconPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Category name is required'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('Name', form.name);
      fd.append('Color', form.color);
      fd.append('SortOrder', String(form.sortOrder));
      fd.append('IsActive', String(form.isActive));
      if (iconFile) fd.append('IconFile', iconFile);

      if (editing) {
        await categoryApi.update(editing.id, fd);
        toast.success('Category updated successfully!');
      } else {
        await categoryApi.create(fd);
        toast.success('Category added successfully!');
      }
      setModalOpen(false);
      load();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (cat: CategoryDto) => {
    try {
      await categoryApi.toggleStatus(cat.id);
      toast.success(`${cat.name} is now ${cat.isActive ? 'inactive' : 'active'}`);
      load();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await categoryApi.remove(deleteTarget.id);
      toast.success('Category deleted successfully!');
      setDeleteTarget(null);
      load();
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete category');
    }
  };

  const inp = 'w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all';

  return (
    <AdminLayout title="Categories">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Categories</h2>
          <p className="text-sm text-slate-500 mt-0.5">{categories.length} categories · {totalProducts} total products</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
          <Plus size={16} /> Add Category
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Categories', value: categories.length, color: 'text-blue-600' },
          { label: 'Active', value: activeCount, color: 'text-green-600' },
          { label: 'Inactive', value: categories.length - activeCount, color: 'text-slate-500' },
          { label: 'Total Products', value: totalProducts, color: 'text-violet-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
            <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-slate-400 text-center py-16">Loading categories...</p>
      ) : categories.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-16">No categories yet — add your first one.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map(cat => (
            <div key={cat.id} className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-5 transition-all ${!cat.isActive ? 'opacity-60' : 'hover:shadow-md'}`}>
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl border-2 ${cat.color || COLOR_OPTIONS[0]} flex items-center justify-center flex-shrink-0 overflow-hidden`}>
                  {cat.icon ? <img src={cat.icon} alt={cat.name} className="w-full h-full object-cover" /> : <ImageIcon size={20} />}
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cat.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {cat.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 mb-1">{cat.name}</h3>
              <p className="text-xs font-mono text-slate-400 mb-3">/{cat.slug}</p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <p className="text-xl font-extrabold text-slate-900">{cat.productCount}</p>
                  <p className="text-xs text-slate-400 font-medium">Products</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => handleToggle(cat)} title={cat.isActive ? 'Deactivate' : 'Activate'}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 transition-colors">
                    <Power size={14} />
                  </button>
                  <button onClick={() => openEdit(cat)} title="Edit"
                    className="p-2 rounded-lg border border-blue-200 hover:bg-blue-50 text-blue-600 transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => setDeleteTarget(cat)} title="Delete"
                    className="p-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-extrabold text-slate-900">{editing ? 'Edit Category' : 'Add Category'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Category Name <span className="text-red-500">*</span></label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inp} placeholder="e.g. Electronics" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Icon Image</label>
                <input type="file" accept="image/*" onChange={onIconChange} className={inp} />
                {iconPreview && (
                  <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-slate-100">
                    <img src={iconPreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Color Theme</label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map(c => (
                    <button key={c} type="button" onClick={() => setForm(f => ({ ...f, color: c }))}
                      className={`w-9 h-9 rounded-lg border-2 ${c} ${form.color === c ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Sort Order</label>
                  <input type="number" value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: Number(e.target.value) }))} className={inp} />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2.5">
                    <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="rounded" />
                    Active
                  </label>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <button onClick={handleSave} disabled={saving}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-4 py-2.5 rounded-xl transition-all text-sm">
                {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Category'}
              </button>
              <button onClick={() => setModalOpen(false)} className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-4 py-2.5 rounded-xl transition-all text-sm">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">Delete "{deleteTarget.name}"?</h3>
            <p className="text-sm text-slate-500 mb-5">This can't be undone. Categories with products or subcategories can't be deleted.</p>
            <div className="flex items-center gap-3">
              <button onClick={handleDelete} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-all">
                Delete
              </button>
              <button onClick={() => setDeleteTarget(null)} className="flex-1 border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-4 py-2.5 rounded-xl text-sm transition-all">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}