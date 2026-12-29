import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Student, Teacher, ReportCard, Payment, SPPFormat, Compensation, Asset, Certificate } from '../types';
import { getItem, setItem } from '../utils/storage';
import { defaultSPPFormats, defaultStudents } from '../data/seed';

interface DataContextType {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  reportCards: ReportCard[];
  setReportCards: React.Dispatch<React.SetStateAction<ReportCard[]>>;
  payments: Payment[];
  setPayments: React.Dispatch<React.SetStateAction<Payment[]>>;
  sppFormats: SPPFormat[];
  setSppFormats: React.Dispatch<React.SetStateAction<SPPFormat[]>>;
  compensations: Compensation[];
  setCompensations: React.Dispatch<React.SetStateAction<Compensation[]>>;
  assets: Asset[];
  setAssets: React.Dispatch<React.SetStateAction<Asset[]>>;
  certificates: Certificate[];
  setCertificates: React.Dispatch<React.SetStateAction<Certificate[]>>;
}

const DataContext = createContext<DataContextType | null>(null);

function usePersisted<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => getItem<T>(key, fallback));
  useEffect(() => { setItem(key, state); }, [key, state]);
  return [state, setState];
}

const DATA_VERSION = '3';

function migrateIfNeeded() {
  const stored = localStorage.getItem('dolce_data_version');
  if (stored === '2') {
    for (const key of ['dolce_teachers', 'dolce_students']) {
      const raw = localStorage.getItem(key);
      if (raw) {
        try {
          const items = JSON.parse(raw);
          const migrated = items.map((t: Record<string, unknown>) => ({
            ...t,
            instruments: t.instruments || (t.instrument ? [t.instrument as string] : []),
          }));
          migrated.forEach((t: Record<string, unknown>) => delete t.instrument);
          localStorage.setItem(key, JSON.stringify(migrated));
        } catch { /* ignore parse errors */ }
      }
    }
    localStorage.setItem('dolce_data_version', DATA_VERSION);
  } else if (stored !== DATA_VERSION) {
    const keys = ['dolce_students', 'dolce_teachers', 'dolce_reports', 'dolce_payments', 'dolce_spp', 'dolce_compensations', 'dolce_assets', 'dolce_certificates'];
    keys.forEach(k => localStorage.removeItem(k));
    localStorage.setItem('dolce_data_version', DATA_VERSION);
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  migrateIfNeeded();

  const [students, setStudents] = usePersisted<Student[]>('dolce_students', defaultStudents);
  const [teachers, setTeachers] = usePersisted<Teacher[]>('dolce_teachers', []);
  const [reportCards, setReportCards] = usePersisted<ReportCard[]>('dolce_reports', []);
  const [payments, setPayments] = usePersisted<Payment[]>('dolce_payments', []);
  const [sppFormats, setSppFormats] = usePersisted<SPPFormat[]>('dolce_spp', defaultSPPFormats);
  const [compensations, setCompensations] = usePersisted<Compensation[]>('dolce_compensations', []);
  const [assets, setAssets] = usePersisted<Asset[]>('dolce_assets', []);
  const [certificates, setCertificates] = usePersisted<Certificate[]>('dolce_certificates', []);

  return (
    <DataContext.Provider value={{
      students, setStudents, teachers, setTeachers, reportCards, setReportCards,
      payments, setPayments, sppFormats, setSppFormats, compensations, setCompensations,
      assets, setAssets, certificates, setCertificates,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be inside DataProvider');
  return ctx;
}
