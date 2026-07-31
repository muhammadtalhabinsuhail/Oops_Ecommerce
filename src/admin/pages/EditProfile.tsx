import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, User, Save, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { authedRequest, ApiError } from '../../lib/auth-api';
// ⚠ adjust the two import paths above (AdminLayout, auth-api) to match your project structure.

interface AdminMe {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  roleLabel: string;
}
interface ApiEnvelope<T> { success: boolean; message?: string | null; data: T }

const EMPTY_FORM = { firstName: '', lastName: '', email: '', phone: '', avatarUrl: '' };

export default function AdminEditProfile() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState(EMPTY_FORM);
  const [roleLabel, setRoleLabel] = useState('Store Manager');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Fetch the real logged-in admin's data to prefill the form.
  useEffect(() => {
    let cancelled = false;
    authedRequest<ApiEnvelope<AdminMe>>('/auth/admin/me', 'GET')
      .then(res => {
        if (cancelled) return;
        const a = res.data;
        setForm({
          firstName: a.firstName || '',
          lastName: a.lastName || '',
          email: a.email || '',
          phone: a.phone || '',
          avatarUrl: a.avatarUrl || '',
        });
        setRoleLabel(a.roleLabel || 'Store Manager');
      })
      .catch(err => { if (!cancelled) setLoadError(err instanceof ApiError ? err.message : 'Failed to load profile.'); })
      .finally(() => { if (!cancelled) setLoadingProfile(false); });
    return () => { cancelled = true; };
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await authedRequest<ApiEnvelope<AdminMe>>('/auth/admin/update-profile', 'PUT', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        avatarUrl: form.avatarUrl.trim() || null,
      });
      toast.success('Profile updated successfully!');
      navigate('/admin/profile');
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

  const previewAvatar = form.avatarUrl || `https://i.pravatar.cc/120?u=${encodeURIComponent(form.email || 'admin')}`;

  if (loadingProfile) {
    return (
      <AdminLayout title="Edit Profile">
        <div className="flex items-center justify-center py-24 text-slate-400 gap-2">
          <Loader2 size={18} className="animate-spin" /> Loading profile…
        </div>
      </AdminLayout>
    );
  }

  if (loadError) {
    return (
      <AdminLayout title="Edit Profile">
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-sm">{loadError}</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Edit Profile">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/profile">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Edit Profile</h2>
          <p className="text-sm text-slate-500 mt-0.5">Update your personal information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Avatar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-sm font-bold text-slate-900 mb-4">Profile Photo</h3>
          <div className="flex items-center gap-5">
            <img src={previewAvatar} alt="Avatar" className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-50 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900">{form.firstName} {form.lastName}</p>
              <p className="text-xs text-blue-600 font-medium mt-0.5">{roleLabel}</p>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 mt-3">Avatar Image URL</label>
              <input value={form.avatarUrl} onChange={set('avatarUrl')} placeholder="https://example.com/avatar.jpg" className={inp()} />
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <User size={14} className="text-blue-500" /> Personal Information
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">First Name <span className="text-red-500">*</span></label>
              <input value={form.firstName} onChange={set('firstName')} className={inp(errors.firstName)} />
              {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Last Name <span className="text-red-500">*</span></label>
              <input value={form.lastName} onChange={set('lastName')} className={inp(errors.lastName)} />
              {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address <span className="text-red-500">*</span></label>
              <input type="email" value={form.email} onChange={set('email')} className={inp(errors.email)} />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone Number</label>
              <input type="tel" value={form.phone} onChange={set('phone')} className={inp()} />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm"
          >
            <Save size={14} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <Link href="/admin/profile">
            <button type="button" className="text-slate-500 hover:text-slate-700 font-medium px-4 py-3 transition-all text-sm">
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}