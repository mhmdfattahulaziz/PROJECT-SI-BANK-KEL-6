import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Zap, Star, Crown, ChevronLeft, CreditCard, QrCode, Building2, Wallet, ChevronRight, Copy, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PACKAGES = [
  { id: '1y', label: 'Paket 1 Tahun', price: 'Rp 1.500.000', perMonth: 'Rp 125.000/bln', badge: null, icon: Star },
  { id: '2y', label: 'Paket 2 Tahun', price: 'Rp 2.500.000', perMonth: 'Rp 104.000/bln', badge: 'Hemat 16%', badgeColor: 'badge-emerald', icon: Zap },
  { id: '3y', label: 'Paket 3 Tahun', price: 'Rp 3.000.000', perMonth: 'Rp 83.000/bln', badge: '★ Best Value — Hemat 33%', badgeColor: 'badge-gold', icon: Crown },
];

const METHODS = [
  { id: 'qris', label: 'QRIS', sub: 'Semua dompet digital & m-banking', icon: QrCode, popular: true },
  { id: 'gopay', label: 'GoPay', sub: 'Bayar via GoPay', icon: Wallet },
  { id: 'ovo', label: 'OVO', sub: 'Bayar via OVO', icon: Wallet },
  { id: 'transfer', label: 'Transfer Bank', sub: 'BCA · BNI · Mandiri · BRI', icon: Building2 },
  { id: 'card', label: 'Kartu Kredit/Debit', sub: 'Visa · Mastercard', icon: CreditCard },
];

const BENEFITS = [
  'Akses 13+ kursus video premium',
  'Update materi seumur hidup',
  'Sertifikat resmi CuanAcademy',
  'Live Q&A bulanan dengan instruktur',
  'Komunitas eksklusif investor',
];


export default function SubscribeModal() {
  const { showSubscribeModal, setShowSubscribeModal, handleSubscribe, loading } = useApp();
  const [selected, setSelected] = useState('2y');
  const [method, setMethod] = useState('qris');
  const [step, setStep] = useState(1); // 1=package, 2=payment, 3=confirm
  const [copied, setCopied] = useState(false);

  const selectedPkg = PACKAGES.find(p => p.id === selected);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setShowSubscribeModal(false);
    setTimeout(() => setStep(1), 300);
  };

  const handleConfirm = async () => {
    await handleSubscribe();
    setStep(1);
  };

  const bankDetails = {
    transfer: { bank: 'BCA', account: '1234567890', name: 'PT Cuan Akademi Indonesia' },
    gopay: { phone: '08123456789', name: 'CuanAcademy' },
    ovo: { phone: '08123456789', name: 'CuanAcademy' },
  };

  return (
    <AnimatePresence>
      {showSubscribeModal && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={handleClose} />

          <motion.div
            className="relative glass-card rounded-2xl w-full max-w-md overflow-hidden gradient-border flex flex-col"
            style={{ maxHeight: 'calc(100vh - 32px)' }}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {/* Top bar */}
            <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-gold-500 to-emerald-600 flex-shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 flex-shrink-0 border-b border-white/5">
              <div className="flex items-center gap-3">
                {step > 1 && (
                  <button onClick={() => setStep(s => s - 1)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    {[1,2,3].map(n => (
                      <div key={n} className={`h-1.5 rounded-full transition-all duration-300 ${n === step ? 'w-6 bg-emerald-400' : n < step ? 'w-4 bg-emerald-600' : 'w-4 bg-white/10'}`} />
                    ))}
                  </div>
                  <h2 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                    {step === 1 ? 'Pilih Paket Premium' : step === 2 ? 'Pilih Pembayaran' : 'Konfirmasi Pembayaran'}
                  </h2>
                </div>
              </div>
              <button onClick={handleClose} className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-6 py-4 space-y-4">

              {/* STEP 1: Package */}
              {step === 1 && (
                <>
                  <div className="space-y-2.5">
                    {PACKAGES.map(pkg => {
                      const Icon = pkg.icon;
                      const isSel = selected === pkg.id;
                      return (
                        <motion.button
                          key={pkg.id}
                          onClick={() => setSelected(pkg.id)}
                          className={`relative w-full p-4 rounded-xl border text-left transition-all duration-200 ${
                            isSel
                              ? 'border-emerald-500/50 bg-emerald-500/8'
                              : 'border-transparent bg-white/3 hover:border-white/10'
                          }`}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          {/* Badge — z-10 to float above gradient-border pseudo */}
                          {pkg.badge && (
                            <span className={`absolute -top-2.5 right-3 z-10 badge ${pkg.badgeColor} text-[10px] py-0.5 shadow-md`}>
                              {pkg.badge}
                            </span>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSel ? 'bg-emerald-500/20' : 'bg-white/5'}`}>
                                <Icon className={`w-4 h-4 ${isSel ? 'text-emerald-400' : 'text-slate-500'}`} />
                              </div>
                              <div>
                                <div className={`text-sm font-semibold ${isSel ? 'text-white' : 'text-slate-300'}`}>{pkg.label}</div>
                                <div className="text-xs text-slate-500 mt-0.5">{pkg.perMonth}</div>
                              </div>
                            </div>
                            <div className={`text-sm font-bold ${isSel ? 'text-emerald-400' : 'text-slate-300'}`}>{pkg.price}</div>
                          </div>
                          {isSel && (
                            <motion.div
                              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center"
                              initial={{ scale: 0 }} animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 400 }}
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            </motion.div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Benefits */}
                  <div className="bg-white/3 border border-white/6 rounded-xl p-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Yang Anda Dapatkan</p>
                    <ul className="space-y-2">
                      {BENEFITS.map((b, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* STEP 2: Payment Method */}
              {step === 2 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-slate-400">Paket dipilih:</span>
                    <span className="text-white font-semibold">{selectedPkg?.label} — {selectedPkg?.price}</span>
                  </div>
                  {METHODS.map(m => {
                    const Icon = m.icon;
                    const isSel = method === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`relative w-full p-4 rounded-xl border text-left transition-all duration-200 flex items-center gap-3 ${
                          isSel ? 'border-emerald-500/50 bg-emerald-500/8' : 'border-transparent bg-white/3 hover:border-white/10'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isSel ? 'bg-emerald-500/20' : 'bg-white/5'}`}>
                          <Icon className={`w-4 h-4 ${isSel ? 'text-emerald-400' : 'text-slate-400'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`text-sm font-semibold flex items-center gap-2 ${isSel ? 'text-white' : 'text-slate-300'}`}>
                            {m.label}
                            {m.popular && <span className="badge badge-gold text-[9px] py-0">Populer</span>}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">{m.sub}</div>
                        </div>
                        {isSel && <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0"><div className="w-1.5 h-1.5 rounded-full bg-white" /></div>}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 3: Confirm / QR */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="bg-white/3 border border-white/6 rounded-xl p-4 flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total Tagihan</span>
                    <span className="text-white font-bold text-base">{selectedPkg?.price}</span>
                  </div>

                  {method === 'qris' && (
                    <div className="text-center space-y-3">
                      <p className="text-xs text-slate-400">Scan QR ini dengan aplikasi pembayaran apapun</p>
                      <div className="bg-white rounded-2xl p-4 inline-block mx-auto">
                        <img src="/randomqr-256.png" alt="QRIS Code" className="w-44 h-44 object-contain rounded-lg" />
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">Berlaku selama <span className="text-emerald-400 font-semibold">10:00</span> menit</p>
                    </div>
                  )}

                  {method === 'transfer' && (
                    <div className="bg-white/3 border border-white/6 rounded-xl p-4 space-y-3">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Detail Transfer Bank BCA</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500">No. Rekening</p>
                          <p className="text-white font-bold font-mono text-lg tracking-widest">1234 5678 90</p>
                        </div>
                        <button onClick={() => handleCopy('1234567890')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-all">
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copied ? 'Tersalin' : 'Salin'}
                        </button>
                      </div>
                      <div><p className="text-xs text-slate-500">Atas Nama</p><p className="text-sm text-white">PT Cuan Akademi Indonesia</p></div>
                      <div><p className="text-xs text-slate-500">Bank</p><p className="text-sm text-white">Bank Central Asia (BCA)</p></div>
                    </div>
                  )}

                  {(method === 'gopay' || method === 'ovo') && (
                    <div className="bg-white/3 border border-white/6 rounded-xl p-4 space-y-3">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kirim ke {method === 'gopay' ? 'GoPay' : 'OVO'}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500">Nomor HP</p>
                          <p className="text-white font-bold font-mono text-lg tracking-widest">0812 3456 789</p>
                        </div>
                        <button onClick={() => handleCopy('08123456789')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-all">
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copied ? 'Tersalin' : 'Salin'}
                        </button>
                      </div>
                      <div><p className="text-xs text-slate-500">Nama</p><p className="text-sm text-white">CuanAcademy</p></div>
                    </div>
                  )}

                  {method === 'card' && (
                    <div className="bg-white/3 border border-white/6 rounded-xl p-4 space-y-3">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Detail Kartu</p>
                      <div className="space-y-2">
                        <input readOnly value="4111 1111 1111 1111" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none" />
                        <div className="grid grid-cols-2 gap-2">
                          <input readOnly value="12/28" className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none" />
                          <input readOnly value="***" className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none" />
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-600">* Mode demo — data kartu tidak diproses</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer CTA */}
            <div className="px-6 pb-5 pt-3 flex-shrink-0 border-t border-white/5">
              {step < 3 ? (
                <motion.button
                  onClick={() => setStep(s => s + 1)}
                  className="w-full btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {step === 1 ? 'Pilih Metode Pembayaran' : 'Lanjut ke Konfirmasi'}
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              ) : (
                <motion.button
                  onClick={handleConfirm}
                  disabled={loading}
                  className="w-full btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {loading ? (
                    <><motion.div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} /> Memverifikasi...</>
                  ) : (
                    <><CheckCircle className="w-4 h-4" /> Konfirmasi & Aktifkan Premium</>
                  )}
                </motion.button>
              )}
              <p className="text-center text-[10px] text-slate-600 mt-2">Demo mode — tidak ada transaksi nyata</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
