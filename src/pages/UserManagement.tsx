import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { User, Role } from '../types';
import { generateId } from '../utils/storage';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, Shield } from 'lucide-react';

const emptyUser = { username: '', password: '', name: '', role: 'pengajar' as Role };

export default function UserManagement() {
  const { users, addUser, updateUser, deleteUser, user: currentUser } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState(emptyUser);

  function openAdd() { setForm(emptyUser); setEditing(null); setModalOpen(true); }
  function openEdit(u: User) { setForm({ username: u.username, password: '', name: u.name, role: u.role }); setEditing(u); setModalOpen(true); }
  function handleDelete(id: string) {
    if (id === currentUser?.id) return alert('Tidak bisa menghapus akun sendiri');
    if (confirm('Yakin hapus pengguna ini?')) deleteUser(id);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      updateUser({ ...editing, username: form.username, name: form.name, role: form.role, password: form.password || editing.password });
    } else {
      if (!form.password) return alert('Password wajib diisi');
      addUser({ id: generateId(), ...form });
    }
    setModalOpen(false);
  }

  function set(key: string, val: string) { setForm(prev => ({ ...prev, [key]: val })); }

  const columns = [
    { key: 'username', label: 'Username' },
    { key: 'name', label: 'Nama' },
    { key: 'role', label: 'Role', render: (u: User) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
        {u.role === 'admin' ? 'Administrator' : 'Pengajar'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Kelola Pengguna</h2>
          <p className="text-sm text-gray-500">Atur akses pengguna aplikasi</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Pengguna</button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-amber-600 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-amber-900">Role-Based Access Control (RBAC)</p>
          <p className="text-amber-700 mt-1"><strong>Administrator:</strong> Akses penuh ke semua fitur</p>
          <p className="text-amber-700"><strong>Pengajar:</strong> Akses ke Dashboard, Data Siswa, Rapor, dan Aset</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={users}
          searchKeys={['username', 'name']}
          actions={(item) => {
            const u = item as User;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(u)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(u.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600" disabled={u.id === currentUser?.id}><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Pengguna' : 'Tambah Pengguna'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input value={form.username} onChange={e => set('username', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password {editing && '(kosongkan jika tidak diganti)'}</label>
            <input type="password" value={form.password} onChange={e => set('password', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" {...(!editing ? { required: true } : {})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select value={form.role} onChange={e => set('role', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="admin">Administrator</option>
              <option value="pengajar">Pengajar</option>
            </select>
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
