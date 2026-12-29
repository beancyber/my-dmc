import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Teacher } from '../types';
import { generateId } from '../utils/storage';
import { instrumentList } from '../data/seed';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const emptyTeacher: Omit<Teacher, 'id'> = {
  nip: '', name: '', birthDate: '', gender: 'L', address: '', phone: '', email: '',
  instruments: [], joinDate: new Date().toISOString().split('T')[0], status: 'active',
};

export default function Teachers() {
  const { teachers, setTeachers } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Teacher | null>(null);
  const [form, setForm] = useState(emptyTeacher);

  function openAdd() { setForm(emptyTeacher); setEditing(null); setModalOpen(true); }
  function openEdit(t: Teacher) { setForm(t); setEditing(t); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus pengajar ini?')) setTeachers(prev => prev.filter(t => t.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      setTeachers(prev => prev.map(t => t.id === editing.id ? { ...form, id: editing.id } as Teacher : t));
    } else {
      setTeachers(prev => [...prev, { ...form, id: generateId() } as Teacher]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string) { setForm(prev => ({ ...prev, [key]: val })); }

  const columns = [
    { key: 'nip', label: 'NIP' },
    { key: 'name', label: 'Nama' },
    { key: 'instruments', label: 'Instrumen', render: (t: Teacher) => (t.instruments || []).join(', ') || '-' },
    { key: 'phone', label: 'Telepon' },
    { key: 'email', label: 'Email' },
    { key: 'status', label: 'Status', render: (t: Teacher) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {t.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Data Pengajar</h2>
          <p className="text-sm text-gray-500">{teachers.length} pengajar terdaftar</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Pengajar</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={teachers}
          searchKeys={['name', 'nip']}
          actions={(item) => {
            const t = item as Teacher;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(t)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(t.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Pengajar' : 'Tambah Pengajar'} wide>
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIP</label>
            <input value={form.nip} onChange={e => set('nip', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
            <input type="date" value={form.birthDate} onChange={e => set('birthDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
            <select value={form.gender} onChange={e => set('gender', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telepon</label>
            <input value={form.phone} onChange={e => set('phone', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
            <textarea value={form.address} onChange={e => set('address', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Instrumen <span className="text-gray-400 font-normal">(bisa pilih lebih dari 1)</span></label>
            <div className="flex flex-wrap gap-2 p-3 border rounded-lg">
              {instrumentList.map(i => (
                <label key={i} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm cursor-pointer border transition-all ${
                  (form.instruments || []).includes(i) ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-gray-600 border-gray-300 hover:border-pink-400'
                }`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={(form.instruments || []).includes(i)}
                    onChange={e => {
                      const current = form.instruments || [];
                      setForm(prev => ({
                        ...prev,
                        instruments: e.target.checked ? [...current, i] : current.filter(x => x !== i)
                      }));
                    }}
                  />
                  {i}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Bergabung</label>
            <input type="date" value={form.joinDate} onChange={e => set('joinDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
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
