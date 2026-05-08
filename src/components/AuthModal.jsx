import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthModal() {
  const { showLoginModal, setShowLoginModal, handleLogin, loading } = useApp();

  return (
    <AnimatePresence>
      {showLoginModal && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowLoginModal(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative glass-card rounded-2xl max-w-sm w-full p-8 text-center overflow-hidden gradient-border"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

            {/* Close */}
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5 glow-emerald">
              <TrendingUp className="w-8 h-8 text-emerald-400" strokeWidth={1.5} />
            </div>

            <h2
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Masuk ke CuanAcademy
            </h2>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Lanjutkan perjalanan investasi Anda dan akses semua materi eksklusif dari para pakar pasar modal.
            </p>

            <motion.button
              onClick={handleLogin}
              disabled={loading}
              className="w-full btn-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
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
                  Memproses...
                </span>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Simulasi Login
                </>
              )}
            </motion.button>

            <p className="text-xs text-slate-600 mt-4">
              Demo mode — tidak perlu email atau password
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
