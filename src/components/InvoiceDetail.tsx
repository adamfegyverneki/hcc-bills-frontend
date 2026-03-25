import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Check, Trash2, X, Info, User, FileText, ZoomIn, ZoomOut, Maximize2, AlertCircle, Edit3, Car } from 'lucide-react';
import { Invoice } from '../types';
import { Badge } from './Badge';
import { motion, AnimatePresence } from 'motion/react';

interface InvoiceDetailProps {
  invoice: Invoice;
  onBack: () => void;
  onSave: (invoice: Invoice) => void;
}

export function InvoiceDetail({ invoice, onBack, onSave }: InvoiceDetailProps) {
  const [formData, setFormData] = useState<Partial<Invoice>>({ 
    ...invoice 
  });
  const [showDiscardModal, setShowDiscardModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  const europeanCurrencies = [
    'ALL', 'AMD', 'AZN', 'BYN', 'BAM', 'BGN', 'CZK', 'DKK', 'GEL', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'SEK', 'TRY', 'UAH'
  ].sort();

  const countries = [
    { code: 'HU', name: 'Magyarország' },
    { code: 'AT', name: 'Ausztria' },
    { code: 'DE', name: 'Németország' },
    { code: 'SK', name: 'Szlovákia' },
    { code: 'RO', name: 'Románia' },
    { code: 'HR', name: 'Horvátország' },
    { code: 'SI', name: 'Szlovénia' },
    { code: 'IT', name: 'Olaszország' },
    { code: 'FR', name: 'Franciaország' },
    { code: 'ES', name: 'Spanyolország' },
    { code: 'BE', name: 'Belgium' },
    { code: 'NL', name: 'Hollandia' },
    { code: 'LU', name: 'Luxemburg' },
    { code: 'PL', name: 'Lengyelország' },
    { code: 'CZ', name: 'Csehország' },
  ].sort((a, b) => a.name.localeCompare(b.name));

  const requiredFields = useMemo(() => {
    const baseFields = [
      {key: 'licensePlate', label: 'Rendszám'},
      { key: 'country', label: 'Ország' },
      { key: 'date', label: 'Dátum' },
      { key: 'documentType', label: 'Dokumentumtípus' },
      { key: 'groupCode', label: 'Csoportkód' },
      { key: 'groupDate', label: 'Csoport dátuma' },
    ];

    if (formData.documentType === 'Bizonylat') {
      return [
        ...baseFields,
        { key: 'expenseType', label: 'Költségtípus' },
        { key: 'netAmount', label: 'Nettó összeg' },
        { key: 'vatPercent', label: 'ÁFA' },
        { key: 'grossAmount', label: 'Bruttó összeg' },
        { key: 'currency', label: 'Pénznem' },
        { key: 'paymentMethod', label: 'Fizetési mód' },
      ];
    }

    return baseFields;
  }, [formData.documentType]);

  const missingFields = useMemo(() => {
    return requiredFields
      .filter(f => {
        const val = formData[f.key as keyof Invoice];
        return val === undefined || val === null || val === '';
      })
      .map(f => f.label);
  }, [formData, requiredFields]);

  const isFieldMissing = (key: keyof Invoice) => {
    const val = formData[key];
    return val === undefined || val === null || val === '';
  };

  const handleApprove = async () => {
    if (missingFields.length > 0) return;
    
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    onSave({ ...formData, status: 'Approved' } as Invoice);
    setIsSaving(false);
  };

  const handleDiscard = () => {
    setShowDiscardModal(true);
  };

  const confirmDiscard = () => {
    onSave({ ...invoice, status: 'Error' } as Invoice);
    setShowDiscardModal(false);
  };

  const inputClass = (key: keyof Invoice) => `
    w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors
    ${isFieldMissing(key) ? 'bg-rose-50 border-rose-200' : 'bg-white border-neutral-200'}
  `;

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-neutral-200 px-6 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors text-neutral-500"
            title="Vissza a listához"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-neutral-200" />
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">{invoice.fileName}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-neutral-500">ID: {invoice.id}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel: Document Viewer */}
        <div className="w-[40%] bg-neutral-100 border-r border-neutral-200 flex flex-col relative">
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <button className="p-2 bg-white/90 backdrop-blur shadow-sm rounded-lg hover:bg-white transition-colors border border-neutral-200">
              <ZoomIn className="w-4 h-4 text-neutral-600" />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur shadow-sm rounded-lg hover:bg-white transition-colors border border-neutral-200">
              <ZoomOut className="w-4 h-4 text-neutral-600" />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur shadow-sm rounded-lg hover:bg-white transition-colors border border-neutral-200">
              <Maximize2 className="w-4 h-4 text-neutral-600" />
            </button>
          </div>
          
          <div className="flex-1 overflow-auto p-8 flex items-start justify-center">
            <div className="bg-white shadow-2xl rounded-sm border border-neutral-300 max-w-full">
              <img 
                src={invoice.documentUrl} 
                alt="Számla dokumentum" 
                className="max-w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Right Panel: Form */}
        <div className="flex-1 overflow-y-auto bg-white p-8 relative">
          <div className="absolute top-8 right-8">
            <Badge status={invoice.status} className="text-sm px-3 py-1" />
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Driver Info Card */}
            <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200 mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-0.5">Beküldő sofőr</div>
                  <div className="font-semibold text-neutral-900">{invoice.driver.name}</div>
                  <div className="text-sm text-neutral-500">{invoice.driver.email}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-0.5">Rendszám</div>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all focus-within:ring-2 focus-within:ring-indigo-500 ${
                  isFieldMissing('licensePlate') ? 'bg-rose-50 border-rose-200' : 'bg-white border-neutral-200'
                }`}>
                  <Car className="w-4 h-4 text-neutral-400" />
                  <input 
                    type="text"
                    value={formData.licensePlate || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, licensePlate: e.target.value }))}
                    className="bg-transparent border-none p-0 text-neutral-900 font-bold text-sm focus:outline-none w-24"
                    placeholder="ABC-123"
                  />
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <section className="mb-10">
              <div className="grid grid-cols-12 gap-x-6 gap-y-6">
                {/* Top Row */}
                <div className="col-span-4 space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                    Dátum
                    {isFieldMissing('date') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                  </label>
                  <input 
                    type="date"
                    value={formData.date || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className={inputClass('date')}
                  />
                </div>
                <div className="col-span-5 space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                    Dokumentumtípus
                    {isFieldMissing('documentType') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                  </label>
                  <select 
                    value={formData.documentType || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, documentType: e.target.value }))}
                    className={inputClass('documentType')}
                  >
                    <option value="">Válasszon...</option>
                    <option value="Elszámoló sheet">Elszámoló sheet</option>
                    <option value="Quality sheet">Quality sheet</option>
                    <option value="Meal sheet">Meal sheet</option>
                    <option value="Bizonylat">Bizonylat</option>
                    <option value="Egyéb">Egyéb</option>
                  </select>
                </div>
                <div className="col-span-3 space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                    Ország
                    {isFieldMissing('country') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                  </label>
                  <select 
                    value={formData.country || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                    className={inputClass('country')}
                  >
                    <option value="">...</option>
                    {countries.map(c => (
                      <option key={c.code} value={c.code}>{c.code}</option>
                    ))}
                  </select>
                </div>

                {/* Second Row */}
                <div className="col-span-6 space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                    Csoportkód
                    {isFieldMissing('groupCode') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                  </label>
                  <input 
                    type="text"
                    value={formData.groupCode || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, groupCode: e.target.value }))}
                    className={inputClass('groupCode')}
                    placeholder="pl. T-2024-001"
                  />
                </div>
                <div className="col-span-6 space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                    Csoport dátuma
                    {isFieldMissing('groupDate') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                  </label>
                  <input 
                    type="date"
                    value={formData.groupDate || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, groupDate: e.target.value }))}
                    className={inputClass('groupDate')}
                  />
                </div>

                {/* Conditional Fields for Bizonylat */}
                {formData.documentType === 'Bizonylat' && (
                  <>
                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        Költségtípus
                        {isFieldMissing('expenseType') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <select 
                        value={formData.expenseType || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, expenseType: e.target.value }))}
                        className={inputClass('expenseType')}
                      >
                        <option value="">Válasszon...</option>
                        <option value="Szállás">Szállás</option>
                        <option value="Reggeli">Reggeli</option>
                        <option value="Tisztító-takarítószer/takarító eszköz">Tisztító-takarítószer</option>
                        <option value="Tankolás">Tankolás</option>
                        <option value="Német adó">Német adó</option>
                        <option value="Parkolás/permit">Parkolás/permit</option>
                        <option value="Taxi">Taxi</option>
                        <option value="Útdíj">Útdíj</option>
                        <option value="Útdíj box">Útdíj box</option>
                        <option value="Egyéb">Egyéb</option>
                      </select>
                    </div>
                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        Fizetési mód
                        {isFieldMissing('paymentMethod') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <select 
                        value={formData.paymentMethod || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                        className={inputClass('paymentMethod')}
                      >
                        <option value="">Válasszon...</option>
                        <option value="Kp">Készpénz (Kp)</option>
                        <option value="CSOB">CSOB</option>
                        <option value="Céges kártya">Céges kártya</option>
                        <option value="Céges">Céges</option>
                      </select>
                    </div>

                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        Nettó összeg
                        {isFieldMissing('netAmount') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <input 
                        type="number"
                        value={formData.netAmount || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, netAmount: parseFloat(e.target.value) || null }))}
                        className={inputClass('netAmount')}
                      />
                    </div>
                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        Bruttó összeg
                        {isFieldMissing('grossAmount') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <input 
                        type="number"
                        value={formData.grossAmount || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, grossAmount: parseFloat(e.target.value) || 0 }))}
                        className={inputClass('grossAmount')}
                      />
                    </div>

                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        ÁFA
                        {isFieldMissing('vatPercent') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <input 
                        type="number"
                        value={formData.vatPercent || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, vatPercent: parseFloat(e.target.value) || null }))}
                        className={inputClass('vatPercent')}
                      />
                    </div>
                    <div className="col-span-6 space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500 flex justify-between">
                        Pénznem
                        {isFieldMissing('currency') && <span className="text-rose-500 text-[10px] uppercase tracking-tighter">Kötelező</span>}
                      </label>
                      <select 
                        value={formData.currency || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                        className={inputClass('currency')}
                      >
                        <option value="">Válasszon...</option>
                        <option value="EUR">EUR</option>
                        <option value="HUF">HUF</option>
                        <option value="CHF">CHF</option>
                        <option value="GBP">GBP</option>
                        <option disabled>──────────</option>
                        {europeanCurrencies.map(curr => (
                          <option key={curr} value={curr}>{curr}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* Validation Warning */}
            {missingFields.length > 0 && (
              <div className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-rose-900">Hiányzó kötelező mezők</div>
                  <div className="text-xs text-rose-700 mt-1">
                    A jóváhagyáshoz töltse ki az alábbi mezőket: {missingFields.join(', ')}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Actions */}
      <footer className="h-20 border-t border-neutral-200 px-8 flex items-center justify-end bg-white shrink-0 gap-4">
        <button 
          onClick={handleDiscard}
          title="Tétel eldobása és hiba státuszba helyezése"
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-rose-600 border border-rose-200 rounded-xl hover:bg-rose-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Eldobás
        </button>
        <button 
          onClick={handleApprove}
          title={missingFields.length > 0 ? `Hiányzó mezők: ${missingFields.join(', ')}` : "Tétel jóváhagyása"}
          disabled={missingFields.length > 0 || isSaving}
          className={`flex items-center gap-2 px-8 py-2.5 text-sm font-semibold rounded-xl transition-all ${
            missingFields.length === 0 && !isSaving
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95' 
              : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
          }`}
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Check className="w-5 h-5" />
          )}
          Jóváhagyás
        </button>
      </footer>

      {/* Discard Confirmation Modal */}
      <AnimatePresence>
        {showDiscardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDiscardModal(false)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
            >
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-6">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Biztosan eldobja a tételt?</h3>
              <p className="text-neutral-500 mb-8">A tétel nem kerül jóváhagyásra, és hiba státuszba kerül. Ez a művelet nem vonható vissza.</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDiscardModal(false)}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-neutral-600 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition-colors"
                >
                  Mégse
                </button>
                <button 
                  onClick={confirmDiscard}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-rose-600 rounded-xl hover:bg-rose-700 transition-colors"
                >
                  Igen, eldobom
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
