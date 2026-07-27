import { Link } from 'wouter';
import { Mail, Phone, MapPin, Calendar, Shield, Edit2, Lock, User } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

const ADMIN = {
  name: 'Sarah Admin',
  firstName: 'Sarah',
  lastName: 'Admin',
  email: 'admin@shopzone.com',
  phone: '+1 (555) 987-6543',
  role: 'Store Manager',
  department: 'Operations',
  avatar: 'https://i.pravatar.cc/120?u=admin-sarah',
  joined: 'Feb 12, 2023',
  lastLogin: 'Jul 27, 2026 at 9:04 AM',
  address: 'New York, NY, USA',
  permissions: [
    'View & Edit Products (no delete)',
    'Manage Inventory',
    'Process & Update Orders (no refunds)',
    'View Customers & their Orders',
    'View Categories',
    'View Limited Reports',
    'Receive Operational Notifications',
  ],
};

export default function AdminProfile() {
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
              <img src={ADMIN.avatar} alt={ADMIN.name} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-50 mx-auto" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" title="Online" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{ADMIN.name}</h3>
            <p className="text-sm text-blue-600 font-semibold mt-0.5">{ADMIN.role}</p>
            <p className="text-xs text-slate-400 mt-0.5">{ADMIN.department}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">
              <Shield size={12} /> Manager
            </div>
          </div>

          {/* Permissions */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Shield size={14} className="text-blue-500" /> Your Permissions
            </h3>
            <div className="space-y-2.5">
              {ADMIN.permissions.map((p, i) => (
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
                { label: 'First Name', value: ADMIN.firstName, icon: User },
                { label: 'Last Name', value: ADMIN.lastName, icon: User },
                { label: 'Email Address', value: ADMIN.email, icon: Mail },
                { label: 'Phone Number', value: ADMIN.phone, icon: Phone },
                { label: 'Location', value: ADMIN.address, icon: MapPin },
                { label: 'Member Since', value: ADMIN.joined, icon: Calendar },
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
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100">{ADMIN.role}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Department</p>
                  <p className="text-xs text-slate-500 mt-0.5">Your team assignment</p>
                </div>
                <span className="text-sm font-semibold text-slate-700">{ADMIN.department}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Account Status</p>
                  <p className="text-xs text-slate-500 mt-0.5">Current account state</p>
                </div>
                <span className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full border border-green-100">Active</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Last Login</p>
                  <p className="text-xs text-slate-500 mt-0.5">Most recent session</p>
                </div>
                <span className="text-sm text-slate-600 font-medium">{ADMIN.lastLogin}</span>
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
