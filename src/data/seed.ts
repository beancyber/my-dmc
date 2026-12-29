import type { User, SPPFormat, Student, School } from '../types';

export const dolceInfo = {
  name: 'DOLCE MUSIC CLASS',
  address: 'Kricak Kidul TR1/1389 RT 30 RW 07',
  city: 'Yogyakarta',
  phone: '0818468533 / 081916090092',
  email: 'dolcemusicclassjogja@gmail.com',
  coordinator: 'Dias Ayu Juasti, S.Pd.',
  headmaster: 'Ni Putu Sri Sutari, S.Pd., M.Pd.',
  headmasterSchool: 'SD Tegalrejo 1',
};

export const defaultUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    password: 'dolce2024',
    name: 'Administrator Dolce',
    role: 'admin',
  },
  {
    id: '2',
    username: 'pengajar',
    password: 'pengajar123',
    name: 'Pengajar Dolce',
    role: 'pengajar',
  },
];

export const defaultSchools: School[] = [
  { id: 'SCH001', name: 'SD Tegalrejo 1', address: 'Jl. Dr. Rajiman, Tegalrejo, Yogyakarta', phone: '', principal: 'Ni Putu Sri Sutari, S.Pd., M.Pd.', level: 'SD', status: 'active', notes: '' },
  { id: 'SCH002', name: 'SD Bopkri Gondolayu (Bogota)', address: 'Yogyakarta', phone: '', principal: 'Fransiscus Xaverius Suhari Irawan, S.E., Gr.', level: 'SD', status: 'active', notes: '' },
];

export const defaultSPPFormats: SPPFormat[] = [
  { id: '1', name: 'SPP Piano - Dasar', instrument: 'Piano', level: 'Dasar', amount: 300000, description: 'SPP bulanan Piano level Dasar' },
  { id: '2', name: 'SPP Piano - Menengah', instrument: 'Piano', level: 'Menengah', amount: 400000, description: 'SPP bulanan Piano level Menengah' },
  { id: '3', name: 'SPP Piano - Lanjut', instrument: 'Piano', level: 'Lanjut', amount: 500000, description: 'SPP bulanan Piano level Lanjut' },
  { id: '4', name: 'SPP Biola - Dasar', instrument: 'Biola', level: 'Dasar', amount: 300000, description: 'SPP bulanan Biola level Dasar' },
  { id: '5', name: 'SPP Biola - Menengah', instrument: 'Biola', level: 'Menengah', amount: 400000, description: 'SPP bulanan Biola level Menengah' },
  { id: '6', name: 'SPP Biola - Lanjut', instrument: 'Biola', level: 'Lanjut', amount: 500000, description: 'SPP bulanan Biola level Lanjut' },
  { id: '7', name: 'SPP Gitar - Dasar', instrument: 'Gitar', level: 'Dasar', amount: 250000, description: 'SPP bulanan Gitar level Dasar' },
  { id: '8', name: 'SPP Gitar - Menengah', instrument: 'Gitar', level: 'Menengah', amount: 300000, description: 'SPP bulanan Gitar level Menengah' },
  { id: '9', name: 'SPP Vokal - Dasar', instrument: 'Vokal', level: 'Dasar', amount: 250000, description: 'SPP bulanan Vokal level Dasar' },
  { id: '10', name: 'SPP Vokal - Menengah', instrument: 'Vokal', level: 'Menengah', amount: 300000, description: 'SPP bulanan Vokal level Menengah' },
];

export const compensationRates: Record<string, number> = {
  Piano: 12500,
  Gitar: 10000,
  Vocal: 10000,
  Vokal: 10000,
  Biola: 10000,
};

export const instrumentList = [
  'Piano', 'Biola', 'Gitar', 'Vokal', 'Drum', 'Cello', 'Flute', 'Saxophone', 'Keyboard', 'Bass',
];

export const levelList = ['Dasar', 'Menengah', 'Lanjut', 'Mahir'];

export const gradeOptions = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E'];

export const gradeDescriptions: Record<string, string> = {
  'A': 'Sangat Baik — Anak sangat menguasai keterampilan dasar, penuh antusiasme.',
  'B': 'Baik — Anak memahami dasar-dasar dengan beberapa kesalahan minor.',
  'C': 'Cukup — Anak masih memerlukan bimbingan lebih lanjut pada beberapa aspek.',
  'D': 'Kurang — Anak kesulitan dalam teknik dasar, perlu latihan intensif.',
  'E': 'Sangat Kurang — Anak belum memahami dasar, membutuhkan pengulangan materi.',
};

export const scoreAspectsByInstrument: Record<string, { aspect: string; subAspect: string }[]> = {
  Biola: [
    { aspect: 'Teknik Dasar', subAspect: 'Cara memegang bow dan biola' },
    { aspect: 'Intonasi Sederhana', subAspect: 'Ketepatan nada dalam melodi dasar' },
    { aspect: 'Bowing Dasar', subAspect: 'Stabilitas gerakan bow' },
    { aspect: 'Ritme Dasar', subAspect: 'Ketepatan mengikuti ritmis sederhana' },
    { aspect: 'Interpretasi', subAspect: 'Antusiasme dan ekspresi' },
    { aspect: 'Keterampilan Memainkan Lagu', subAspect: 'Kombinasi semua aspek dalam memainkan lagu' },
  ],
  Piano: [
    { aspect: 'Teknik Dasar', subAspect: 'Posisi jari, cara menekan tuts' },
    { aspect: 'Ritme Sederhana', subAspect: 'Ketepatan mengikuti irama sederhana' },
    { aspect: 'Notasi Dasar', subAspect: 'Membaca not balok/not angka' },
    { aspect: 'Ekspresi Dasar', subAspect: 'Volume dan tekanan ringan' },
    { aspect: 'Interpretasi', subAspect: 'Antusiasme dan kepercayaan diri' },
    { aspect: 'Keterampilan Memainkan Lagu', subAspect: 'Kombinasi semua aspek dalam memainkan lagu' },
  ],
  Gitar: [
    { aspect: 'Teknik Dasar', subAspect: 'Posisi jari di fretboard' },
    { aspect: 'Strumming Sederhana', subAspect: 'Teknik petikan dasar atau strumming' },
    { aspect: 'Ritme Dasar', subAspect: 'Ketepatan mengikuti pola ritme' },
    { aspect: 'Keseimbangan Nada', subAspect: 'Ketepatan kombinasi akor sederhana' },
    { aspect: 'Interpretasi', subAspect: 'Antusiasme dalam memainkan gitar' },
    { aspect: 'Keterampilan Memainkan Lagu', subAspect: 'Kombinasi semua aspek dalam memainkan lagu' },
  ],
  Vokal: [
    { aspect: 'Teknik Dasar', subAspect: 'Pernafasan dan nada dasar' },
    { aspect: 'Diksi Dasar', subAspect: 'Kejelasan ucapan' },
    { aspect: 'Ritme dan Tempo', subAspect: 'Ketepatan dalam melodi sederhana' },
    { aspect: 'Ekspresi Suara', subAspect: 'Penyampaian emosi lagu' },
    { aspect: 'Kepercayaan Diri', subAspect: 'Keberanian menyanyi di depan umum' },
    { aspect: 'Keterampilan Menyanyikan Lagu', subAspect: 'Kombinasi semua aspek dalam memainkan lagu' },
  ],
};

export const scoreAspects = scoreAspectsByInstrument.Biola;

function phoneStr(p: string | number): string {
  const s = String(p).replace(/\D/g, '');
  return s.startsWith('0') ? s : '0' + s;
}

export const defaultStudents: Student[] = [
  // === BIOLA - SD Tegalrejo 1 ===
  { id: 'S001', nis: 'DMC-BIO-001', name: 'Aisyah Khairiyah Sopyan', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: 'Kricak Kidul TR1/1363 RT 29 RW 07 Yogyakarta', phone: '', parentName: 'Tri Suryani', parentPhone: phoneStr('085643425125'), instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S002', nis: 'DMC-BIO-002', name: 'Alvaro Gavriel Athalla Hartadi', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Perum Green Garden Blok D.21 Ngestiharjo, Kasihan, Bantul', phone: '', parentName: 'Fatriah Nofi', parentPhone: phoneStr('081392192016'), instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S003', nis: 'DMC-BIO-003', name: 'Celine Christabhel', birthDate: '', birthPlace: '', gender: 'P', kelas: '4B', address: 'Jatimulyo TR1/725 RT 14 RW 03 Kricak', phone: '', parentName: 'Disly', parentPhone: phoneStr('081390402321'), instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S004', nis: 'DMC-BIO-004', name: 'Kim Savea Audrey', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: 'Bener', phone: '', parentName: '', parentPhone: phoneStr('081802786888'), instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S005', nis: 'DMC-BIO-005', name: 'Khaulah Titania Izzatul Ilmi', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: 'Tegalyoso RT 03 RW 07 No. 22 Banyuraden, Gamping, Sleman', phone: '', parentName: 'Pinto Widarmono', parentPhone: phoneStr('0895355830403'), instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S006', nis: 'DMC-BIO-006', name: 'Muhammad Airlangga', birthDate: '', birthPlace: '', gender: 'L', kelas: '2B', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S007', nis: 'DMC-BIO-007', name: 'Aylakiva Ghania Sahira Desetia', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },

  // === GITAR - SD Tegalrejo 1 ===
  { id: 'S008', nis: 'DMC-GTR-001', name: 'Verizha Aura Queen', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: 'TR 4/109 Bener RT 09/RW03 Yogyakarta', phone: '', parentName: 'Fitara', parentPhone: phoneStr('0882005277983'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S009', nis: 'DMC-GTR-002', name: 'Mayhilda Adelva Putry Darmawi', birthDate: '', birthPlace: '', gender: 'P', kelas: '2B', address: 'Sidomulyo TR 4 RT 26 RW 004 Bener, Tegalrejo, Yogyakarta', phone: '', parentName: 'Veri S', parentPhone: phoneStr('087839115050'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S010', nis: 'DMC-GTR-003', name: 'Keyna Surya Anindita', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: 'Jl Harjuna No.77A Ngestiharjo Kasihan Bantul', phone: '', parentName: '', parentPhone: phoneStr('081225186554'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S011', nis: 'DMC-GTR-004', name: 'Azalea Maharani Oase Bumi', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: 'Jl Tegalmulyo RT 11 RW 02 No.18 Yogyakarta', phone: '', parentName: 'Dyah Anggraini', parentPhone: phoneStr('082211914300'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S012', nis: 'DMC-GTR-005', name: 'Shofia Yasmeen Nugraha', birthDate: '', birthPlace: '', gender: 'P', kelas: '4B', address: 'Jl Jambon B3 PRPIP No. D1', phone: '', parentName: 'Izah Zakiyawah', parentPhone: phoneStr('081286222742'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S013', nis: 'DMC-GTR-006', name: 'Manuella Chelsea Anindya', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: 'Jatimulyo TR1/164 RT 08 RW 02', phone: '', parentName: 'Dwi M', parentPhone: phoneStr('085642370637'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S014', nis: 'DMC-GTR-007', name: 'Aqila Timy Azahwa', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Tegalrejo TR 3/394', phone: '', parentName: 'Teguh W', parentPhone: phoneStr('0895333351094'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S015', nis: 'DMC-GTR-008', name: 'Tania Cathilin Humaira Bhadrawi', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Perum Soto Sawah, Jalan Soragan No AA-3 Yogyakarta', phone: '', parentName: 'Anggraini E.D', parentPhone: phoneStr('089607158211'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S016', nis: 'DMC-GTR-009', name: 'Safana Arafa', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Jl Godean KM 6 No 9', phone: '', parentName: 'Susi Liherni', parentPhone: phoneStr('087838227779'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S017', nis: 'DMC-GTR-010', name: 'Fadella Maureen Widsandika', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Cokrowijayan RT 03 RW 18 Banyuraden, Gamping, Sleman', phone: '', parentName: 'Santi Ariy', parentPhone: phoneStr('081329825136'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S018', nis: 'DMC-GTR-011', name: 'Theocetta Abizar Gaza', birthDate: '', birthPlace: '', gender: 'L', kelas: '2A', address: 'Jl Titi Bumi Timur No.1A', phone: '', parentName: 'Fauzia Intan', parentPhone: phoneStr('08179412002'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S019', nis: 'DMC-GTR-012', name: 'Aditya Galang Syaputra', birthDate: '', birthPlace: '', gender: 'L', kelas: '2A', address: 'Bangunrejo TR 1/1474 RT59 RW 13 Kricak, Tegalrejo', phone: '', parentName: 'Dwi Ika', parentPhone: phoneStr('0895411141149'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S020', nis: 'DMC-GTR-013', name: 'Gibran Abdillah Rayendra', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Kaliabu Kidul No.16 RT 05 / RW 13 Gamping Sleman', phone: '', parentName: 'Latifa.A', parentPhone: phoneStr('081575604379'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S021', nis: 'DMC-GTR-014', name: 'Heaven Valiant', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Sidomulyo TR 4/315 Bener Tegalrejo Yogyakarta', phone: '', parentName: 'Th Widyastuti', parentPhone: phoneStr('08164226694'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S022', nis: 'DMC-GTR-015', name: 'Jason Jordan Ginoga', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Modinan RT 12 RW 22 Gamping Sleman', phone: '', parentName: 'Sandy L Ginoga', parentPhone: phoneStr('081802745726'), instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S023', nis: 'DMC-GTR-016', name: 'Dewi Darma Putri', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S024', nis: 'DMC-GTR-017', name: 'Nabila Shafa Nur Fadila', birthDate: '', birthPlace: '', gender: 'P', kelas: '5B', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Gitar'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },

  // === PIANO - SD Tegalrejo 1 ===
  { id: 'S025', nis: 'DMC-PNO-001', name: 'Meysha Vanya Ayuningtyas', birthDate: '', birthPlace: '', gender: 'P', kelas: '4A', address: 'Kenteng RT 06 RW 02 Nogotirto Sleman', phone: '', parentName: 'Suryaningtyas', parentPhone: phoneStr('085755856990'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S026', nis: 'DMC-PNO-002', name: 'Janitra Alula Candrakinasih', birthDate: '', birthPlace: '', gender: 'P', kelas: '4A', address: 'Perum Griya Arga Permai Jl Merbabu Blok F-01 RT 04 RW 34 Kwarasan Nogotirto Sleman', phone: '', parentName: 'Rila.A.R', parentPhone: phoneStr('0816348366'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S027', nis: 'DMC-PNO-003', name: 'Ayunda Arrum Ramadani', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Perum Green Garden P52 Yogyakarta', phone: '', parentName: '', parentPhone: phoneStr('082324081437'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S028', nis: 'DMC-PNO-004', name: 'Tanaya Laquitta Edeline', birthDate: '', birthPlace: '', gender: 'P', kelas: '2B', address: 'Jatimulyo RT 06 RW 02', phone: '', parentName: 'Femi', parentPhone: phoneStr('089652056381'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S029', nis: 'DMC-PNO-005', name: 'Raisa Yamine Putulayang', birthDate: '', birthPlace: '', gender: 'P', kelas: '2B', address: 'Perum Jongkang Nogotirto Gamping Sleman', phone: '', parentName: 'Sinta PS', parentPhone: phoneStr('082134415882'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S030', nis: 'DMC-PNO-006', name: 'Sasikirana Sahwahita Anilatanu', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: 'Jl Soragan Ngestiharjo Kasihan Bantul', phone: '', parentName: 'Tommy', parentPhone: phoneStr('085740002517'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S031', nis: 'DMC-PNO-007', name: 'Jasinda Kayana Putri Ginoga', birthDate: '', birthPlace: '', gender: 'P', kelas: '4B', address: 'Modinan, RT12 RW22 Gamping Sleman', phone: '', parentName: 'Sandy L Ginoga', parentPhone: phoneStr('087802745726'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S032', nis: 'DMC-PNO-008', name: 'Alvano Efranda Ciko', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Jatimulyo TR 1/371 RT 10 RW 03', phone: '', parentName: 'Lusia M', parentPhone: phoneStr('081326477827'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S033', nis: 'DMC-PNO-009', name: 'Juna Nathan Al Rasya', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Pingit JT 1/226', phone: '', parentName: 'Haryanti', parentPhone: phoneStr('082327744610'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S034', nis: 'DMC-PNO-010', name: 'Alviandra Arganta Yuda Nugraha', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Jl Pramuka gang Tawes No.12 Candran Sidoarom Godean', phone: '', parentName: 'Tri Supatmiatun', parentPhone: phoneStr('082324077120'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S035', nis: 'DMC-PNO-011', name: 'Attayasa Naufal Additaris', birthDate: '', birthPlace: '', gender: 'L', kelas: '3A', address: 'Sidomulyo RT 13 RW 04 Bener', phone: '', parentName: 'Vitriarsih Rahayu', parentPhone: phoneStr('085770445187'), instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S036', nis: 'DMC-PNO-012', name: 'Kenes Dechanisa', birthDate: '', birthPlace: '', gender: 'P', kelas: '3B', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Piano'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },

  // === VOCAL - SD Tegalrejo 1 ===
  { id: 'S037', nis: 'DMC-VKL-001', name: 'Felicia Vania S.A', birthDate: '', birthPlace: '', gender: 'P', kelas: '3A', address: 'Tegalrejo TR3/1106 Yogyakarta', phone: '', parentName: 'Windi Supriyani', parentPhone: phoneStr('087889966766'), instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'inactive' },
  { id: 'S038', nis: 'DMC-VKL-002', name: 'Pambajeng Mehrunnisa Gayatri', birthDate: '', birthPlace: '', gender: 'P', kelas: '1B', address: 'Bener TR 4/180 RT 03 RW 01 Tegalrejo, Yogyakarta', phone: '', parentName: 'Rita Setya', parentPhone: phoneStr('08562625568'), instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S039', nis: 'DMC-VKL-003', name: 'Iqlima Almeera Ariwibowo', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Cakrawijayan RT 04 RW 18 Banyuraden, Gamping, Sleman', phone: '', parentName: 'Wahyu', parentPhone: phoneStr('08125056816'), instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S040', nis: 'DMC-VKL-004', name: 'Kalea Azka Daniela', birthDate: '', birthPlace: '', gender: 'P', kelas: '5A', address: 'Tompeyan RT 004 RW 002 TR 3/23', phone: '', parentName: '', parentPhone: phoneStr('081804128020'), instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S041', nis: 'DMC-VKL-005', name: 'Jessica Cyintia Dewi', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: 'Rajek Wetan Tirtoadi Mlati Sleman', phone: '', parentName: 'Suharyadi', parentPhone: phoneStr('0895380211229'), instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S042', nis: 'DMC-VKL-006', name: 'Nadin Salwa Khairunnisa', birthDate: '', birthPlace: '', gender: 'P', kelas: '2A', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S043', nis: 'DMC-VKL-007', name: 'Assyifa Nur Khasanah', birthDate: '', birthPlace: '', gender: 'P', kelas: '6A', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S044', nis: 'DMC-VKL-008', name: 'Regina A.M.B', birthDate: '', birthPlace: '', gender: 'P', kelas: '6B', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Vokal'], level: 'Dasar', schoolId: 'SCH001', enrollDate: '2024-08-09', status: 'active' },

  // === BIOLA - SD Bopkri Gondolayu (Bogota) ===
  { id: 'S045', nis: 'DMC-BIO-008', name: 'Gabriel Mahaga Wisanggeni', birthDate: '', birthPlace: '', gender: 'L', kelas: '2.1', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH002', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S046', nis: 'DMC-BIO-009', name: 'Prisha Rotua Vionita Utomo', birthDate: '', birthPlace: '', gender: 'P', kelas: '2.2', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH002', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S047', nis: 'DMC-BIO-010', name: 'Livia Putri Permana', birthDate: '', birthPlace: '', gender: 'P', kelas: '3.1', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH002', enrollDate: '2024-08-09', status: 'active' },
  { id: 'S048', nis: 'DMC-BIO-011', name: 'Elvira Nathania Helsa', birthDate: '', birthPlace: '', gender: 'P', kelas: '5.1', address: '', phone: '', parentName: '', parentPhone: '', instruments: ['Biola'], level: 'Dasar', schoolId: 'SCH002', enrollDate: '2024-08-09', status: 'active' },
];
