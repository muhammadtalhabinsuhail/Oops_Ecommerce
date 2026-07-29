import { useEffect, useRef, useState } from 'react';
import { Camera, User, Info } from 'lucide-react';
import ProfileLayout from '@/components/ProfileLayout';
import { toast } from 'sonner';
import { authApi, resolveAssetUrl, saveSession, getStoredUser } from './lib/auth-api';
import { profileApi } from './lib/profile-api';
import { useRequireAuth } from './lib/use-require-auth';

// dob / gender / bio / newsletter / smsAlerts have no matching columns on the `User`
// table in the schema you shared, so they're kept as local-only UI state below and are
// never sent to the API. Add those columns + scaffold them to make this section real.
const LOCAL_ONLY_DEFAULTS = {
  dob: '', gender: 'prefer-not', bio: '', newsletter: true, smsAlerts: false,
};

export default function EditProfile() {
  const { ready } = useRequireAuth();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', ...LOCAL_ONLY_DEFAULTS });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [memberSince, setMemberSince] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!ready) return;
    (async () => {
      try {
        const result = await authApi.me();
        if (result.success && result.data) {
          const [firstName, ...rest] = result.data.fullName.split(' ');
          setForm(f => ({ ...f, firstName: firstName || '', lastName: rest.join(' '), email: result.data!.email, phone: result.data!.phone || '' }));
          setAvatar(resolveAssetUrl(result.data.avatarUrl) || null);
          setMemberSince(result.data.createdAt);
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Could not load your profile');
      } finally {
        setLoadingProfile(false);
      }
    })();
  }, [ready]);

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
    try {
      // Only the fields that actually exist on the User table are sent.
      const result = await profileApi.updateProfile({
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        email: form.email,
      });

      if (!result.success || !result.data) {
        toast.error(result.message || 'Could not update profile');
        return;
      }

      // Keep the cached session in sync (name/email shown elsewhere in the app).
      const stored = getStoredUser();
      const token = localStorage.getItem('shopzone_token');
      if (stored && token) saveSession(token, result.data);

      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarUploading(true);
    try {
      const result = await profileApi.uploadAvatar(file);
      if (!result.success || !result.data) {
        toast.error(result.message || 'Could not upload photo');
        return;
      }
      const resolved = resolveAssetUrl(result.data.avatarUrl) || null;
      setAvatar(resolved);
      toast.success('Profile photo updated');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not upload photo');
    } finally {
      setAvatarUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const inp = (err?: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500'}`;

  if (!ready || loadingProfile) {
    return (
      <ProfileLayout title="Edit Profile">
        <div className="animate-pulse space-y-5">
          <div className="h-32 bg-slate-100 rounded-2xl" />
          <div className="h-64 bg-slate-100 rounded-2xl" />
        </div>
      </ProfileLayout>
    );
  }

  return (
    <ProfileLayout title="Edit Profile">
      <h1 className="text-xl font-extrabold text-slate-900 mb-5">Edit Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Avatar section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4">Profile Photo</h2>
          <div className="flex items-center gap-5">
            <div className="relative flex-shrink-0">
              <img
                src={avatar || `https://i.pravatar.cc/120?u=${form.email || 'shopzone'}`}
                alt="Avatar"
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-indigo-50"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={avatarUploading}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-xl flex items-center justify-center shadow-md transition-colors"
              >
                <Camera size={14} className="text-white" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{form.firstName} {form.lastName}</p>
              {memberSince && (
                <p className="text-xs text-slate-500 mt-0.5">
                  Member since {new Date(memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              )}
              <button type="button" onClick={() => fileRef.current?.click()} disabled={avatarUploading} className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors disabled:opacity-60">
                {avatarUploading ? 'Uploading...' : 'Change Photo'}
              </button>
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
          </div>
        </div>

        {/* Fields with no backing column yet - kept local-only, clearly labeled */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-start gap-2 mb-4 bg-amber-50 border border-amber-100 rounded-xl px-3.5 py-2.5">
            <Info size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-800">
              Date of birth, gender, bio, and notification preferences aren't saved yet -
              your <code className="font-mono">User</code> table doesn't have columns for them.
              They're shown here but only "Save Changes" for name/email/phone actually persists.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 opacity-70">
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
          <div className="space-y-4 mt-4 opacity-70">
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
        </div>
      </form>
    </ProfileLayout>
  );
}
