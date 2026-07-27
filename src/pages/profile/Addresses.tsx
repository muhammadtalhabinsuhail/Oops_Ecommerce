import { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Star, Home, Briefcase } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { toast } from 'sonner';

interface Address {
  id: number;
  label: string;
  type: 'home' | 'work' | 'other';
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

const INIT: Address[] = [
  { id: 1, label: 'Home', type: 'home', name: 'Alex Johnson', phone: '+1 (555) 234-5678', line1: '123 Main Street', line2: 'Apt 4B', city: 'New York', state: 'NY', zip: '10001', isDefault: true },
  { id: 2, label: 'Office', type: 'work', name: 'Alex Johnson', phone: '+1 (555) 987-6543', line1: '456 Corporate Ave', line2: 'Suite 800', city: 'New York', state: 'NY', zip: '10022', isDefault: false },
];

const BLANK: Omit<Address, 'id'> = { label: 'Home', type: 'home', name: '', phone: '', line1: '', line2: '', city: '', state: '', zip: '', isDefault: false };

const TypeIcon = ({ type }: { type: string }) => type === 'home' ? <Home size={14} /> : type === 'work' ? <Briefcase size={14} /> : <MapPin size={14} />;

export default function Addresses() {
  const [addresses, setAddresses] = useState<Address[]>(INIT);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [form, setForm] = useState<Omit<Address, 'id'>>(BLANK);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openAdd = () => { setEditing(null); setForm(BLANK); setErrors({}); setShowForm(true); };
  const openEdit = (a: Address) => { setEditing(a); setForm({ label: a.label, type: a.type, name: a.name, phone: a.phone, line1: a.line1, line2: a.line2 ?? '', city: a.city, state: a.state, zip: a.zip, isDefault: a.isDefault }); setErrors({}); setShowForm(true); };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.line1.trim()) e.line1 = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state.trim()) e.state = 'Required';
    if (!form.zip.trim()) e.zip = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editing) {
      setAddresses(prev => prev.map(a => {
        if (a.id === editing.id) return { ...a, ...form };
        if (form.isDefault) return { ...a, isDefault: false };
        return a;
      }));
      toast.success('Address updated');
    } else {
      const newId = Math.max(0, ...addresses.map(a => a.id)) + 1;
      setAddresses(prev => {
        const updated = form.isDefault ? prev.map(a => ({ ...a, isDefault: false })) : prev;
        return [...updated, { id: newId, ...form }];
      });
      toast.success('Address added');
    }
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
    toast.success('Address removed');
  };

  const makeDefault = (id: number) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
    toast.success('Default address updated');
  };

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500'}`;

  return (
    <ProfileLayout title="Saved Addresses">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900">Saved Addresses</h1>
        {!showForm && (
          <button onClick={openAdd} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm shadow-sm">
            <Plus size={15} /> Add Address
          </button>
        )}
      </div>

      {/* Address form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5">
          <h2 className="text-base font-bold text-slate-900 mb-4">{editing ? 'Edit Address' : 'Add New Address'}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Label</label>
              <select value={form.label} onChange={set('label')} className={inp()}>
                <option>Home</option><option>Office</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
              <input value={form.name} onChange={set('name')} placeholder="John Doe" className={inp(errors.name)} />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone Number</label>
              <input value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" className={inp(errors.phone)} />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Address Line 1</label>
              <input value={form.line1} onChange={set('line1')} placeholder="123 Main Street" className={inp(errors.line1)} />
              {errors.line1 && <p className="text-xs text-red-500 mt-1">{errors.line1}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Address Line 2 <span className="text-slate-400">(optional)</span></label>
              <input value={form.line2} onChange={set('line2')} placeholder="Apt, suite, floor..." className={inp()} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">City</label>
              <input value={form.city} onChange={set('city')} placeholder="New York" className={inp(errors.city)} />
              {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">State</label>
              <input value={form.state} onChange={set('state')} placeholder="NY" className={inp(errors.state)} />
              {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">ZIP Code</label>
              <input value={form.zip} onChange={set('zip')} placeholder="10001" className={inp(errors.zip)} />
              {errors.zip && <p className="text-xs text-red-500 mt-1">{errors.zip}</p>}
            </div>
          </div>
          <label className="flex items-center gap-2.5 mt-4 cursor-pointer">
            <input type="checkbox" checked={form.isDefault} onChange={set('isDefault')} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
            <span className="text-sm text-slate-700 font-medium">Set as default address</span>
          </label>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-xl transition-colors text-sm">
              {editing ? 'Save Changes' : 'Add Address'}
            </button>
            <button onClick={() => setShowForm(false)} className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-5 py-2.5 rounded-xl transition-colors text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Address cards */}
      {addresses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <MapPin size={36} className="mx-auto text-slate-200 mb-3" />
          <h3 className="font-bold text-slate-900 mb-1">No addresses saved</h3>
          <p className="text-sm text-slate-500 mb-4">Add your first address to speed up checkout</p>
          <button onClick={openAdd} className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Add Address</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map(a => (
            <div key={a.id} className={`bg-white rounded-2xl border shadow-sm p-5 relative ${a.isDefault ? 'border-indigo-200' : 'border-slate-100'}`}>
              {a.isDefault && (
                <span className="absolute top-3 right-3 flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                  <Star size={10} fill="currentColor" /> Default
                </span>
              )}
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${a.isDefault ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
                  <TypeIcon type={a.type} />
                </div>
                <span className="text-sm font-bold text-slate-900">{a.label}</span>
              </div>
              <p className="text-sm font-semibold text-slate-800">{a.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
              <p className="text-xs text-slate-500">{a.city}, {a.state} {a.zip}</p>
              <p className="text-xs text-slate-500 mt-0.5">{a.phone}</p>
              <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50">
                {!a.isDefault && (
                  <button onClick={() => makeDefault(a.id)} className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">Set Default</button>
                )}
                <div className="ml-auto flex gap-2">
                  <button onClick={() => openEdit(a)} className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700 transition-colors border border-slate-200 px-2.5 py-1 rounded-lg hover:border-indigo-200">
                    <Edit2 size={11} /> Edit
                  </button>
                  <button onClick={() => handleDelete(a.id)} className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 transition-colors border border-red-100 px-2.5 py-1 rounded-lg hover:border-red-300">
                    <Trash2 size={11} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </ProfileLayout>
  );
}
