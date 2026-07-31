import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, Eye, EyeOff, Lock, Shield, CheckCircle2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';
import { authedRequest, ApiError } from '../../lib/auth-api';
// ⚠ adjust the two import paths above (AdminLayout, auth-api) to match your project structure.

interface ApiEnvelope<T> { success: boolean; message?: string | null; data: T }

function getStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score <= 3) return { score, label: 'Fair', color: 'bg-amber-500' };
  if (score === 4) return { score, label: 'Good', color: 'bg-blue-500' };
  return { score, label: 'Strong', color: 'bg-green-500' };
}

const REQUIREMENTS = [
  { label: 'At least 8 characters', test: (pw: string) => pw.length >= 8 },
  { label: 'At least one uppercase letter', test: (pw: string) => /[A-Z]/.test(pw) },
  { label: 'At least one number', test: (pw: string) => /[0-9]/.test(pw) },
  { label: 'At least one special character', test: (pw: string) => /[^A-Za-z0-9]/.test(pw) },
];

export default function AdminChangePassword() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ current: '', newPw: '', confirm: '' });
  const [show, setShow] = useState({ current: false, newPw: false, confirm: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = getStrength(form.newPw);

  const toggle = (k: keyof typeof show) => setShow(s => ({ ...s, [k]: !s[k] }));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.current) e.current = 'Current password is required';
    if (!form.newPw) e.newPw = 'New password is required';
    else if (form.newPw.length < 8) e.newPw = 'Password must be at least 8 characters';
    else if (form.newPw === form.current) e.newPw = 'New password must differ from current';
    if (!form.confirm) e.confirm = 'Please confirm your new password';
    else if (form.confirm !== form.newPw) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSuccess(false);
    try {
      await authedRequest<ApiEnvelope<null>>('/auth/admin/change-password', 'POST', {
        currentPassword: form.current,
        newPassword: form.newPw,
        confirmPassword: form.confirm,
      });
      setSuccess(true);
      setForm({ current: '', newPw: '', confirm: '' });
      toast.success('Password updated successfully!');
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to update password.';
      // Surface backend validation (e.g. "Current password is incorrect") on the right field.
      if (message.toLowerCase().includes('current password')) {
        setErrors(er => ({ ...er, current: message }));
      } else {
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const inputWrapper = (err?: string) =>
    `flex items-center border rounded-xl overflow-hidden transition-all ${err ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200'}`;

  return (
    <AdminLayout title="Change Password">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/profile">
          <button className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Change Password</h2>
          <p className="text-sm text-slate-500 mt-0.5">Keep your admin account secure</p>
        </div>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-5 flex items-center gap-3">
          <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-green-800">Password changed successfully!</p>
            <p className="text-xs text-green-600 mt-0.5">Your account is now secured with your new password.</p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <div className="flex items-center gap-2 mb-1">
              <Lock size={16} className="text-blue-500" />
              <h3 className="text-base font-bold text-slate-900">Update Password</h3>
            </div>
            <p className="text-sm text-slate-500 -mt-2">Choose a strong, unique password for your admin account.</p>

            {/* Current Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Current Password</label>
              <div className={inputWrapper(errors.current)}>
                <Lock size={14} className="ml-3.5 text-slate-400 flex-shrink-0" />
                <input
                  type={show.current ? 'text' : 'password'}
                  value={form.current}
                  onChange={e => { set('current')(e); setErrors(er => ({ ...er, current: '' })); }}
                  placeholder="Enter current password"
                  className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none"
                />
                <button type="button" onClick={() => toggle('current')} className="px-3 text-slate-400 hover:text-slate-600 transition-colors">
                  {show.current ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.current && <p className="text-xs text-red-500 mt-1">{errors.current}</p>}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">New Password</label>
              <div className={inputWrapper(errors.newPw)}>
                <Lock size={14} className="ml-3.5 text-slate-400 flex-shrink-0" />
                <input
                  type={show.newPw ? 'text' : 'password'}
                  value={form.newPw}
                  onChange={set('newPw')}
                  placeholder="Enter new password"
                  className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none"
                />
                <button type="button" onClick={() => toggle('newPw')} className="px-3 text-slate-400 hover:text-slate-600 transition-colors">
                  {show.newPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.newPw && <p className="text-xs text-red-500 mt-1">{errors.newPw}</p>}

              {form.newPw && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i <= strength.score ? strength.color : 'bg-slate-100'}`} />
                    ))}
                  </div>
                  <p className={`text-xs font-semibold ${strength.score <= 1 ? 'text-red-500' : strength.score <= 3 ? 'text-amber-500' : strength.score === 4 ? 'text-blue-600' : 'text-green-600'}`}>
                    {strength.label}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Confirm New Password</label>
              <div className={inputWrapper(errors.confirm)}>
                <Lock size={14} className="ml-3.5 text-slate-400 flex-shrink-0" />
                <input
                  type={show.confirm ? 'text' : 'password'}
                  value={form.confirm}
                  onChange={set('confirm')}
                  placeholder="Re-enter new password"
                  className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none"
                />
                <button type="button" onClick={() => toggle('confirm')} className="px-3 text-slate-400 hover:text-slate-600 transition-colors">
                  {show.confirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
              {!errors.confirm && form.confirm && form.confirm === form.newPw && (
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1"><CheckCircle2 size={11} /> Passwords match</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Tips */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Shield size={14} className="text-blue-500" /> Requirements
            </h3>
            <div className="space-y-2">
              {REQUIREMENTS.map(r => {
                const met = r.test(form.newPw);
                return (
                  <div key={r.label} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${form.newPw ? (met ? 'bg-green-500' : 'bg-slate-200') : 'bg-slate-100'}`}>
                      {met && form.newPw && <CheckCircle2 size={10} className="text-white" />}
                    </div>
                    <p className={`text-xs ${form.newPw ? (met ? 'text-green-700 font-medium' : 'text-slate-400') : 'text-slate-500'}`}>{r.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
            <h3 className="text-sm font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Shield size={13} /> Admin Security
            </h3>
            <ul className="space-y-1.5 text-xs text-blue-700">
              <li>• Use a unique password not used elsewhere</li>
              <li>• Never share admin credentials with anyone</li>
              <li>• Password must be at least 8 characters</li>
              <li>• Include uppercase, numbers, and symbols</li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}