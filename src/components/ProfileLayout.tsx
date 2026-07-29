import { Link, useLocation } from 'wouter';
import { LayoutDashboard, ShoppingBag, Heart, MapPin, User, Lock, LogOut, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { authApi } from '@/lib/auth-api';

const NAV_LINKS = [
  { href: '/profile', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile/orders', label: 'My Orders', icon: ShoppingBag },
  { href: '/profile/addresses', label: 'Addresses', icon: MapPin },
  { href: '/profile/edit', label: 'Edit Profile', icon: User },
  { href: '/profile/change-password', label: 'Change Password', icon: Lock },
];

const MOCK_USER = { name: 'Talha', email: 'talha@gmail.com', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyyaouAt2Dquqy29oHySazKYi-utKKcCrVTM681LOixQ&s=10' };


const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001/api';


const handleLogout = async (setLocation: (loc: string) => void) => {
  try {

    console.log("hi");

  //  console.log("here",localStorage.getItem("shopzone_token"));

    // const response = await fetch(
    //   `${API_BASE_URL}/auth/logout`,
    //   {
    //     method: "POST",
    //     credentials: "include", // if using cookies
    //     headers: {
    //       "Content-Type": "application/json",
    //        Authorization: `Bearer ${localStorage.getItem("shopzone_token")}`, // if using JWT
    //     },
    //   }
    // );

    
    await authApi.logout();
localStorage.clear();


    setLocation('/login');
  } catch (error) {
    console.error(error);
  }
}
  export default function ProfileLayout({ children, title }: { children: React.ReactNode; title: string }) {
    const [location, setLocation] = useLocation();

    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-5">
            <Link href="/" className="hover:text-indigo-600">Home</Link>
            <ChevronRight size={12} />
            <Link href="/profile" className="hover:text-indigo-600">My Account</Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">{title}</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              {/* User card */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-100" />
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-slate-900 truncate">{MOCK_USER.name}</p>
                    <p className="text-xs text-slate-500 truncate">{MOCK_USER.email}</p>
                  </div>
                </div>
              </div>

              {/* Nav */}
              <nav className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                  const active = location === href;
                  return (
                    <Link key={href} href={href}>
                      <div className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-b border-slate-50 last:border-0 transition-colors cursor-pointer ${active ? 'bg-indigo-50 text-indigo-700 border-l-2 border-l-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`}>
                        <Icon size={16} className={active ? 'text-indigo-600' : 'text-slate-400'} />
                        {label}
                      </div>
                    </Link>
                  );
                })}
              <button 
                  onClick={() => handleLogout(setLocation)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 min-w-0">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
                <h1 className="text-xl font-bold text-slate-900 mb-5 pb-4 border-b border-slate-100">{title}</h1>
                {children}
              </div>
            </main>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
