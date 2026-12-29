import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Users, GraduationCap, CreditCard, Package, TrendingUp, AlertCircle, CheckCircle, Music, School } from 'lucide-react';
import { formatCurrency } from '../utils/storage';

export default function Dashboard() {
  const { user } = useAuth();
  const { students, teachers, payments, assets, reportCards, schools } = useData();

  const activeStudents = students.filter(s => s.status === 'active').length;
  const activeTeachers = teachers.filter(t => t.status === 'active').length;

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthPayments = payments.filter(p => p.month === currentMonth);
  const totalRevenue = monthPayments.reduce((s, p) => s + p.paidAmount, 0);
  const unpaidCount = monthPayments.filter(p => p.status === 'unpaid').length;

  const totalAssets = assets.length;
  const assetsGood = assets.filter(a => a.condition === 'baik').length;

  const activeSchools = schools.filter(s => s.status === 'active').length;

  const stats = [
    { label: 'Sekolah Aktif', value: activeSchools, icon: School, color: 'bg-indigo-500', lightColor: 'bg-indigo-50 text-indigo-700' },
    { label: 'Siswa Aktif', value: activeStudents, icon: Users, color: 'bg-pink-500', lightColor: 'bg-pink-50 text-pink-700' },
    { label: 'Pengajar Aktif', value: activeTeachers, icon: GraduationCap, color: 'bg-rose-500', lightColor: 'bg-rose-50 text-rose-700' },
    { label: 'Pendapatan Bulan Ini', value: formatCurrency(totalRevenue), icon: CreditCard, color: 'bg-fuchsia-500', lightColor: 'bg-fuchsia-50 text-fuchsia-700' },
    { label: 'Total Aset', value: totalAssets, icon: Package, color: 'bg-amber-500', lightColor: 'bg-amber-50 text-amber-700' },
  ];

  const recentPayments = [...payments].sort((a, b) => b.paidDate.localeCompare(a.paidDate)).slice(0, 5);


  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-2xl p-4 sm:p-6 text-white">
        <div className="flex items-center gap-3 sm:gap-4">
          <img src={import.meta.env.BASE_URL + 'logo.png'} alt="Dolce" className="w-10 h-10 sm:w-14 sm:h-14 object-contain bg-white rounded-xl p-1 sm:p-1.5 shadow flex-shrink-0" />
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold mb-1 truncate">Selamat Datang, {user?.name}!</h1>
            <p className="text-pink-200 text-xs sm:text-base">Kelola sekolah musik Dolce Music Class dengan mudah</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-3 sm:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center ${stat.lightColor}`}>
                <stat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-gray-300 hidden sm:block" />
            </div>
            <p className="text-lg sm:text-2xl font-bold text-gray-900 truncate">{stat.value}</p>
            <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-pink-500" />
            Pembayaran Terkini
          </h3>
          {recentPayments.length === 0 ? (
            <p className="text-gray-400 text-sm py-8 text-center">Belum ada data pembayaran</p>
          ) : (
            <div className="space-y-3">
              {recentPayments.map(p => {
                const student = students.find(s => s.id === p.studentId);
                return (
                  <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{student?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-400">{p.type.toUpperCase()} - {p.month}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(p.paidAmount)}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === 'paid' ? 'bg-green-100 text-green-700' : p.status === 'partial' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                        {p.status === 'paid' ? 'Lunas' : p.status === 'partial' ? 'Sebagian' : 'Belum'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Music className="w-5 h-5 text-pink-500" />
            Ringkasan
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-pink-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-pink-600" />
              <div>
                <p className="text-sm font-medium text-pink-900">Rapor Terbit</p>
                <p className="text-xs text-pink-600">{reportCards.length} rapor total</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm font-medium text-amber-900">Pembayaran Belum Lunas</p>
                <p className="text-xs text-amber-600">{unpaidCount} siswa bulan ini</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
              <Package className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-sm font-medium text-emerald-900">Aset Kondisi Baik</p>
                <p className="text-xs text-emerald-600">{assetsGood} dari {totalAssets} aset</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
