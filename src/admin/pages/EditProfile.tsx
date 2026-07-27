import { useState, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, Camera, User, Save } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';

const INIT = {
  firstName: 'Sarah',
  lastName: 'Admin',
  email: 'admin@shopzone.com',
  phone: '+1 (555) 987-6543',
  department: 'Operations',
  location: 'New York, NY, USA',
  bio: 'Store manager at ShopZone. Responsible for day-to-day operations, inventory, and order management.',
  emailNotifications: true,
  smsAlerts: false,
};

export default function AdminEditProfile() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/120?u=admin-sarah');
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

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
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    toast.success('Profile updated successfully!');
    navigate('/admin/profile');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setAvatar(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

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
            <div className="relative flex-shrink-0">
              <img src={avatar} alt="Avatar" className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-50" />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center shadow-md transition-colors"
              >
                <Camera size={13} className="text-white" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{form.firstName} {form.lastName}</p>
              <p className="text-xs text-blue-600 font-medium mt-0.5">Store Manager</p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
              >
                Change Photo
              </button>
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
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Department</label>
              <input value={form.department} onChange={set('department')} className={inp()} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Location</label>
              <input value={form.location} onChange={set('location')} className={inp()} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Bio <span className="text-slate-400 font-normal">(optional)</span></label>
              <textarea value={form.bio} onChange={set('bio')} rows={3} className={`${inp()} resize-none`} placeholder="Brief description..." />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-sm font-bold text-slate-900 mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive order alerts, low-stock warnings, and operational updates by email' },
              { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Get urgent alerts and critical notifications via SMS' },
            ].map(n => (
              <label key={n.key} className="flex items-start gap-3 cursor-pointer">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    checked={form[n.key as keyof typeof form] as boolean}
                    onChange={set(n.key)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-checked:bg-blue-600 rounded-full transition-colors" />
                  <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4 shadow-sm" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{n.label}</p>
                  <p className="text-xs text-slate-500">{n.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm"
          >
            <Save size={14} />
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => setForm(INIT)}
            className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-6 py-3 rounded-xl transition-all text-sm"
          >
            Reset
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
