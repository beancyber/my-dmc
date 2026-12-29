import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Payment } from '../types';
import { generateId, formatCurrency, generateReceiptNumber } from '../utils/storage';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, Printer } from 'lucide-react';

const now = new Date();
const emptyPayment: Omit<Payment, 'id'> = {
  studentId: '', type: 'spp', amount: 0, month: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
  year: now.getFullYear(), paidDate: now.toISOString().split('T')[0], paymentMethod: 'cash', status: 'paid', paidAmount: 0, notes: '', receiptNumber: '',
};

export default function Payments() {
  const { payments, setPayments, students, sppFormats } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Payment | null>(null);
  const [form, setForm] = useState(emptyPayment);

  function openAdd() { setForm({ ...emptyPayment, receiptNumber: generateReceiptNumber() }); setEditing(null); setModalOpen(true); }
  function openEdit(p: Payment) { setForm(p); setEditing(p); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus pembayaran ini?')) setPayments(prev => prev.filter(p => p.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const data: Payment = { ...form, id: editing?.id || generateId(), status: form.paidAmount >= form.amount ? 'paid' : form.paidAmount > 0 ? 'partial' : 'unpaid' } as Payment;
    if (editing) {
      setPayments(prev => prev.map(p => p.id === editing.id ? data : p));
    } else {
      setPayments(prev => [...prev, data]);
    }
    setModalOpen(false);
  }

  function set(key: string, val: string | number) { setForm(prev => ({ ...prev, [key]: val })); }

  function handleStudentChange(studentId: string) {
    const student = students.find(s => s.id === studentId);
    const spp = student ? sppFormats.find(f => (student.instruments || []).includes(f.instrument) && f.level === student.level) : null;
    setForm(prev => ({ ...prev, studentId, amount: spp?.amount || prev.amount }));
  }

  function printReceipt(p: Payment) {
    const student = students.find(s => s.id === p.studentId);
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html><head><title>Kwitansi ${p.receiptNumber}</title>
      <style>body{font-family:Arial;margin:40px;max-width:600px}h2{text-align:center;color:#db2777;margin-bottom:0}
      .sub{text-align:center;color:#666;margin-bottom:20px}.row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee}
      .label{font-weight:600;color:#555}.total{font-size:24px;text-align:center;padding:20px;background:#f0f9ff;border-radius:8px;margin:20px 0;color:#be185d;font-weight:bold}
      .footer{margin-top:30px;text-align:center;font-size:12px;color:#999}</style></head><body>
      <h2>DOLCE MUSIC CLASS</h2><p class="sub">Kwitansi Pembayaran</p>
      <div class="row"><span class="label">No. Kwitansi:</span><span>${p.receiptNumber}</span></div>
      <div class="row"><span class="label">Nama Siswa:</span><span>${student?.name || '-'}</span></div>
      <div class="row"><span class="label">Jenis:</span><span>${p.type.toUpperCase()}</span></div>
      <div class="row"><span class="label">Bulan:</span><span>${p.month}</span></div>
      <div class="row"><span class="label">Tanggal Bayar:</span><span>${p.paidDate}</span></div>
      <div class="row"><span class="label">Media Pembayaran:</span><span>${p.paymentMethod === 'transfer' ? 'Transfer' : 'Cash'}</span></div>
      <div class="row"><span class="label">Jumlah Tagihan:</span><span>${formatCurrency(p.amount)}</span></div>
      <div class="total">Dibayar: ${formatCurrency(p.paidAmount)}</div>
      <div class="row"><span class="label">Status:</span><span>${p.status === 'paid' ? 'LUNAS' : p.status === 'partial' ? 'SEBAGIAN' : 'BELUM BAYAR'}</span></div>
      ${p.notes ? `<div class="row"><span class="label">Catatan:</span><span>${p.notes}</span></div>` : ''}
      <p class="footer">Terima kasih atas pembayaran Anda. Kwitansi ini sah tanpa tanda tangan.</p>
      </body></html>`);
    w.document.close(); w.print();
  }

  const columns = [
    { key: 'receiptNumber', label: 'No. Kwitansi' },
    { key: 'studentId', label: 'Siswa', render: (p: Payment) => students.find(s => s.id === p.studentId)?.name || '-' },
    { key: 'type', label: 'Jenis', render: (p: Payment) => p.type.toUpperCase() },
    { key: 'month', label: 'Bulan' },
    { key: 'amount', label: 'Tagihan', render: (p: Payment) => formatCurrency(p.amount) },
    { key: 'paidAmount', label: 'Dibayar', render: (p: Payment) => formatCurrency(p.paidAmount) },
    { key: 'paymentMethod', label: 'Media', render: (p: Payment) => p.paymentMethod === 'transfer' ? 'Transfer' : 'Cash' },
    { key: 'status', label: 'Status', render: (p: Payment) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === 'paid' ? 'bg-green-100 text-green-700' : p.status === 'partial' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
        {p.status === 'paid' ? 'Lunas' : p.status === 'partial' ? 'Sebagian' : 'Belum'}
      </span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Pembayaran Siswa</h2>
          <p className="text-sm text-gray-500">{payments.length} transaksi</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Tambah Pembayaran</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={payments}
          searchKeys={['receiptNumber', 'month']}
          actions={(item) => {
            const p = item as Payment;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => printReceipt(p)} className="p-1.5 hover:bg-green-50 rounded text-green-600" title="Cetak Kwitansi"><Printer className="w-4 h-4" /></button>
                <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Pembayaran' : 'Tambah Pembayaran'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
            <select value={form.studentId} onChange={e => handleStudentChange(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required>
              <option value="">Pilih Siswa</option>
              {students.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name} - {(s.instruments || []).join(', ')}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Pembayaran</label>
            <select value={form.type} onChange={e => set('type', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="spp">SPP</option>
              <option value="registration">Pendaftaran</option>
              <option value="exam">Ujian</option>
              <option value="other">Lainnya</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bulan</label>
            <input type="month" value={form.month} onChange={e => set('month', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Tagihan</label>
            <input type="number" value={form.amount} onChange={e => set('amount', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Dibayar</label>
            <input type="number" value={form.paidAmount} onChange={e => set('paidAmount', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Bayar</label>
            <input type="date" value={form.paidDate} onChange={e => set('paidDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Media Pembayaran</label>
            <select value={form.paymentMethod} onChange={e => set('paymentMethod', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="cash">Cash</option>
              <option value="transfer">Transfer</option>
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
