import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  LayoutDashboard, Users, GraduationCap, FileText, CreditCard,
  Wallet, Package, Award, Settings, LogOut, Menu, X, School
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'pengajar'] },
  { path: '/sekolah', label: 'Database Sekolah', icon: School, roles: ['admin'] },
  { path: '/siswa', label: 'Data Siswa', icon: Users, roles: ['admin', 'pengajar'] },
  { path: '/pengajar', label: 'Data Pengajar', icon: GraduationCap, roles: ['admin'] },
  { path: '/rapor', label: 'Rapor', icon: FileText, roles: ['admin', 'pengajar'] },
  { path: '/pembayaran', label: 'Pembayaran', icon: CreditCard, roles: ['admin'] },
  { path: '/spp', label: 'Format SPP', icon: Wallet, roles: ['admin'] },
  { path: '/kompensasi', label: 'Remunerasi Sekolah', icon: Wallet, roles: ['admin'] },
  { path: '/aset', label: 'Aset Alat Musik', icon: Package, roles: ['admin', 'pengajar'] },
  { path: '/sertifikat', label: 'Sertifikat', icon: Award, roles: ['admin'] },
  { path: '/pengguna', label: 'Kelola Pengguna', icon: Settings, roles: ['admin'] },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = navItems.filter(n => user && n.roles.includes(user.role));

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gradient-to-b from-rose-900 to-rose-800 text-white transform transition-transform lg:translate-x-0 flex flex-col h-screen lg:h-auto ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-rose-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <img src={import.meta.env.BASE_URL + 'logo.png'} alt="Dolce Music Class" className="w-10 h-10 object-contain bg-white rounded-xl p-1" />
            <div>
              <h1 className="font-bold text-lg leading-tight">My DolceMusicClass</h1>
              <p className="text-rose-300 text-xs">Management System</p>
            </div>
          </div>
        </div>

        <nav className="p-3 flex-1 overflow-y-auto min-h-0">
          {filtered.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg mb-1 text-sm transition-all ${active ? 'bg-white/20 text-white font-semibold' : 'text-rose-200 hover:bg-white/10 hover:text-white'}`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-rose-700 flex-shrink-0">
          <div className="px-4 py-2 text-xs text-rose-300 mb-2">
            <p className="font-medium text-white">{user?.name}</p>
            <p className="capitalize">{user?.role === 'admin' ? 'Administrator' : 'Pengajar'}</p>
          </div>
          <button onClick={logout} className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-rose-200 hover:bg-white/10 hover:text-white w-full transition-all">
            <LogOut className="w-5 h-5" />
            Keluar
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white shadow-sm border-b px-4 py-3 flex items-center gap-4 lg:px-6">
          <button className="lg:hidden p-1" onClick={() => setSidebarOpen(true)}>
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <h2 className="text-lg font-semibold text-gray-800">
            {filtered.find(n => n.path === location.pathname)?.label || 'My DolceMusicClass'}
          </h2>
        </header>
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
