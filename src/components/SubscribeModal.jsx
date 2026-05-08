import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Zap, Star, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PACKAGES = [
  {
    id: '1y',
    label: 'Paket 1 Tahun',
    price: 'Rp 1.500.000',
    perMonth: 'Rp 125.000/bln',
    badge: null,
    icon: Star,
  },
  {
    id: '2y',
    label: 'Paket 2 Tahun',
    price: 'Rp 2.500.000',
    perMonth: 'Rp 104.000/bln',
    badge: 'Hemat 16%',
    badgeColor: 'badge-emerald',
    icon: Zap,
  },
  {
    id: '3y',
    label: 'Paket 3 Tahun',
    price: 'Rp 3.000.000',
    perMonth: 'Rp 83.000/bln',
    badge: '★ Best Value — Hemat 33%',
    badgeColor: 'badge-gold',
    icon: Crown,
  },
];

const BENEFITS = [
  'Akses 13+ kursus video premium',
  'Update materi seumur hidup',
  'Sertifikat resmi CuanAcademy',
  'Live Q&A bulanan dengan instruktur',
  'Komunitas eksklusif investor',
  'Tools analisis saham gratis',
];

export default function SubscribeModal() {
  const { showSubscribeModal, setShowSubscribeModal, handleSubscribe, loading } = useApp();
  const [selected, setSelected] = useState('2y');

  return (
    <AnimatePresence>
      {showSubscribeModal && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setShowSubscribeModal(false)}
          />

          <motion.div
            className="relative glass-card rounded-2xl max-w-md w-full overflow-hidden gradient-border"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {/* Top gradient bar */}
            <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-gold-500 to-emerald-600" />

            <div className="p-6">
              <button
                onClick={() => setShowSubscribeModal(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 badge badge-gold mb-3">
                  <Crown className="w-3 h-3" /> Premium Access
                </div>
                <h2
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Pilih Paket Belajar
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  Buka semua materi premium dari para pakar pasar modal
                </p>
              </div>

              {/* Package selector */}
              <div className="space-y-2.5 mb-5">
                {PACKAGES.map(pkg => {
                  const Icon = pkg.icon;
                  const isSelected = selected === pkg.id;
                  return (
                    <motion.button
                      key={pkg.id}
                      onClick={() => setSelected(pkg.id)}
                      className={`relative w-full p-4 rounded-xl border text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-emerald-500/50 bg-emerald-500/8'
                          : 'border-white/8 bg-white/3 hover:border-white/15'
                      }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      {pkg.badge && (
                        <span className={`absolute -top-2.5 right-3 badge ${pkg.badgeColor} text-[10px] py-0.5`}>
                          {pkg.badge}
                        </span>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isSelected ? 'bg-emerald-500/20' : 'bg-white/5'
                          }`}>
                            <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                          </div>
                          <div>
                            <div className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                              {pkg.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{pkg.perMonth}</div>
                          </div>
                        </div>
                        <div className={`text-base font-bold ${isSelected ? 'text-emerald-400' : 'text-slate-300'}`}>
                          {pkg.price}
                        </div>
                      </div>
                      {isSelected && (
                        <motion.div
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                        >
                          <div className="w-2 h-2 rounded-full bg-white" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Benefits */}
              <div className="bg-white/3 border border-white/6 rounded-xl p-4 mb-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Yang Anda Dapatkan</p>
                <ul className="space-y-2">
                  {BENEFITS.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                onClick={handleSubscribe}
                disabled={loading}
                className="w-full btn-primary py-3.5 rounded-xl text-base font-bold flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Memproses Pembayaran...
                  </span>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Simulasi Pembayaran
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-slate-600 mt-3">
                Demo mode — tidak ada transaksi nyata
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
