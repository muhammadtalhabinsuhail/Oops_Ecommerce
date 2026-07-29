import { useState } from 'react';
import { Link } from 'wouter';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { authApi, isApiError } from '../lib/auth-api';

export default function ForgotPassword() {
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
      // The API always responds with a generic success message, whether or not the
      // email exists, so it never leaks which addresses have accounts.
      const result = await authApi.forgotPassword(email, 'Customer');
      if (!result.success) { setError(result.message); return; }
      setSent(true);
    } catch (err) {
      setError(isApiError(err) ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-baseline gap-0.5">
            <span className="text-3xl font-extrabold text-indigo-600">Shop</span>
            <span className="text-3xl font-extrabold text-slate-800">Zone</span>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
          {!sent ? (
            <>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Forgot your password?</h1>
              <p className="text-slate-500 text-sm mb-6">No worries! Enter your email and we'll send you a reset link.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
                      placeholder="you@example.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${error ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500'}`}
                    />
                  </div>
                  {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                </div>
                <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all text-sm">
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
              <Link href="/login">
                <button className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-all text-sm">Back to Login</button>
              </Link>
            </div>
          )}
          <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mt-5 transition-colors">
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
