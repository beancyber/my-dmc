import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { School } from '../types';
import { generateId } from '../utils/storage';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const schoolLevels = ['SD', 'SMP', 'SMA', 'SMK', 'TK', 'Lainnya'] as const;

const emptySchool: Omit<School, 'id'> = {
  name: '', address: '', phone: '', principal: '',
  level: 'SD', status: 'active', notes: '',
};

export default function Schools() {
  const { schools, setSchools, students } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<School | null>(null);
  const [form, setForm] = useState(emptySchool);

  function openAdd() { setForm(emptySchool); setEditing(null); setModalOpen(true); }
  function openEdit(s: School) { setForm(s); setEditing(s); setModalOpen(true); }
  function handleDelete(id: string) {
    const count = students.filter(s => s.schoolId === id).length;
    if (count > 0) { alert(`Tidak bisa hapus: masih ada ${count} siswa terdaftar di sekolah ini.`); return; }
    if (confirm('Yakin hapus sekolah ini?')) setSchools(prev => prev.filter(s => s.id !== id));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      setSchools(prev => prev.map(s => s.id === editing.id ? { ...form, id: editing.id } as School : s));
    } else {
      setSchools(prev => [...prev, { ...form, id: generateId() } as School]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string) { setForm(prev => ({ ...prev, [key]: val })); }

  const columns = [
    { key: 'name', label: 'Nama Sekolah' },
    { key: 'level', label: 'Jenjang' },
    { key: 'principal', label: 'Kepala Sekolah' },
    { key: 'phone', label: 'Telepon' },
    { key: '_students', label: 'Jumlah Siswa', render: (s: School) => students.filter(st => st.schoolId === s.id).length },
    { key: 'status', label: 'Status', render: (s: School) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {s.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Database Sekolah</h2>
          <p className="text-sm text-gray-500">{schools.length} sekolah terdaftar</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Sekolah</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={schools}
          searchKeys={['name', 'principal']}
          actions={(item) => {
            const s = item as School;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(s.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Sekolah' : 'Tambah Sekolah'} wide>
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Sekolah</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required placeholder="cth: SD Tegalrejo 1" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenjang</label>
            <select value={form.level} onChange={e => set('level', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
              {schoolLevels.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kepala Sekolah</label>
            <input value={form.principal} onChange={e => set('principal', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telepon</label>
            <input value={form.phone} onChange={e => set('phone', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
            <textarea value={form.address} onChange={e => set('address', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
            <input value={form.notes} onChange={e => set('notes', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700">Simpan</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
