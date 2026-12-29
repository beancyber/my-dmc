import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Compensation } from '../types';
import { generateId, formatCurrency } from '../utils/storage';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const now = new Date();
const emptyComp: Omit<Compensation, 'id'> = {
  teacherId: '', schoolId: '',
  month: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`, year: now.getFullYear(),
  baseSalary: 0, totalStudents: 0, perStudentFee: 10000, bonus: 0, deductions: 0, totalAmount: 0,
  status: 'pending', notes: '',
};

export default function Compensations() {
  const { compensations, setCompensations, teachers, schools } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Compensation | null>(null);
  const [form, setForm] = useState(emptyComp);

  function openAdd() { setForm(emptyComp); setEditing(null); setModalOpen(true); }
  function openEdit(c: Compensation) { setForm(c); setEditing(c); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus data kompensasi ini?')) setCompensations(prev => prev.filter(c => c.id !== id)); }

  function recalcTotal(f: typeof form) {
    return f.baseSalary + (f.totalStudents * f.perStudentFee) + f.bonus - f.deductions;
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const data: Compensation = { ...form, id: editing?.id || generateId(), totalAmount: recalcTotal(form) };
    if (editing) {
      setCompensations(prev => prev.map(c => c.id === editing.id ? data : c));
    } else {
      setCompensations(prev => [...prev, data]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string | number) {
    setForm(prev => {
      const updated = { ...prev, [key]: val };
      updated.totalAmount = recalcTotal(updated);
      return updated;
    });
  }

  const columns = [
    { key: 'teacherId', label: 'Pengajar', render: (c: Compensation) => teachers.find(t => t.id === c.teacherId)?.name || '-' },
    { key: 'schoolId', label: 'Sekolah', render: (c: Compensation) => schools.find(s => s.id === c.schoolId)?.name || '-' },
    { key: 'month', label: 'Bulan' },
    { key: 'totalStudents', label: 'Jml Siswa' },
    { key: 'perStudentFee', label: 'Per Siswa', render: (c: Compensation) => formatCurrency(c.perStudentFee) },
    { key: 'totalAmount', label: 'Total Remunerasi', render: (c: Compensation) => <span className="font-semibold text-green-700">{formatCurrency(c.totalAmount)}</span> },
    { key: 'status', label: 'Status', render: (c: Compensation) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${c.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
        {c.status === 'paid' ? 'Dibayar' : 'Pending'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Remunerasi Sekolah</h2>
          <p className="text-sm text-gray-500">Data kompensasi/remunerasi ke sekolah</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Kompensasi</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={compensations}
          searchKeys={['month']}
          actions={(item) => {
            const c = item as Compensation;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(c)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(c.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Kompensasi' : 'Tambah Kompensasi'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pengajar</label>
            <select value={form.teacherId} onChange={e => set('teacherId', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required>
              <option value="">Pilih Pengajar</option>
              {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sekolah</label>
            <select value={form.schoolId} onChange={e => set('schoolId', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required>
              <option value="">Pilih Sekolah</option>
              {schools.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bulan</label>
            <input type="month" value={form.month} onChange={e => set('month', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gaji Pokok (Rp)</label>
            <input type="number" value={form.baseSalary} onChange={e => set('baseSalary', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Siswa</label>
              <input type="number" value={form.totalStudents} onChange={e => set('totalStudents', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fee per Siswa (Rp)</label>
              <input type="number" value={form.perStudentFee} onChange={e => set('perStudentFee', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bonus (Rp)</label>
              <input type="number" value={form.bonus} onChange={e => set('bonus', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Potongan (Rp)</label>
              <input type="number" value={form.deductions} onChange={e => set('deductions', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
          </div>
          <div className="bg-pink-50 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-600">Total Kompensasi</p>
            <p className="text-2xl font-bold text-pink-700">{formatCurrency(form.totalAmount || recalcTotal(form))}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="pending">Pending</option>
              <option value="paid">Dibayar</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700">Simpan</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
