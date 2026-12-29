import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Certificate } from '../types';
import { generateId, generateCertificateNumber, formatDate } from '../utils/storage';
import { instrumentList, levelList } from '../data/seed';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Trash2, Printer, Award } from 'lucide-react';

const certTypes: { value: Certificate['type']; label: string }[] = [
  { value: 'completion', label: 'Kelulusan Level' },
  { value: 'achievement', label: 'Prestasi' },
  { value: 'participation', label: 'Partisipasi' },
];

const emptyCert: Omit<Certificate, 'id'> = {
  studentId: '', type: 'completion', title: '', description: '', issuedDate: new Date().toISOString().split('T')[0],
  certificateNumber: '', instrument: 'Piano', level: 'Dasar', signedBy: 'Dolce Music Class',
};

export default function Certificates() {
  const { certificates, setCertificates, students } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyCert);

  function openAdd() { setForm({ ...emptyCert, certificateNumber: generateCertificateNumber() }); setModalOpen(true); }
  function handleDelete(id: string) { if (confirm('Yakin hapus sertifikat?')) setCertificates(prev => prev.filter(c => c.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setCertificates(prev => [...prev, { ...form, id: generateId() } as Certificate]);
    setModalOpen(false);
  }

  function set(key: string, val: string) { setForm(prev => ({ ...prev, [key]: val })); }

  function handleStudentChange(studentId: string) {
    const student = students.find(s => s.id === studentId);
    setForm(prev => ({
      ...prev, studentId,
      instrument: (student?.instruments || [])[0] || prev.instrument,
      level: student?.level || prev.level,
    }));
  }

  function printCertificate(cert: Certificate) {
    const student = students.find(s => s.id === cert.studentId);
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html><head><title>Sertifikat - ${student?.name}</title>
<style>
  @page { size: landscape; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; font-family: 'Georgia', serif; background: #fff; }
  .cert {
    width: 900px; height: 620px; position: relative; padding: 40px;
    border: 3px solid #db2777;
    background: linear-gradient(135deg, #fff1f2 0%, #fff 50%, #fce7f3 100%);
  }
  .cert::before {
    content: ''; position: absolute; top: 8px; left: 8px; right: 8px; bottom: 8px;
    border: 1px solid #f9a8d4; pointer-events: none;
  }
  .header { text-align: center; margin-bottom: 20px; }
  .logo { font-size: 14px; color: #ec4899; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 5px; }
  .title { font-size: 36px; color: #831843; font-weight: bold; margin-bottom: 5px; }
  .subtitle { font-size: 14px; color: #6b7280; }
  .body { text-align: center; margin: 25px 60px; }
  .presented { font-size: 13px; color: #6b7280; margin-bottom: 10px; }
  .name { font-size: 32px; color: #4a0526; font-weight: bold; border-bottom: 2px solid #f9a8d4; display: inline-block; padding: 0 30px 5px; margin-bottom: 15px; }
  .desc { font-size: 14px; color: #4b5563; line-height: 1.6; max-width: 600px; margin: 0 auto; }
  .details { display: flex; justify-content: center; gap: 40px; margin: 20px 0; }
  .detail-item { text-align: center; }
  .detail-label { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px; }
  .detail-value { font-size: 14px; color: #1f2937; font-weight: bold; margin-top: 2px; }
  .footer { position: absolute; bottom: 40px; left: 60px; right: 60px; display: flex; justify-content: space-between; align-items: flex-end; }
  .sign-block { text-align: center; width: 180px; }
  .sign-line { border-top: 1px solid #ec4899; padding-top: 5px; font-size: 12px; color: #374151; font-weight: bold; margin-top: 50px; }
  .sign-title { font-size: 10px; color: #6b7280; }
  .cert-no { font-size: 10px; color: #9ca3af; text-align: center; }
  .ornament { position: absolute; width: 60px; height: 60px; }
  .ornament.tl { top: 15px; left: 15px; border-top: 3px solid #ec4899; border-left: 3px solid #ec4899; }
  .ornament.tr { top: 15px; right: 15px; border-top: 3px solid #ec4899; border-right: 3px solid #ec4899; }
  .ornament.bl { bottom: 15px; left: 15px; border-bottom: 3px solid #ec4899; border-left: 3px solid #ec4899; }
  .ornament.br { bottom: 15px; right: 15px; border-bottom: 3px solid #ec4899; border-right: 3px solid #ec4899; }
</style></head><body>
<div class="cert">
  <div class="ornament tl"></div><div class="ornament tr"></div><div class="ornament bl"></div><div class="ornament br"></div>
  <div class="header">
    <div class="logo">Dolce Music Class</div>
    <div class="title">${cert.type === 'completion' ? 'SERTIFIKAT KELULUSAN' : cert.type === 'achievement' ? 'SERTIFIKAT PRESTASI' : 'SERTIFIKAT PARTISIPASI'}</div>
    <div class="subtitle">${cert.title}</div>
  </div>
  <div class="body">
    <div class="presented">Diberikan kepada:</div>
    <div class="name">${student?.name || '-'}</div>
    <div class="desc">${cert.description || `Atas keberhasilan menyelesaikan program pembelajaran ${cert.instrument} level ${cert.level} di Dolce Music Class.`}</div>
  </div>
  <div class="details">
    <div class="detail-item"><div class="detail-label">Instrumen</div><div class="detail-value">${cert.instrument}</div></div>
    <div class="detail-item"><div class="detail-label">Level</div><div class="detail-value">${cert.level}</div></div>
    <div class="detail-item"><div class="detail-label">Tanggal</div><div class="detail-value">${formatDate(cert.issuedDate)}</div></div>
  </div>
  <div class="footer">
    <div class="cert-no">No: ${cert.certificateNumber}</div>
    <div class="sign-block">
      <div class="sign-line">${cert.signedBy}</div>
      <div class="sign-title">Direktur</div>
    </div>
  </div>
</div>
</body></html>`);
    w.document.close();
    w.print();
  }

  const columns = [
    { key: 'certificateNumber', label: 'No. Sertifikat' },
    { key: 'studentId', label: 'Siswa', render: (c: Certificate) => students.find(s => s.id === c.studentId)?.name || '-' },
    { key: 'type', label: 'Jenis', render: (c: Certificate) => certTypes.find(t => t.value === c.type)?.label },
    { key: 'instrument', label: 'Instrumen' },
    { key: 'level', label: 'Level' },
    { key: 'issuedDate', label: 'Tanggal', render: (c: Certificate) => formatDate(c.issuedDate) },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Sertifikat</h2>
          <p className="text-sm text-gray-500">{certificates.length} sertifikat diterbitkan</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Buat Sertifikat</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={certificates}
          searchKeys={['certificateNumber']}
          actions={(item) => {
            const c = item as Certificate;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => printCertificate(c)} className="p-1.5 hover:bg-green-50 rounded text-green-600" title="Cetak"><Printer className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(c.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Buat Sertifikat Baru" wide>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="bg-pink-50 p-4 rounded-lg flex items-center gap-3 mb-2">
            <Award className="w-8 h-8 text-pink-600" />
            <div>
              <p className="font-semibold text-pink-900">Generator Sertifikat Instan</p>
              <p className="text-sm text-pink-600">Isi data di bawah, lalu simpan dan cetak langsung</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
              <select value={form.studentId} onChange={e => handleStudentChange(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" required>
                <option value="">Pilih Siswa</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Sertifikat</label>
              <select value={form.type} onChange={e => set('type', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm">
                {certTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Judul Sertifikat</label>
              <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Contoh: Kelulusan Level Dasar Piano" className="w-full px-3 py-2 border rounded-lg text-sm" required />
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit</label>
              <input type="date" value={form.issuedDate} onChange={e => set('issuedDate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ditandatangani Oleh</label>
              <input value={form.signedBy} onChange={e => set('signedBy', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi (opsional)</label>
              <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="Kosongkan untuk deskripsi otomatis" className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700">Simpan & Siap Cetak</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
