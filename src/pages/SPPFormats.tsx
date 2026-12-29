import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { SPPFormat } from '../types';
import { generateId, formatCurrency } from '../utils/storage';
import { instrumentList, levelList, dolceInfo } from '../data/seed';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, Printer } from 'lucide-react';

const emptySPP: Omit<SPPFormat, 'id'> = { name: '', instrument: 'Piano', level: 'Dasar', amount: 0, description: '' };

const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

export default function SPPFormats() {
  const { sppFormats, setSppFormats, students } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [editing, setEditing] = useState<SPPFormat | null>(null);
  const [form, setForm] = useState(emptySPP);
  const [printStudentId, setPrintStudentId] = useState('');
  const [printYear, setPrintYear] = useState(new Date().getFullYear().toString());

  function openAdd() { setForm(emptySPP); setEditing(null); setModalOpen(true); }
  function openEdit(s: SPPFormat) { setForm(s); setEditing(s); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus format SPP ini?')) setSppFormats(prev => prev.filter(s => s.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      setSppFormats(prev => prev.map(s => s.id === editing.id ? { ...form, id: editing.id } as SPPFormat : s));
    } else {
      setSppFormats(prev => [...prev, { ...form, id: generateId() } as SPPFormat]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string | number) { setForm(prev => ({ ...prev, [key]: val })); }

  function printSPPCard() {
    const student = students.find(s => s.id === printStudentId);
    if (!student) return;
    const spp = sppFormats.find(f => (student.instruments || []).includes(f.instrument) && f.level === student.level);
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html><head><title>Kartu Pembayaran - ${student.name}</title>
      <style>
        @page { size: A4 landscape; margin: 10mm; }
        body { font-family: Arial, sans-serif; margin: 0; padding: 15px; color: #333; font-size: 10pt; }
        .card { border: 2px solid #db2777; border-radius: 12px; padding: 20px; max-width: 100%; }
        .header { text-align: center; border-bottom: 2px solid #db2777; padding-bottom: 10px; margin-bottom: 15px; }
        .header h1 { font-size: 16pt; color: #db2777; margin: 0; letter-spacing: 2px; }
        .header h2 { font-size: 14pt; color: #333; margin: 5px 0 0; }
        .header p { font-size: 9pt; color: #666; margin: 2px 0; }
        .info { display: flex; gap: 40px; margin-bottom: 15px; font-size: 10pt; }
        .info div { display: flex; gap: 8px; }
        .info .label { font-weight: bold; min-width: 100px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #999; padding: 6px 8px; text-align: center; font-size: 9pt; }
        th { background: #fce7f3; color: #831843; font-weight: bold; }
        .month-col { width: 80px; text-align: left; font-weight: 500; }
        .sign-col { width: 90px; }
        .footer { margin-top: 15px; display: flex; justify-content: space-between; font-size: 9pt; }
        .footer .sign-block { text-align: center; }
        .footer .sign-line { border-top: 1px solid #333; margin-top: 50px; padding-top: 3px; min-width: 150px; }
      </style></head><body>
      <div class="card">
        <div class="header">
          <h1>KARTU PEMBAYARAN</h1>
          <h2>EKSTRAKURIKULER ${(student.instruments || []).join(', ').toUpperCase()}</h2>
          <p>${dolceInfo.name} - ${dolceInfo.address}, ${dolceInfo.city}</p>
          <p>${dolceInfo.phone}</p>
        </div>
        <div class="info">
          <div><span class="label">Nama Siswa</span>: ${student.name}</div>
          <div><span class="label">Kelas</span>: ${student.kelas || '-'}</div>
          <div><span class="label">Tahun</span>: ${printYear}</div>
          <div><span class="label">SPP/Bulan</span>: ${spp ? formatCurrency(spp.amount) : '-'}</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Bulan</th>
              <th>Tanggal Pembayaran</th>
              <th>Jumlah Dibayar</th>
              <th>Media (Transfer/Cash)</th>
              <th class="sign-col">Tanda Tangan Siswa</th>
              <th class="sign-col">Tanda Tangan Pengajar</th>
            </tr>
          </thead>
          <tbody>
            ${months.map((m, i) => `<tr>
              <td>${i + 1}</td>
              <td class="month-col">${m}</td>
              <td></td>
              <td></td>
              <td></td>
              <td class="sign-col"></td>
              <td class="sign-col"></td>
            </tr>`).join('')}
          </tbody>
        </table>
        <div class="footer">
          <div class="sign-block"><p>Koordinator Ekstrakurikuler,</p><div class="sign-line">( ${dolceInfo.coordinator} )</div></div>
          <div class="sign-block"><p>Wali Murid,</p><div class="sign-line">( ${student.parentName || '........................................'} )</div></div>
        </div>
      </div>
      </body></html>`);
    w.document.close();
    w.print();
  }

  const columns = [
    { key: 'name', label: 'Nama' },
    { key: 'instrument', label: 'Instrumen' },
    { key: 'level', label: 'Level' },
    { key: 'amount', label: 'Nominal', render: (s: SPPFormat) => <span className="font-semibold text-green-700">{formatCurrency(s.amount)}</span> },
    { key: 'description', label: 'Keterangan' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Format SPP</h2>
          <p className="text-sm text-gray-500">Kelola format dan tarif SPP</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPrintModalOpen(true)} className="flex items-center gap-2 px-4 py-2 border border-pink-300 text-pink-700 rounded-lg text-sm hover:bg-pink-50"><Printer className="w-4 h-4" /> Cetak Kartu SPP</button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Format</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={sppFormats}
          searchKeys={['name', 'instrument']}
          actions={(item) => {
            const s = item as SPPFormat;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(s.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Format SPP' : 'Tambah Format SPP'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Format</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Instrumen</label>
            <select value={form.instrument} onChange={e => set('instrument', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              {instrumentList.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
            <select value={form.level} onChange={e => set('level', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              {levelList.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nominal (Rp)</label>
            <input type="number" value={form.amount} onChange={e => set('amount', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700">Simpan</button>
          </div>
        </form>
      </Modal>

      <Modal open={printModalOpen} onClose={() => setPrintModalOpen(false)} title="Cetak Kartu Pembayaran SPP">
        <div className="space-y-4">
          <p className="text-sm text-gray-500">Pilih siswa dan tahun untuk mencetak kartu pembayaran SPP bulanan.</p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
            <select value={printStudentId} onChange={e => setPrintStudentId(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="">Pilih Siswa</option>
              {students.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name} - {(s.instruments || []).join(', ')} ({s.kelas})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tahun</label>
            <input value={printYear} onChange={e => setPrintYear(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          {printStudentId && (() => {
            const student = students.find(s => s.id === printStudentId);
            const spp = student ? sppFormats.find(f => (student.instruments || []).includes(f.instrument) && f.level === student.level) : null;
            return (
              <div className="bg-pink-50 p-4 rounded-lg text-sm">
                <p><strong>Instrumen:</strong> {(student?.instruments || []).join(', ')}</p>
                <p><strong>Level:</strong> {student?.level}</p>
                <p><strong>SPP/Bulan:</strong> {spp ? formatCurrency(spp.amount) : <span className="text-red-500">Format SPP belum tersedia</span>}</p>
              </div>
            );
          })()}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button onClick={() => setPrintModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button onClick={() => { printSPPCard(); setPrintModalOpen(false); }} disabled={!printStudentId} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700 disabled:opacity-50"><Printer className="w-4 h-4" /> Cetak Kartu</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
