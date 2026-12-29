import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Student } from '../types';
import { generateId } from '../utils/storage';
import { instrumentList, levelList } from '../data/seed';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, Download, Search, Filter } from 'lucide-react';

const emptyStudent: Omit<Student, 'id'> = {
  nis: '', name: '', birthDate: '', birthPlace: '', gender: 'L', kelas: '',
  address: '', phone: '', parentName: '', parentPhone: '',
  instruments: [], level: 'Dasar', schoolId: '',
  enrollDate: new Date().toISOString().split('T')[0],
  status: 'active',
};

export default function Students() {
  const { students, setStudents, schools } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState(emptyStudent);
  const [searchName, setSearchName] = useState('');
  const [filterSchool, setFilterSchool] = useState('');
  const [filterInstrument, setFilterInstrument] = useState('');

  const filteredStudents = students.filter(s => {
    if (searchName && !s.name.toLowerCase().includes(searchName.toLowerCase())) return false;
    if (filterSchool && s.schoolId !== filterSchool) return false;
    if (filterInstrument && !(s.instruments || []).includes(filterInstrument)) return false;
    return true;
  });

  const usedInstruments = [...new Set(students.flatMap(s => s.instruments || []))].sort();

  function openAdd() { setForm(emptyStudent); setEditing(null); setModalOpen(true); }
  function openEdit(s: Student) { setForm(s); setEditing(s); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus siswa ini?')) setStudents(prev => prev.filter(s => s.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      setStudents(prev => prev.map(s => s.id === editing.id ? { ...form, id: editing.id } as Student : s));
    } else {
      setStudents(prev => [...prev, { ...form, id: generateId() } as Student]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string) { setForm(prev => ({ ...prev, [key]: val })); }

  function exportCSV() {
    const headers = ['NIS','Nama','Kelas','Sekolah','Tempat Lahir','Tanggal Lahir','Gender','Instrumen','Level','Wali Murid','No. HP Wali','Status'];
    const rows = students.map(s => {
      const sch = schools.find(sc => sc.id === s.schoolId);
      return [s.nis, s.name, s.kelas, sch?.name || '-', s.birthPlace, s.birthDate, s.gender, (s.instruments || []).join('; '), s.level, s.parentName, s.parentPhone, s.status];
    });
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'data_siswa.csv'; a.click();
  }

  const columns = [
    { key: 'nis', label: 'NIS' },
    { key: 'name', label: 'Nama' },
    { key: 'kelas', label: 'Kelas' },
    { key: 'instruments', label: 'Instrumen', render: (s: Student) => (s.instruments || []).join(', ') || '-' },
    { key: 'schoolId', label: 'Sekolah', render: (s: Student) => schools.find(sc => sc.id === s.schoolId)?.name || '-' },
    { key: 'parentName', label: 'Wali Murid' },
    { key: 'status', label: 'Status', render: (s: Student) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {s.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Data Siswa</h2>
          <p className="text-xs sm:text-sm text-gray-500">{students.length} siswa terdaftar</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm hover:bg-gray-50"><Download className="w-4 h-4" /> Export</button>
          <button onClick={openAdd} className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-pink-600 text-white rounded-lg text-xs sm:text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchName}
              onChange={e => setSearchName(e.target.value)}
              placeholder="Cari nama siswa..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterSchool}
              onChange={e => setFilterSchool(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none appearance-none bg-white"
            >
              <option value="">Semua Sekolah</option>
              {schools.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterInstrument}
              onChange={e => setFilterInstrument(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none appearance-none bg-white"
            >
              <option value="">Semua Instrumen</option>
              {usedInstruments.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          {(searchName || filterSchool || filterInstrument) && (
            <button
              onClick={() => { setSearchName(''); setFilterSchool(''); setFilterInstrument(''); }}
              className="px-3 py-2 text-sm text-pink-600 hover:bg-pink-50 rounded-lg border border-pink-200"
            >
              Reset
            </button>
          )}
        </div>
        {(searchName || filterSchool || filterInstrument) && (
          <p className="text-xs text-gray-500 mb-3">Menampilkan {filteredStudents.length} dari {students.length} siswa</p>
        )}
        <DataTable
          columns={columns}
          data={filteredStudents}
          actions={(item) => {
            const s = item as Student;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(s.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Siswa' : 'Tambah Siswa'} wide>
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIS</label>
            <input value={form.nis} onChange={e => set('nis', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tempat Lahir</label>
            <input value={form.birthPlace} onChange={e => set('birthPlace', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
            <input type="date" value={form.birthDate} onChange={e => set('birthDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
            <input value={form.kelas} onChange={e => set('kelas', e.target.value)} placeholder="cth: 3A" className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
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
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
            <textarea value={form.address} onChange={e => set('address', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Orang Tua</label>
            <input value={form.parentName} onChange={e => set('parentName', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telepon Orang Tua</label>
            <input value={form.parentPhone} onChange={e => set('parentPhone', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
            <select value={form.level} onChange={e => set('level', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
              {levelList.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sekolah</label>
            <select value={form.schoolId} onChange={e => set('schoolId', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required>
              <option value="">Pilih Sekolah</option>
              {schools.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Daftar</label>
            <input type="date" value={form.enrollDate} onChange={e => set('enrollDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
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
