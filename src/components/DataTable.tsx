import { type ReactNode, useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface Column {
  key: string;
  label: string;
  render?: (item: any) => ReactNode;
}

interface Props {
  columns: Column[];
  data: any[];
  searchKeys?: string[];
  actions?: (item: any) => ReactNode;
  pageSize?: number;
}

export default function DataTable({ columns, data, searchKeys = [], actions, pageSize = 10 }: Props) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  const filtered = searchKeys.length > 0 && search
    ? data.filter(item => searchKeys.some(k => String(item[k] || '').toLowerCase().includes(search.toLowerCase())))
    : data;

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <div>
      {searchKeys.length > 0 && (
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            placeholder="Cari..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none"
          />
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-gray-200 -mx-1 px-1 scrollbar-thin">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">No</th>
              {columns.map(col => (
                <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{col.label}</th>
              ))}
              {actions && <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paged.length === 0 ? (
              <tr><td colSpan={columns.length + (actions ? 2 : 1)} className="px-4 py-8 text-center text-gray-400">Tidak ada data</td></tr>
            ) : (
              paged.map((item, i) => (
                <tr key={String(item.id || i)} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{page * pageSize + i + 1}</td>
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3 text-gray-700">
                      {col.render ? col.render(item) : String(item[col.key] ?? '-')}
                    </td>
                  ))}
                  {actions && <td className="px-4 py-3 text-right">{actions(item)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>Menampilkan {page * pageSize + 1}-{Math.min((page + 1) * pageSize, filtered.length)} dari {filtered.length}</span>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
