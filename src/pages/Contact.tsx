import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    setErrors(er => ({ ...er, [k]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
  };

  const inp = (err?: string) =>
    `w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${err ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-slate-200 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500'}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 py-12 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
          <MessageSquare size={26} className="text-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-2">Get in Touch</h1>
        <p className="text-white/80 text-base">We're here to help. Send us a message and we'll respond within 24 hours.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Our Address', lines: ['123 Commerce Street', 'New York, NY 10001', 'United States'], color: 'bg-indigo-50 text-indigo-600' },
              { icon: Phone, title: 'Phone Support', lines: ['+1 (800) 123-4567', 'Mon–Fri: 9AM–6PM EST', 'Sat: 10AM–4PM EST'], color: 'bg-green-50 text-green-600' },
              { icon: Mail, title: 'Email Us', lines: ['support@shopzone.com', 'business@shopzone.com', 'press@shopzone.com'], color: 'bg-rose-50 text-rose-600' },
              { icon: Clock, title: 'Business Hours', lines: ['Monday – Friday: 9AM – 6PM', 'Saturday: 10AM – 4PM', 'Sunday: Closed'], color: 'bg-amber-50 text-amber-600' },
            ].map(info => (
              <div key={info.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex gap-4">
                <div className={`w-10 h-10 rounded-xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                  <info.icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">{info.title}</h3>
                  {info.lines.map(l => <p key={l} className="text-xs text-slate-500 leading-relaxed">{l}</p>)}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
            {!sent ? (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Send Us a Message</h2>
                <p className="text-sm text-slate-500 mb-6">Fill out the form below and we'll get back to you as soon as possible.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
                      <input value={form.name} onChange={set('name')} placeholder="John Doe" className={inp(errors.name)} />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
                      <input type="email" value={form.email} onChange={set('email')} placeholder="john@example.com" className={inp(errors.email)} />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Subject</label>
                    <select value={form.subject} onChange={set('subject')} className={inp(errors.subject)}>
                      <option value="">Select a subject...</option>
                      <option>Order Issue</option>
                      <option>Return & Refund</option>
                      <option>Product Inquiry</option>
                      <option>Technical Support</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                    {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Message</label>
                    <textarea
                      value={form.message} onChange={set('message')} rows={5}
                      placeholder="Please describe your inquiry in detail..."
                      className={`${inp(errors.message)} resize-none`}
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                    <p className="text-xs text-slate-400 mt-1 text-right">{form.message.length} characters</p>
                  </div>
                  <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm">
                    <Send size={16} /> {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Send size={28} className="text-green-500" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                <p className="text-slate-500 text-sm mb-6">Thank you for reaching out. Our team will respond within 24 business hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all text-sm">Send Another Message</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
