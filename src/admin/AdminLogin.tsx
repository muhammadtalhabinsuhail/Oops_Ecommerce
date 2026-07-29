import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, Mail, Lock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { authApi, saveSession, isApiError } from '../lib/auth-api';

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // Hits /auth/admin/login specifically - a row that only exists in the
      // customer Users table can never succeed here, even with correct credentials.
      const result = await authApi.loginAdmin({ email: form.email, password: form.password });
      if (!result.success || !result.token || !result.data) {
        toast.error(result.message || 'Invalid email or password');
        return;
      }
      saveSession(result.token, result.data);
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } catch (err) {
      toast.error(isApiError(err) ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${errors[field] ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl shadow-lg mb-4">
            <ShieldCheck size={28} className="text-white" />
          </div>
          <div className="flex items-baseline gap-0.5 justify-center mb-1">
            <span className="text-3xl font-extrabold text-blue-400">Shop</span>
            <span className="text-3xl font-extrabold text-white">Zone</span>
          </div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Admin Panel</p>
          <h1 className="text-xl font-bold text-white mt-3">Sign in to continue</h1>
          <p className="text-slate-400 text-sm mt-1">Restricted to authorized personnel only</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Admin Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })); }}
                  placeholder="admin@shopzone.com"
                  className={inputClass('email')}
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <Link href="/admin/forgot-password" className="text-xs text-blue-600 hover:text-blue-800 font-medium">Forgot Password?</Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: '' })); }}
                  placeholder="••••••••"
                  className={`${inputClass('password')} pr-10`}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1.5">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98] text-sm"
            >
              {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-5">
            Not an admin?{' '}
            <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">Return to Store</Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-500 mt-5">
          Protected by ShopZone Admin Security · 256-bit SSL
        </p>
      </div>
    </div>
  );
}
