import { useState } from 'react';
import { Search, FilterX, ChevronRight, Calendar, AlertCircle, ChevronDown, Check } from 'lucide-react';
import { Invoice, InvoiceStatus } from '../types';
import { Badge } from './Badge';
import { motion, AnimatePresence } from 'motion/react';

interface InvoiceListProps {
  invoices: Invoice[];
  onSelect: (id: string) => void;
  filters: {
    fromDate: string;
    setFromDate: (val: string) => void;
    toDate: string;
    setToDate: (val: string) => void;
    status: InvoiceStatus | 'All';
    setStatus: (val: InvoiceStatus | 'All') => void;
    expenseType: string | 'All';
    setExpenseType: (val: string | 'All') => void;
    search: string;
    setSearch: (val: string) => void;
  };
}

export function InvoiceList({ invoices, onSelect, filters }: InvoiceListProps) {
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  
  const statuses: (InvoiceStatus | 'All')[] = ['All', 'Pending', 'Approved', 'Extraction Failed', 'Error'];
  const expenseTypes = ['All', 'Szállás', 'Reggeli', 'Tisztító-takarítószer/takarító eszköz', 'Tankolás', 'Német adó', 'Parkolás/permit', 'Taxi', 'Útdíj', 'Útdíj box', 'Egyéb'];

  const clearFilters = () => {
    filters.setFromDate('');
    filters.setToDate(new Date().toISOString().split('T')[0]);
    filters.setStatus('Pending');
    filters.setExpenseType('All');
    filters.setSearch('');
  };

  const getStatusLabel = (s: InvoiceStatus | 'All') => {
    if (s === 'All') return 'Összes';
    if (s === 'Pending') return 'Függőben';
    if (s === 'Approved') return 'Jóváhagyva';
    if (s === 'Extraction Failed') return 'Sikertelen';
    return 'Hiba';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Számlák</h1>
        <p className="text-neutral-500 mt-1">Számlák ellenőrzése és jóváhagyása</p>
      </header>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm mb-6 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input 
            type="text"
            placeholder="Keresés sofőr szerint..."
            value={filters.search}
            onChange={(e) => filters.setSearch(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="h-8 w-px bg-neutral-200 hidden md:block" />

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400 uppercase">Dátum:</span>
            <input 
              type="date"
              value={filters.fromDate}
              onChange={(e) => filters.setFromDate(e.target.value)}
              className="bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <span className="text-neutral-300">-</span>
            <input 
              type="date"
              value={filters.toDate}
              onChange={(e) => filters.setToDate(e.target.value)}
              className="bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <button 
          onClick={clearFilters}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-50 rounded-lg transition-colors ml-auto"
        >
          <FilterX className="w-4 h-4" />
          Szűrők törlése
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        {invoices.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-bottom border-neutral-200">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 w-24">Előnézet</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Sofőr</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Dátum</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 relative">
                  <button 
                    onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
                    className="flex items-center gap-1 hover:text-neutral-600 transition-colors uppercase tracking-wider"
                  >
                    Költségtípus
                    <ChevronDown className={`w-3 h-3 transition-transform ${isTypeDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isTypeDropdownOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setIsTypeDropdownOpen(false)} 
                        />
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-6 top-full mt-1 z-20 w-64 bg-white rounded-xl shadow-xl border border-neutral-200 py-2 overflow-y-auto max-h-64"
                        >
                          {expenseTypes.map(t => (
                            <button
                              key={t}
                              onClick={() => {
                                filters.setExpenseType(t);
                                setIsTypeDropdownOpen(false);
                              }}
                              className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors ${
                                filters.expenseType === t 
                                  ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                                  : 'text-neutral-600 hover:bg-neutral-50'
                              }`}
                            >
                              {t === 'All' ? 'Összes' : t}
                              {filters.expenseType === t && <Check className="w-4 h-4" />}
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 text-right">Bruttó összeg</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 relative">
                  <button 
                    onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                    className="flex items-center gap-1 hover:text-neutral-600 transition-colors uppercase tracking-wider"
                  >
                    Státusz
                    <ChevronDown className={`w-3 h-3 transition-transform ${isStatusDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isStatusDropdownOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setIsStatusDropdownOpen(false)} 
                        />
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-6 top-full mt-1 z-20 w-48 bg-white rounded-xl shadow-xl border border-neutral-200 py-2 overflow-hidden"
                        >
                          {statuses.map(s => (
                            <button
                              key={s}
                              onClick={() => {
                                filters.setStatus(s);
                                setIsStatusDropdownOpen(false);
                              }}
                              className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors ${
                                filters.status === s 
                                  ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                                  : 'text-neutral-600 hover:bg-neutral-50'
                              }`}
                            >
                              {getStatusLabel(s)}
                              {filters.status === s && <Check className="w-4 h-4" />}
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </th>
                <th className="px-6 py-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {invoices.map((inv) => (
                <tr 
                  key={inv.id}
                  onClick={() => onSelect(inv.id)}
                  className="group hover:bg-indigo-50/30 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 outline-none"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onSelect(inv.id)}
                >
                  <td className="px-6 py-4">
                    <div className="w-12 h-16 bg-neutral-100 rounded border border-neutral-200 overflow-hidden shadow-sm">
                      <img src={inv.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-neutral-900">{inv.driver.name}</div>
                    <div className="text-xs text-neutral-500">{inv.driver.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600 tabular-nums">
                    {inv.date}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600">
                    {inv.expenseType || inv.documentType}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-neutral-900 text-right tabular-nums">
                    {(inv.grossAmount || 0).toLocaleString('hu-HU')} {inv.currency}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={inv.status} />
                  </td>
                  <td className="px-6 py-4 text-neutral-300 group-hover:text-indigo-500 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center px-6">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-neutral-300" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900">Nincs megjeleníthető tétel</h3>
            <p className="text-neutral-500 max-w-xs mt-2">Próbálja meg módosítani a szűrőket vagy a keresési feltételeket.</p>
            <button 
              onClick={clearFilters}
              className="mt-6 text-indigo-600 font-medium hover:underline"
            >
              Szűrők alaphelyzetbe állítása
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
