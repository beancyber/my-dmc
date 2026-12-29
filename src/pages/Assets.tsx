import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Asset } from '../types';
import { generateId, formatCurrency } from '../utils/storage';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, Download } from 'lucide-react';

const categories = ['String', 'Keyboard', 'Percussion', 'Wind', 'Brass', 'Aksesoris', 'Elektronik', 'Lainnya'];
const conditions: { value: Asset['condition']; label: string }[] = [
  { value: 'baik', label: 'Baik' },
  { value: 'cukup', label: 'Cukup' },
  { value: 'rusak_ringan', label: 'Rusak Ringan' },
  { value: 'rusak_berat', label: 'Rusak Berat' },
];
const statuses: { value: Asset['status']; label: string }[] = [
  { value: 'available', label: 'Tersedia' },
  { value: 'in_use', label: 'Digunakan' },
  { value: 'maintenance', label: 'Perbaikan' },
  { value: 'retired', label: 'Dihapuskan' },
];

const emptyAsset: Omit<Asset, 'id'> = {
  name: '', category: 'String', brand: '', serialNumber: '', condition: 'baik',
  acquisitionDate: new Date().toISOString().split('T')[0], acquisitionPrice: 0,
  location: '', status: 'available', notes: '',
};

export default function Assets() {
  const { assets, setAssets } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Asset | null>(null);
  const [form, setForm] = useState(emptyAsset);

  function openAdd() { setForm(emptyAsset); setEditing(null); setModalOpen(true); }
  function openEdit(a: Asset) { setForm(a); setEditing(a); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus aset ini?')) setAssets(prev => prev.filter(a => a.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      setAssets(prev => prev.map(a => a.id === editing.id ? { ...form, id: editing.id } as Asset : a));
    } else {
      setAssets(prev => [...prev, { ...form, id: generateId() } as Asset]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string | number) { setForm(prev => ({ ...prev, [key]: val })); }

  function exportCSV() {
    const headers = ['Nama','Kategori','Merk','Serial','Kondisi','Status','Lokasi','Harga Perolehan'];
    const rows = assets.map(a => [a.name, a.category, a.brand, a.serialNumber, a.condition, a.status, a.location, a.acquisitionPrice]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aset_alat_musik.csv'; a.click();
  }

  const conditionColors: Record<string, string> = {
    baik: 'bg-green-100 text-green-700',
    cukup: 'bg-blue-100 text-blue-700',
    rusak_ringan: 'bg-yellow-100 text-yellow-700',
    rusak_berat: 'bg-red-100 text-red-700',
  };

  const columns = [
    { key: 'name', label: 'Nama Aset' },
    { key: 'category', label: 'Kategori' },
    { key: 'brand', label: 'Merk' },
    { key: 'condition', label: 'Kondisi', render: (a: Asset) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${conditionColors[a.condition]}`}>
        {conditions.find(c => c.value === a.condition)?.label}
      </span>
    )},
    { key: 'status', label: 'Status', render: (a: Asset) => statuses.find(s => s.value === a.status)?.label || a.status },
    { key: 'acquisitionPrice', label: 'Harga', render: (a: Asset) => formatCurrency(a.acquisitionPrice) },
  ];

  const totalValue = assets.reduce((s, a) => s + a.acquisitionPrice, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Aset Alat Musik</h2>
          <p className="text-sm text-gray-500">{assets.length} aset | Total nilai: {formatCurrency(totalValue)}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"><Download className="w-4 h-4" /> Export</button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Aset</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={assets}
          searchKeys={['name', 'brand', 'category']}
          actions={(item) => {
            const a = item as Asset;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(a)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(a.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Aset' : 'Tambah Aset'} wide>
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Aset</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select value={form.category} onChange={e => set('category', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Merk</label>
            <input value={form.brand} onChange={e => set('brand', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Seri</label>
            <input value={form.serialNumber} onChange={e => set('serialNumber', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kondisi</label>
            <select value={form.condition} onChange={e => set('condition', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              {conditions.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              {statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Perolehan</label>
            <input type="date" value={form.acquisitionDate} onChange={e => set('acquisitionDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Harga Perolehan (Rp)</label>
            <input type="number" value={form.acquisitionPrice} onChange={e => set('acquisitionPrice', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
            <input value={form.location} onChange={e => set('location', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Digunakan Oleh</label>
            <input value={form.assignedTo || ''} onChange={e => set('assignedTo', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm" />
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
