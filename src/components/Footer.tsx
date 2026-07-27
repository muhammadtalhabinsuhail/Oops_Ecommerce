import { Link } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Subscribed! Check your inbox for your 10% discount code.');
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-baseline gap-0.5 mb-3">
              <span className="text-2xl font-extrabold text-indigo-400">Shop</span>
              <span className="text-2xl font-extrabold text-white">Zone</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Your one-stop destination for all things great. Quality products, unbeatable prices, and fast delivery.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} className="text-indigo-400 flex-shrink-0" />
                <span>123 Commerce St, NY 10001, USA</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone size={14} className="text-indigo-400" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail size={14} className="text-indigo-400" />
                <span>support@shopzone.com</span>
              </div>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Customer Service</h3>
            <ul className="space-y-2.5">
              {[
                ['My Account', '/profile'],
                ['Track My Order', '/profile/orders'],
                ['Returns & Exchanges', '/contact'],
                ['Shipping Info', '/contact'],
                ['Help Center', '/contact'],
                ['Contact Us', '/contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Shop By Category</h3>
            <ul className="space-y-2.5">
              {[
                ['Electronics', 'electronics'],
                ['Fashion', 'fashion'],
                ['Home & Kitchen', 'home-kitchen'],
                ['Sports', 'sports'],
                ['Books', 'books'],
                ['Beauty', 'beauty'],
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link href={`/category/${slug}`} className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Newsletter</h3>
            <p className="text-sm text-slate-400 mb-4">Subscribe and get <strong className="text-indigo-400">10% off</strong> your first order plus exclusive deals.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors">
                <Send size={16} />
              </button>
            </form>
            {/* Social links */}
            <div className="flex gap-3 mt-5">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'Youtube' },
              ].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">© 2024 ShopZone. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">VISA</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">Mastercard</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">PayPal</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
