import { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import type { ReportCard, ScoreItem } from '../types';
import { generateId } from '../utils/storage';
import { scoreAspectsByInstrument, gradeOptions, gradeDescriptions, dolceInfo } from '../data/seed';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2, FileText, Printer } from 'lucide-react';

function getAspectsForInstrument(instrument: string) {
  return scoreAspectsByInstrument[instrument] || scoreAspectsByInstrument.Biola;
}

function makeDefaultScores(instrument: string): ScoreItem[] {
  return getAspectsForInstrument(instrument).map(a => ({
    aspect: a.aspect, subAspect: a.subAspect, score: '', comment: '',
  }));
}

export default function ReportCards() {
  const { reportCards, setReportCards, students, teachers } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState<ReportCard | null>(null);
  const [editing, setEditing] = useState<ReportCard | null>(null);

  const [selectedInstrument, setSelectedInstrument] = useState('');
  const [form, setForm] = useState({
    studentId: '', teacherId: '', period: `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
    semester: 'Ganjil', scores: [] as ScoreItem[], attendance: 0, totalMeetings: 16,
    kelebihan: '', perbaikan: '', nilaiAkhir: '', komentarUmum: '', notes: '',
  });

  useEffect(() => {
    if (!form.studentId) return;
    const student = students.find(s => s.id === form.studentId);
    if (!student) return;
    const instruments = student.instruments || [];
    if (instruments.length === 1) setSelectedInstrument(instruments[0]);
    else if (!instruments.includes(selectedInstrument)) setSelectedInstrument(instruments[0] || '');
  }, [form.studentId, students]);

  useEffect(() => {
    if (!selectedInstrument || editing) return;
    setForm(prev => ({ ...prev, scores: makeDefaultScores(selectedInstrument) }));
  }, [selectedInstrument, editing]);

  function openAdd() {
    setForm({
      studentId: '', teacherId: '', period: `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
      semester: 'Ganjil', scores: [], attendance: 0, totalMeetings: 16,
      kelebihan: '', perbaikan: '', nilaiAkhir: '', komentarUmum: '', notes: '',
    });
    setEditing(null); setModalOpen(true);
  }

  function openEdit(r: ReportCard) {
    setForm({
      studentId: r.studentId, teacherId: r.teacherId, period: r.period, semester: r.semester,
      scores: r.scores, attendance: r.attendance, totalMeetings: r.totalMeetings,
      kelebihan: r.kelebihan || '', perbaikan: r.perbaikan || '', nilaiAkhir: r.nilaiAkhir || '',
      komentarUmum: r.komentarUmum || '', notes: r.notes,
    });
    setEditing(r); setModalOpen(true);
  }

  function handleDelete(id: string) { if (confirm('Yakin hapus rapor ini?')) setReportCards(prev => prev.filter(r => r.id !== id)); }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const data: ReportCard = {
      ...form, id: editing?.id || generateId(), createdAt: editing?.createdAt || new Date().toISOString(),
    };
    if (editing) {
      setReportCards(prev => prev.map(r => r.id === editing.id ? data : r));
    } else {
      setReportCards(prev => [...prev, data]);
    }
    setModalOpen(false);
  }

  function updateScore(index: number, field: 'score' | 'comment', value: string) {
    const newScores = [...form.scores];
    newScores[index] = { ...newScores[index], [field]: value };
    setForm(prev => ({ ...prev, scores: newScores }));
  }

  function showPreview(r: ReportCard) { setPreviewData(r); setPreviewOpen(true); }

  function printReport() {
    const printWindow = window.open('', '_blank');
    if (!printWindow || !previewData) return;
    const student = students.find(s => s.id === previewData.studentId);
    const teacher = teachers.find(t => t.id === previewData.teacherId);

    printWindow.document.write(`<!DOCTYPE html><html><head><title>Rapor - ${student?.name}</title>
      <style>
        @page { size: A4; margin: 20mm; }
        body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; color: #333; font-size: 12pt; }
        .header { text-align: center; margin-bottom: 20px; border-bottom: 3px double #db2777; padding-bottom: 15px; }
        .header h1 { font-size: 20pt; color: #db2777; margin: 0; letter-spacing: 2px; }
        .header p { margin: 2px 0; font-size: 10pt; color: #555; }
        .title { text-align: center; font-size: 14pt; font-weight: bold; color: #db2777; margin: 20px 0 15px; }
        .info-table { width: 100%; margin-bottom: 15px; }
        .info-table td { padding: 3px 0; font-size: 11pt; }
        .info-label { font-weight: bold; width: 160px; }
        .section-title { font-weight: bold; font-size: 12pt; margin: 15px 0 8px; }
        table.scores { width: 100%; border-collapse: collapse; margin: 10px 0; }
        table.scores th, table.scores td { border: 1px solid #999; padding: 8px 10px; text-align: left; font-size: 10.5pt; }
        table.scores th { background: #fce7f3; font-weight: bold; color: #831843; }
        table.scores td.score { text-align: center; font-weight: bold; width: 80px; }
        .criteria { margin: 15px 0; }
        .criteria table { width: 100%; border-collapse: collapse; }
        .criteria th, .criteria td { border: 1px solid #999; padding: 6px 10px; font-size: 10pt; }
        .criteria th { background: #fce7f3; color: #831843; }
        .rekomendasi { margin: 15px 0; }
        .rekomendasi p { margin: 5px 0; }
        .rekomendasi .label { font-weight: bold; }
        .nilai-akhir { text-align: center; font-size: 14pt; font-weight: bold; margin: 15px 0; padding: 10px; background: #fdf2f8; border: 2px solid #db2777; border-radius: 8px; color: #db2777; }
        .signatures { display: flex; justify-content: space-between; margin-top: 40px; }
        .sign-block { text-align: center; width: 200px; }
        .sign-block p { margin: 0; }
        .sign-line { margin-top: 70px; }
        .sign-name { border-top: 1px solid #333; padding-top: 3px; }
        .mengetahui { text-align: center; margin-top: 30px; }
        .mengetahui .sign-name { margin-top: 70px; border-top: 1px solid #333; display: inline-block; padding: 3px 20px 0; }
      </style></head><body>
      <div class="header">
        <h1>${dolceInfo.name}</h1>
        <p>${dolceInfo.address}</p>
        <p>${dolceInfo.city}</p>
        <p>${dolceInfo.phone}</p>
        <p>${dolceInfo.email}</p>
      </div>
      <div class="title">Rapor Penilaian Siswa Kelas ${(student?.instruments || []).join(', ') || ''}</div>
      <table class="info-table">
        <tr><td class="info-label">Nama Siswa</td><td>: ${student?.name || '-'}</td></tr>
        <tr><td class="info-label">Kelas</td><td>: ${student?.kelas || '-'}</td></tr>
        <tr><td class="info-label">Instrumen</td><td>: ${(student?.instruments || []).join(', ') || '-'}</td></tr>
        <tr><td class="info-label">Tanggal Penilaian</td><td>: ${new Date(previewData.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td></tr>
      </table>
      <p class="section-title">1. Penilaian</p>
      <table class="scores">
        <thead><tr><th>Aspek Penilaian</th><th>Sub-Aspek</th><th>Skor (A-E)</th><th>Komentar Pengajar</th></tr></thead>
        <tbody>${previewData.scores.map(sc => `<tr><td>${sc.aspect}</td><td>${sc.subAspect}</td><td class="score">${sc.score}</td><td>${sc.comment}</td></tr>`).join('')}</tbody>
      </table>
      <div class="criteria">
        <p class="section-title">Kriteria Penilaian Skor</p>
        <table>
          <thead><tr><th>Skor</th><th>Deskripsi</th></tr></thead>
          <tbody>
            <tr><td>A (Sangat Baik)</td><td>Anak sangat menguasai keterampilan dasar, penuh antusiasme.</td></tr>
            <tr><td>B (Baik)</td><td>Anak memahami dasar-dasar dengan beberapa kesalahan minor.</td></tr>
            <tr><td>C (Cukup)</td><td>Anak masih memerlukan bimbingan lebih lanjut pada beberapa aspek.</td></tr>
            <tr><td>D (Kurang)</td><td>Anak kesulitan dalam teknik dasar, perlu latihan intensif.</td></tr>
            <tr><td>E (Sangat Kurang)</td><td>Anak belum memahami dasar, membutuhkan pengulangan materi.</td></tr>
          </tbody>
        </table>
      </div>
      <p class="section-title">2. Rekomendasi Pengajar</p>
      <div class="rekomendasi">
        <p><span class="label">Kelebihan:</span> ${previewData.kelebihan || '-'}</p>
        <p><span class="label">Perbaikan:</span> ${previewData.perbaikan || '-'}</p>
      </div>
      <div class="nilai-akhir">Nilai Akhir (Rata-rata): ${previewData.nilaiAkhir || '-'}</div>
      <p><span style="font-weight:bold">Komentar Umum Pengajar:</span> ${previewData.komentarUmum || '-'}</p>
      <div class="signatures">
        <div class="sign-block"><p>Koordinator Ekstrakurikuler,</p><div class="sign-line"><p class="sign-name">(....................................................)</p></div></div>
        <div class="sign-block"><p>Pengajar,</p><div class="sign-line"><p class="sign-name">(${teacher?.name || '....................................................'})</p></div></div>
      </div>
      <div class="mengetahui">
        <p>Mengetahui,</p>
        <p>Kepala Sekolah</p>
        <p class="sign-name">( ${dolceInfo.headmaster} )</p>
      </div>
      </body></html>`);
    printWindow.document.close();
    printWindow.print();
  }

  const columns = [
    { key: 'studentId', label: 'Siswa', render: (r: ReportCard) => {
      const s = students.find(s => s.id === r.studentId);
      return s ? `${s.name} (${(s.instruments || []).join(', ')})` : '-';
    }},
    { key: 'period', label: 'Periode' },
    { key: 'semester', label: 'Semester' },
    { key: 'nilaiAkhir', label: 'Nilai Akhir', render: (r: ReportCard) => <span className="font-semibold text-pink-700">{r.nilaiAkhir || '-'}</span> },
    { key: 'attendance', label: 'Kehadiran', render: (r: ReportCard) => `${r.attendance}/${r.totalMeetings}` },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between sm:items-center">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Rapor Penilaian Siswa</h2>
          <p className="text-sm text-gray-500">{reportCards.length} rapor — Format penilaian A-E per instrumen</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Plus className="w-4 h-4" /> Buat Rapor</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-3 sm:p-5">
        <DataTable
          columns={columns}
          data={reportCards}
          searchKeys={['period', 'semester']}
          actions={(item) => {
            const r = item as ReportCard;
            return (
              <div className="flex gap-1 justify-end">
                <button onClick={() => showPreview(r)} className="p-1.5 hover:bg-green-50 rounded text-green-600" title="Preview"><FileText className="w-4 h-4" /></button>
                <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            );
          }}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Rapor' : 'Buat Rapor Baru'} wide>
        <form onSubmit={handleSave} className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
              <select value={form.studentId} onChange={e => setForm(prev => ({ ...prev, studentId: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required>
                <option value="">Pilih Siswa</option>
                {students.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name} - {(s.instruments || []).join(', ')} ({s.kelas})</option>)}
              </select>
            </div>
            {(() => {
              const student = students.find(s => s.id === form.studentId);
              const instruments = student?.instruments || [];
              if (instruments.length <= 1) return null;
              return (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instrumen untuk Rapor</label>
                  <select value={selectedInstrument} onChange={e => { setSelectedInstrument(e.target.value); setForm(prev => ({ ...prev, scores: makeDefaultScores(e.target.value) })); }} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required>
                    {instruments.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
              );
            })()}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pengajar</label>
              <select value={form.teacherId} onChange={e => setForm(prev => ({ ...prev, teacherId: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required>
                <option value="">Pilih Pengajar</option>
                {teachers.filter(t => t.status === 'active').map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Periode</label>
              <input value={form.period} onChange={e => setForm(prev => ({ ...prev, period: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
              <select value={form.semester} onChange={e => setForm(prev => ({ ...prev, semester: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
          </div>

          {form.scores.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Penilaian (Skor A - E)</label>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead><tr className="bg-pink-50"><th className="px-3 py-2 text-left">Aspek Penilaian</th><th className="px-3 py-2 text-left">Sub-Aspek</th><th className="px-3 py-2 w-20 text-center">Skor</th><th className="px-3 py-2 text-left">Komentar Pengajar</th></tr></thead>
                  <tbody>
                    {form.scores.map((sc, i) => (
                      <tr key={sc.aspect} className="border-t">
                        <td className="px-3 py-2 font-medium">{sc.aspect}</td>
                        <td className="px-3 py-2 text-gray-500 text-xs">{sc.subAspect}</td>
                        <td className="px-3 py-2">
                          <select value={sc.score} onChange={e => updateScore(i, 'score', e.target.value)} className="w-full px-1 py-1 border rounded text-center text-sm">
                            <option value="">-</option>
                            {gradeOptions.map(g => <option key={g} value={g}>{g}</option>)}
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input value={sc.comment} onChange={e => updateScore(i, 'comment', e.target.value)} placeholder="Komentar..." className="w-full px-2 py-1 border rounded text-sm" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
                <strong>Kriteria:</strong> {Object.entries(gradeDescriptions).map(([k, v]) => `${k} = ${v}`).join(' | ')}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kehadiran</label>
              <input type="number" min={0} value={form.attendance} onChange={e => setForm(prev => ({ ...prev, attendance: Number(e.target.value) }))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Pertemuan</label>
              <input type="number" min={1} value={form.totalMeetings} onChange={e => setForm(prev => ({ ...prev, totalMeetings: Number(e.target.value) }))} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Rekomendasi Pengajar</p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Kelebihan</label>
                <textarea value={form.kelebihan} onChange={e => setForm(prev => ({ ...prev, kelebihan: e.target.value }))} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" placeholder="Kelebihan siswa..." />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Perbaikan</label>
                <textarea value={form.perbaikan} onChange={e => setForm(prev => ({ ...prev, perbaikan: e.target.value }))} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" placeholder="Hal yang perlu diperbaiki..." />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nilai Akhir (Rata-rata)</label>
              <select value={form.nilaiAkhir} onChange={e => setForm(prev => ({ ...prev, nilaiAkhir: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none">
                <option value="">Pilih Nilai</option>
                {gradeOptions.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Komentar Umum Pengajar</label>
              <input value={form.komentarUmum} onChange={e => setForm(prev => ({ ...prev, komentarUmum: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" placeholder="Komentar umum..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catatan Tambahan</label>
            <textarea value={form.notes} onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))} rows={2} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none" />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700">Simpan</button>
          </div>
        </form>
      </Modal>

      <Modal open={previewOpen} onClose={() => setPreviewOpen(false)} title="Preview Rapor Penilaian" wide>
        {previewData && (() => {
          const student = students.find(s => s.id === previewData.studentId);
          const teacher = teachers.find(t => t.id === previewData.teacherId);
          return (
            <div className="space-y-4">
              <div className="text-center border-b-2 border-double border-pink-600 pb-4">
                <h3 className="text-xl font-bold text-pink-800 tracking-wider">{dolceInfo.name}</h3>
                <p className="text-xs text-gray-500">{dolceInfo.address}, {dolceInfo.city}</p>
                <p className="text-xs text-gray-500">{dolceInfo.phone} | {dolceInfo.email}</p>
              </div>
              <h4 className="text-center font-bold text-pink-700">Rapor Penilaian Siswa Kelas {(student?.instruments || []).join(', ')}</h4>
              <div className="text-sm space-y-1">
                <p><span className="font-medium w-36 inline-block">Nama Siswa</span>: {student?.name}</p>
                <p><span className="font-medium w-36 inline-block">Kelas</span>: {student?.kelas}</p>
                <p><span className="font-medium w-36 inline-block">Instrumen</span>: {(student?.instruments || []).join(', ')}</p>
                <p><span className="font-medium w-36 inline-block">Periode</span>: {previewData.period} - Semester {previewData.semester}</p>
              </div>
              <table className="w-full text-sm border">
                <thead><tr className="bg-pink-50"><th className="px-3 py-2 border text-left">Aspek</th><th className="px-3 py-2 border text-left">Sub-Aspek</th><th className="px-3 py-2 border w-16 text-center">Skor</th><th className="px-3 py-2 border text-left">Komentar</th></tr></thead>
                <tbody>{previewData.scores.map(sc => (
                  <tr key={sc.aspect}><td className="px-3 py-2 border font-medium">{sc.aspect}</td><td className="px-3 py-2 border text-gray-500 text-xs">{sc.subAspect}</td><td className="px-3 py-2 border text-center font-bold text-pink-700">{sc.score}</td><td className="px-3 py-2 border text-xs">{sc.comment}</td></tr>
                ))}</tbody>
              </table>
              <div className="bg-pink-50 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-600">Nilai Akhir (Rata-rata)</p>
                <p className="text-3xl font-bold text-pink-700">{previewData.nilaiAkhir || '-'}</p>
              </div>
              {(previewData.kelebihan || previewData.perbaikan) && (
                <div className="text-sm space-y-1 bg-gray-50 p-3 rounded-lg">
                  <p className="font-medium text-gray-700">Rekomendasi Pengajar:</p>
                  {previewData.kelebihan && <p><span className="font-medium">Kelebihan:</span> {previewData.kelebihan}</p>}
                  {previewData.perbaikan && <p><span className="font-medium">Perbaikan:</span> {previewData.perbaikan}</p>}
                </div>
              )}
              {previewData.komentarUmum && <p className="text-sm"><span className="font-medium">Komentar Umum:</span> {previewData.komentarUmum}</p>}
              <p className="text-sm"><span className="font-medium">Kehadiran:</span> {previewData.attendance}/{previewData.totalMeetings} pertemuan</p>
              <div className="text-xs text-gray-400 flex justify-between">
                <span>Pengajar: {teacher?.name || '-'}</span>
                <span>Kepala Sekolah: {dolceInfo.headmaster}</span>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <button onClick={printReport} className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700"><Printer className="w-4 h-4" /> Cetak Rapor</button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
