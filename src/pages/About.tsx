import { Link } from 'wouter';
import { Award, Users, Package, Star, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const STATS = [
  { icon: Users, value: '500K+', label: 'Happy Customers', color: 'text-indigo-600 bg-indigo-50' },
  { icon: Package, value: '50K+', label: 'Products Listed', color: 'text-violet-600 bg-violet-50' },
  { icon: Award, value: '200+', label: 'Trusted Brands', color: 'text-rose-600 bg-rose-50' },
  { icon: Star, value: '4.8/5', label: 'Average Rating', color: 'text-amber-600 bg-amber-50' },
];

const TEAM = [
  { name: 'Sarah Johnson', role: 'CEO & Co-Founder', avatar: 'https://i.pravatar.cc/120?u=sarah-ceo', bio: 'Former Amazon executive with 15 years of e-commerce experience.' },
  { name: 'Marcus Chen', role: 'CTO & Co-Founder', avatar: 'https://i.pravatar.cc/120?u=marcus-cto', bio: 'Ex-Google engineer passionate about building scalable platforms.' },
  { name: 'Priya Sharma', role: 'Head of Operations', avatar: 'https://i.pravatar.cc/120?u=priya-ops', bio: 'Logistics expert ensuring every order arrives on time and in perfect condition.' },
  { name: 'James Rivera', role: 'Head of Customer Success', avatar: 'https://i.pravatar.cc/120?u=james-cs', bio: 'Customer obsessed leader with a mission to make every shopping experience memorable.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
            Shopping Made<br />Simple & Joyful
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            ShopZone was founded in 2019 with one simple mission: to make quality products accessible to everyone, everywhere, at prices that make sense.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {STATS.map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
              <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mx-auto mb-3`}>
                <s.icon size={22} />
              </div>
              <p className="text-3xl font-extrabold text-slate-900 mb-1">{s.value}</p>
              <p className="text-sm text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
          <div>
            <p className="text-indigo-600 text-sm font-bold uppercase tracking-widest mb-2">Our Mission</p>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4 leading-tight">Connecting People With Products They Love</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              We believe shopping should be a pleasure, not a chore. That's why we've built a platform that combines the widest product selection with the easiest shopping experience — so you can find exactly what you need, faster.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              From everyday essentials to the latest electronics, from fashion trends to home improvement — ShopZone has it all. And with our seller network spanning 40+ countries, we're bringing the world's best products right to your doorstep.
            </p>
            <Link href="/products">
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm">
                Start Shopping <ArrowRight size={15} />
              </button>
            </Link>
          </div>
          <div className="rounded-3xl overflow-hidden aspect-video bg-slate-100">
            <img src="https://picsum.photos/seed/about-team/800/450" alt="Our team" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <p className="text-indigo-600 text-sm font-bold uppercase tracking-widest mb-2">What Drives Us</p>
            <h2 className="text-3xl font-extrabold text-slate-900">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { title: 'Customer First', desc: 'Every decision we make starts with one question: is this good for our customers? Your satisfaction is our north star.', icon: '&#127775;' },
              { title: 'Radical Transparency', desc: 'Clear pricing, honest reviews, no hidden fees. We believe trust is the foundation of every great relationship.', icon: '&#128509;' },
              { title: 'Fast & Reliable', desc: 'We obsess over delivery speed and order accuracy. When we promise something, we deliver it — on time, every time.', icon: '&#9889;' },
            ].map(v => (
              <div key={v.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
                <div className="text-4xl mb-3" dangerouslySetInnerHTML={{ __html: v.icon }} />
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-10">
          <div className="text-center mb-8">
            <p className="text-indigo-600 text-sm font-bold uppercase tracking-widest mb-2">The People Behind ShopZone</p>
            <h2 className="text-3xl font-extrabold text-slate-900">Meet Our Leadership Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map(m => (
              <div key={m.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
                <img src={m.avatar} alt={m.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-3 ring-4 ring-indigo-50" />
                <h3 className="font-bold text-slate-900 mb-0.5">{m.name}</h3>
                <p className="text-xs text-indigo-600 font-semibold mb-2">{m.role}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-3">Ready to Start Shopping?</h2>
          <p className="text-white/80 mb-6 text-sm">Join over 500,000 customers who trust ShopZone for their everyday needs.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/products"><button className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-all text-sm">Browse Products</button></Link>
            <Link href="/register"><button className="border-2 border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-all text-sm">Create Account</button></Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
