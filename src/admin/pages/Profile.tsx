// import { Link } from 'wouter';
// import { Mail, Phone, MapPin, Calendar, Shield, Edit2, Lock, User } from 'lucide-react';
// import AdminLayout from '../components/AdminLayout';
// import { authApi, clearSession } from '@/pages/profile/lib/auth-api';
// import { navigate } from 'wouter/use-browser-location';

// const ADMIN = {
//   name: 'Sarah Admin',
//   firstName: 'Sarah',
//   lastName: 'Admin',
//   email: 'admin@shopzone.com',
//   phone: '+1 (555) 987-6543',
//   role: 'Store Manager',
//   department: 'Operations',
//   avatar: 'https://i.pravatar.cc/120?u=admin-sarah',
//   joined: 'Feb 12, 2023',
//   lastLogin: 'Jul 27, 2026 at 9:04 AM',
//   address: 'New York, NY, USA',
//   permissions: [
//     'View & Edit Products (no delete)',
//     'Manage Inventory',
//     'Process & Update Orders (no refunds)',
//     'View Customers & their Orders',
//     'View Categories',
//     'View Limited Reports',
//     'Receive Operational Notifications',
//   ],
// };




// export default function AdminProfile() {
//   return (
//     <AdminLayout title="My Profile">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h2 className="text-xl font-extrabold text-slate-900">My Profile</h2>
//           <p className="text-sm text-slate-500 mt-0.5">Your account information and permissions</p>
//         </div>
//         <div className="flex gap-2">
//           <Link href="/admin/profile/edit">
//             <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
//               <Edit2 size={14} /> Edit Profile
//             </button>
//           </Link>
//           <Link href="/admin/profile/change-password">
//             <button className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
//               <Lock size={14} /> Change Password
//             </button>
//           </Link>
//         </div>
//       </div>

//       <div className="grid lg:grid-cols-3 gap-5">
//         {/* Left: Avatar card */}
//         <div className="space-y-5">
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
//             <div className="relative inline-block mb-4">
//               <img src={ADMIN.avatar} alt={ADMIN.name} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-50 mx-auto" />
//               <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" title="Online" />
//             </div>
//             <h3 className="text-lg font-extrabold text-slate-900">{ADMIN.name}</h3>
//             <p className="text-sm text-blue-600 font-semibold mt-0.5">{ADMIN.role}</p>
//             <p className="text-xs text-slate-400 mt-0.5">{ADMIN.department}</p>
//             <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">
//               <Shield size={12} /> Manager
//             </div>
//           </div>

//           {/* Permissions */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <Shield size={14} className="text-blue-500" /> Your Permissions
//             </h3>
//             <div className="space-y-2.5">
//               {ADMIN.permissions.map((p, i) => (
//                 <div key={i} className="flex items-start gap-2">
//                   <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
//                   </div>
//                   <p className="text-xs text-slate-600">{p}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Right: Details */}
//         <div className="lg:col-span-2 space-y-5">
//           {/* Personal info */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
//             <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
//               <User size={14} className="text-blue-500" /> Personal Information
//             </h3>
//             <div className="grid sm:grid-cols-2 gap-5">
//               {[
//                 { label: 'First Name', value: ADMIN.firstName, icon: User },
//                 { label: 'Last Name', value: ADMIN.lastName, icon: User },
//                 { label: 'Email Address', value: ADMIN.email, icon: Mail },
//                 { label: 'Phone Number', value: ADMIN.phone, icon: Phone },
//                 { label: 'Location', value: ADMIN.address, icon: MapPin },
//                 { label: 'Member Since', value: ADMIN.joined, icon: Calendar },
//               ].map(f => (
//                 <div key={f.label} className="flex items-start gap-3">
//                   <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
//                     <f.icon size={14} className="text-blue-500" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-400 font-medium">{f.label}</p>
//                     <p className="text-sm font-semibold text-slate-900 mt-0.5">{f.value}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Account details */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
//             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <Shield size={14} className="text-blue-500" /> Account Details
//             </h3>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-slate-50">
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">Role</p>
//                   <p className="text-xs text-slate-500 mt-0.5">Your assigned access level</p>
//                 </div>
//                 <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">{ADMIN.role}</span>
//               </div>
//               <div className="flex items-center justify-between py-3 border-b border-slate-50">
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">Department</p>
//                   <p className="text-xs text-slate-500 mt-0.5">Your team assignment</p>
//                 </div>
//                 <span className="text-sm font-semibold text-slate-700">{ADMIN.department}</span>
//               </div>
//               <div className="flex items-center justify-between py-3 border-b border-slate-50">
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">Account Status</p>
//                   <p className="text-xs text-slate-500 mt-0.5">Current account state</p>
//                 </div>
//                 <span className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full border border-green-100">Active</span>
//               </div>
//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">Last Login</p>
//                   <p className="text-xs text-slate-500 mt-0.5">Most recent session</p>
//                 </div>
//                 <span className="text-sm text-slate-600 font-medium">{ADMIN.lastLogin}</span>
//               </div>
//             </div>
//           </div>

//           {/* Quick actions */}
//           <div className="grid sm:grid-cols-2 gap-4">
//             <Link href="/admin/profile/edit">
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
//                   <Edit2 size={16} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Edit Profile</p>
//                   <p className="text-xs text-slate-500">Update your info</p>
//                 </div>
//               </div>
//             </Link>
//             <Link href="/admin/profile/change-password">
//               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center flex-shrink-0">
//                   <Lock size={16} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Change Password</p>
//                   <p className="text-xs text-slate-500">Update security</p>
//                 </div>
//               </div>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }


import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Mail, Phone, Calendar, Shield, Edit2, Lock, User, Loader2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { authedRequest, ApiError } from '../../lib/auth-api';
// ⚠ adjust the two import paths above (AdminLayout, auth-api) to match your project structure.

interface AdminMe {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  role: string;          // "super_admin" | "manager"
  roleLabel: string;     // "Super Admin" | "Store Manager"
  status: string;        // "active" | "inactive"
  joined: string;
  lastLoginAt?: string | null;
  permissions: string[];
}

interface ApiEnvelope<T> {
  success: boolean;
  message?: string | null;
  data: T;
}

const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

const formatDateTime = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Never';

export default function AdminProfile() {
  const [admin, setAdmin] = useState<AdminMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    authedRequest<ApiEnvelope<AdminMe>>('/auth/admin/me', 'GET')
      .then(res => { if (!cancelled) { setAdmin(res.data); setError(null); } })
      .catch(err => { if (!cancelled) setError(err instanceof ApiError ? err.message : 'Failed to load profile.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <AdminLayout title="My Profile">
        <div className="flex items-center justify-center py-24 text-slate-400 gap-2">
          <Loader2 size={18} className="animate-spin" /> Loading profile…
        </div>
      </AdminLayout>
    );
  }

  if (error || !admin) {
    return (
      <AdminLayout title="My Profile">
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-sm">
          {error || 'No profile data available.'}
        </div>
      </AdminLayout>
    );
  }

  const avatarUrl = admin.avatarUrl || `https://i.pravatar.cc/120?u=${encodeURIComponent(admin.email)}`;
  const isActive = admin.status?.toLowerCase() === 'active';

  return (
    <AdminLayout title="My Profile">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">My Profile</h2>
          <p className="text-sm text-slate-500 mt-0.5">Your account information and permissions</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/profile/edit">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
              <Edit2 size={14} /> Edit Profile
            </button>
          </Link>
          <Link href="/admin/profile/change-password">
            <button className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
              <Lock size={14} /> Change Password
            </button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Avatar card */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <div className="relative inline-block mb-4">
              <img src={avatarUrl} alt={admin.fullName} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-50 mx-auto" />
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${isActive ? 'bg-green-500' : 'bg-slate-300'}`} title={isActive ? 'Active' : 'Inactive'} />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{admin.fullName}</h3>
            <p className="text-sm text-blue-600 font-semibold mt-0.5">{admin.roleLabel}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">
              <Shield size={12} /> {admin.roleLabel}
            </div>
          </div>

          {/* Permissions */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Shield size={14} className="text-blue-500" /> Your Permissions
            </h3>
            <div className="space-y-2.5">
              {admin.permissions.map((p, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  </div>
                  <p className="text-xs text-slate-600">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-5">
          {/* Personal info */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
              <User size={14} className="text-blue-500" /> Personal Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { label: 'First Name', value: admin.firstName, icon: User },
                { label: 'Last Name', value: admin.lastName, icon: User },
                { label: 'Email Address', value: admin.email, icon: Mail },
                { label: 'Phone Number', value: admin.phone || '—', icon: Phone },
                { label: 'Member Since', value: formatDate(admin.joined), icon: Calendar },
              ].map(f => (
                <div key={f.label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon size={14} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{f.label}</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">{f.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Account details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Shield size={14} className="text-blue-500" /> Account Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Role</p>
                  <p className="text-xs text-slate-500 mt-0.5">Your assigned access level</p>
                </div>
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">{admin.roleLabel}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Account Status</p>
                  <p className="text-xs text-slate-500 mt-0.5">Current account state</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${isActive ? 'bg-green-50 text-green-700 border-green-100' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                  {isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Last Login</p>
                  <p className="text-xs text-slate-500 mt-0.5">Most recent session</p>
                </div>
                <span className="text-sm text-slate-600 font-medium">{formatDateTime(admin.lastLoginAt)}</span>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/admin/profile/edit">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Edit2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Edit Profile</p>
                  <p className="text-xs text-slate-500">Update your info</p>
                </div>
              </div>
            </Link>
            <Link href="/admin/profile/change-password">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center flex-shrink-0">
                  <Lock size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Change Password</p>
                  <p className="text-xs text-slate-500">Update security</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}