import { useEffect, useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Briefcase } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { toast } from 'sonner';
import { profileApi, Address, UpsertAddressPayload } from './lib/profile-api';
import { useRequireAuth } from './lib/use-require-auth';

// NOTE: your UserAddress table has a 1:1 relationship with User (unique FK on UserId),
// so this page manages ONE saved address, not a list. See backend README_INTEGRATION.md
// if you want a real multi-address book later - that needs a schema change first.

const BLANK: UpsertAddressPayload = {
  label: 'Shipping',
  addressType: 'shipping',
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
};

const TypeIcon = ({ type }: { type: string }) =>
  type === "shipping"
    ? <Home size={14} />
    : type === "billing"
      ? <Briefcase size={14} />
      : <MapPin size={14} />;


export default function Addresses() {
  const { ready } = useRequireAuth();
  const [address, setAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<UpsertAddressPayload>(BLANK);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!ready) return;
    (async () => {
      try {
        console.log(form);
        const result = await profileApi.getAddress();
        if (result.success) setAddress(result.data ?? null);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Could not load your address');
      } finally {
        setLoading(false);
      }
    })();
  }, [ready]);

  const openAdd = () => { setForm(BLANK); setErrors({}); setShowForm(true); };
  const openEdit = () => {
    if (!address) return;
    setForm({
      label: address.label, addressType: address.addressType, fullName: address.fullName,
      phone: address.phone ?? '', addressLine1: address.addressLine1, addressLine2: address.addressLine2 ?? '',
      city: address.city, state: address.state, postalCode: address.postalCode, country: address.country,
    });
    setErrors({});
    setShowForm(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.addressLine1.trim()) e.addressLine1 = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state.trim()) e.state = 'Required';
    if (!form.postalCode.trim()) e.postalCode = 'Required';
    if (!form.country.trim()) e.country = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const result = await profileApi.upsertAddress(form);
      if (!result.success || !result.data) {
        toast.error(result.message || 'Could not save address');
        return;
      }
      setAddress(result.data);
      toast.success(address ? 'Address updated' : 'Address added');
      setShowForm(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save address');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      const result = await profileApi.deleteAddress();
      if (!result.success) {
        toast.error(result.message || 'Could not remove address');
        return;
      }
      setAddress(null);
      toast.success('Address removed');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not remove address');
    } finally {
      setSaving(false);
    }
  };

  const set = (k: keyof UpsertAddressPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500'}`;

  if (!ready || loading) {
    return (
      <ProfileLayout title="Saved Address">
        <div className="animate-pulse h-48 bg-slate-100 rounded-2xl" />
      </ProfileLayout>
    );
  }

  return (
    <ProfileLayout title="Saved Address">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900">Saved Address</h1>
        {!showForm && !address && (
          <button onClick={openAdd} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm shadow-sm">
            <Plus size={15} /> Add Address
          </button>
        )}
      </div>

      {/* Address form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5">
          <h2 className="text-base font-bold text-slate-900 mb-4">{address ? 'Edit Address' : 'Add Address'}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Label</label>
            <select
  value={form.addressType}
  onChange={(e) =>
    setForm((f) => ({
      ...f,
      addressType: e.target.value,
      label:
        e.target.value === "shipping"
          ? "Shipping"
          : e.target.value === "billing"
          ? "Billing"
          : "Shipping & Billing",
    }))
  }
>
  <option value="shipping">Shipping</option>
  <option value="billing">Billing</option>
  <option value="both">Shipping & Billing</option>
</select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
              <input value={form.fullName} onChange={set('fullName')} placeholder="John Doe" className={inp(errors.fullName)} />
              {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone Number</label>
              <input value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" className={inp(errors.phone)} />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Address Line 1</label>
              <input value={form.addressLine1} onChange={set('addressLine1')} placeholder="123 Main Street" className={inp(errors.addressLine1)} />
              {errors.addressLine1 && <p className="text-xs text-red-500 mt-1">{errors.addressLine1}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Address Line 2 <span className="text-slate-400">(optional)</span></label>
              <input value={form.addressLine2} onChange={set('addressLine2')} placeholder="Apt, suite, floor..." className={inp()} />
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
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">ZIP / Postal Code</label>
              <input value={form.postalCode} onChange={set('postalCode')} placeholder="10001" className={inp(errors.postalCode)} />
              {errors.postalCode && <p className="text-xs text-red-500 mt-1">{errors.postalCode}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Country</label>
              <input value={form.country} onChange={set('country')} placeholder="United States" className={inp(errors.country)} />
              {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country}</p>}
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} disabled={saving} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold px-5 py-2.5 rounded-xl transition-colors text-sm">
              {saving ? 'Saving...' : address ? 'Save Changes' : 'Add Address'}
            </button>
            <button onClick={() => setShowForm(false)} className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-5 py-2.5 rounded-xl transition-colors text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Address card */}
      {!showForm && (
        address === null ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
            <MapPin size={36} className="mx-auto text-slate-200 mb-3" />
            <h3 className="font-bold text-slate-900 mb-1">No address saved</h3>
            <p className="text-sm text-slate-500 mb-4">Add your address to speed up checkout</p>
            <button onClick={openAdd} className="bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-colors">Add Address</button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 max-w-md">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-indigo-100 text-indigo-600">
                <TypeIcon type={address.addressType} />
              </div>
              <span className="text-sm font-bold text-slate-900">{address.label}</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">{address.fullName}</p>
            <p className="text-xs text-slate-500 mt-0.5">{address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ''}</p>
            <p className="text-xs text-slate-500">{address.city}, {address.state} {address.postalCode}</p>
            <p className="text-xs text-slate-500">{address.country}</p>
            <p className="text-xs text-slate-500 mt-0.5">{address.phone}</p>
            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50 justify-end">
              <button onClick={openEdit} className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700 transition-colors border border-slate-200 px-2.5 py-1 rounded-lg hover:border-indigo-200">
                <Edit2 size={11} /> Edit
              </button>
              <button onClick={handleDelete} disabled={saving} className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 transition-colors border border-red-100 px-2.5 py-1 rounded-lg hover:border-red-300 disabled:opacity-60">
                <Trash2 size={11} /> Delete
              </button>
            </div>
          </div>
        )
      )}
    </ProfileLayout>
  );
}
