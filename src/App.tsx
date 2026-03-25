/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { InvoiceList } from './components/InvoiceList';
import { InvoiceDetail } from './components/InvoiceDetail';
import { Invoice, InvoiceStatus } from './types';
import { MOCK_INVOICES } from './mockData';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  
  // Filter states
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState<InvoiceStatus | 'All'>('Pending');
  const [filterExpenseType, setFilterExpenseType] = useState<string | 'All'>('All');
  const [filterSearch, setFilterSearch] = useState('');

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesFromDate = fromDate === '' || (inv.date || '') >= fromDate;
      const matchesToDate = toDate === '' || (inv.date || '') <= toDate;
      const matchesStatus = filterStatus === 'All' || inv.status === filterStatus;
      const matchesType = filterExpenseType === 'All' || inv.expenseType === filterExpenseType;
      const matchesSearch = inv.driver.name.toLowerCase().includes(filterSearch.toLowerCase());
      
      return matchesFromDate && matchesToDate && matchesStatus && matchesType && matchesSearch;
    });
  }, [invoices, fromDate, toDate, filterStatus, filterExpenseType, filterSearch]);

  const handleSelectInvoice = (id: string) => {
    setSelectedInvoiceId(id);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedInvoiceId(null);
  };

  const handleUpdateInvoice = (updatedInvoice: Invoice) => {
    setInvoices(prev => prev.map(inv => inv.id === updatedInvoice.id ? updatedInvoice : inv));
    handleBackToList();
  };

  const selectedInvoice = useMemo(() => 
    invoices.find(inv => inv.id === selectedInvoiceId), 
    [invoices, selectedInvoiceId]
  );

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-indigo-100">
      <AnimatePresence mode="wait">
        {currentView === 'list' ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <InvoiceList 
              invoices={filteredInvoices}
              onSelect={handleSelectInvoice}
              filters={{
                fromDate,
                setFromDate,
                toDate,
                setToDate,
                status: filterStatus,
                setStatus: setFilterStatus,
                expenseType: filterExpenseType,
                setExpenseType: setFilterExpenseType,
                search: filterSearch,
                setSearch: setFilterSearch
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {selectedInvoice && (
              <InvoiceDetail 
                invoice={selectedInvoice} 
                onBack={handleBackToList}
                onSave={handleUpdateInvoice}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
