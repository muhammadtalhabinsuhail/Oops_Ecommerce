import { useState, useRef } from 'react';
import { Camera, User } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { toast } from 'sonner';

const INIT = {
  firstName: 'Alex', lastName: 'Johnson', email: 'alex.johnson@example.com',
  phone: '+1 (555) 234-5678', dob: '1990-05-15', gender: 'male',
  bio: 'Tech enthusiast, avid reader, and coffee lover. I shop for the best deals on ShopZone!',
  newsletter: true, smsAlerts: false,
};

export default function EditProfile() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/120?u=alex-shop');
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
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    toast.success('Profile updated successfully!');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setAvatar(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500'}`;

  return (
    <ProfileLayout title="Edit Profile">
      <h1 className="text-xl font-extrabold text-slate-900 mb-5">Edit Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Avatar section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4">Profile Photo</h2>
          <div className="flex items-center gap-5">
            <div className="relative flex-shrink-0">
              <img src={avatar} alt="Avatar" className="w-24 h-24 rounded-2xl object-cover ring-4 ring-indigo-50" />
              <button type="button" onClick={() => fileRef.current?.click()} className="absolute -bottom-1 -right-1 w-8 h-8 bg-indigo-600 hover:bg-indigo-700 rounded-xl flex items-center justify-center shadow-md transition-colors">
                <Camera size={14} className="text-white" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{form.firstName} {form.lastName}</p>
              <p className="text-xs text-slate-500 mt-0.5">Gold Member since Jan 2023</p>
              <button type="button" onClick={() => fileRef.current?.click()} className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">Change Photo</button>
            </div>
          </div>
        </div>

        {/* Personal info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><User size={14} className="text-indigo-500" /> Personal Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">First Name</label>
              <input value={form.firstName} onChange={set('firstName')} className={inp(errors.firstName)} />
              {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Last Name</label>
              <input value={form.lastName} onChange={set('lastName')} className={inp(errors.lastName)} />
              {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={set('email')} className={inp(errors.email)} />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone Number</label>
              <input type="tel" value={form.phone} onChange={set('phone')} className={inp()} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Date of Birth</label>
              <input type="date" value={form.dob} onChange={set('dob')} className={inp()} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Gender</label>
              <select value={form.gender} onChange={set('gender')} className={inp()}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not">Prefer not to say</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Bio <span className="text-slate-400">(optional)</span></label>
              <textarea value={form.bio} onChange={set('bio')} rows={3} className={`${inp()} resize-none`} placeholder="Tell us a bit about yourself..." />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { key: 'newsletter', label: 'Email Newsletter', desc: 'Receive deals, new arrivals, and exclusive offers via email' },
              { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Get order updates and delivery notifications via SMS' },
            ].map(n => (
              <label key={n.key} className="flex items-start gap-3 cursor-pointer">
                <div className="relative mt-0.5">
                  <input type="checkbox" checked={form[n.key as keyof typeof form] as boolean} onChange={set(n.key)} className="sr-only peer" />
                  <div className="w-9 h-5 bg-slate-200 peer-checked:bg-indigo-600 rounded-full transition-colors" />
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
          <button type="submit" disabled={loading} className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-sm text-sm">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" onClick={() => { setForm(INIT); setErrors({}); }} className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-6 py-3 rounded-xl transition-all text-sm">
            Reset
          </button>
        </div>
      </form>
    </ProfileLayout>
  );
}
