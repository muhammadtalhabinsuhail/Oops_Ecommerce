import { useState } from 'react';
import { Link } from 'wouter';
import { Mail, ArrowLeft, CheckCircle, ShieldCheck } from 'lucide-react';
import { authApi, isApiError } from '../lib/auth-api';

export default function AdminForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email address'); return; }

    setLoading(true);
    try {
      const result = await authApi.forgotPassword(email, 'Admin');
      if (!result.success) { setError(result.message); return; }
      setSent(true);
    } catch (err) {
      setError(isApiError(err) ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl shadow-lg mb-4">
            <ShieldCheck size={28} className="text-white" />
          </div>
          <div className="flex items-baseline gap-0.5 justify-center mb-1">
            <span className="text-3xl font-extrabold text-blue-400">Shop</span>
            <span className="text-3xl font-extrabold text-white">Zone</span>
          </div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Admin Panel</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-8">
          {!sent ? (
            <>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Forgot your password?</h1>
              <p className="text-slate-500 text-sm mb-6">Enter your admin email and we'll send you a reset link.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Admin Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
                      placeholder="admin@shopzone.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${error ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-blue-500 focus:border-blue-500'}`}
                    />
                  </div>
                  {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                </div>
                <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all text-sm">
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Email Sent!</h2>
              <p className="text-slate-500 text-sm mb-6">We've sent a password reset link to <strong className="text-slate-700">{email}</strong>. Check your inbox.</p>
              <Link href="/admin/login">
                <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-all text-sm">Back to Login</button>
              </Link>
            </div>
          )}
          <Link href="/admin/login" className="flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 mt-5 transition-colors">
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
