import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import SubscribeModal from './components/SubscribeModal';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CoursePlayer from './pages/CoursePlayer';
import Catalog from './pages/Catalog';
import { Info } from 'lucide-react';

const ToastNotification = () => {
  const { notification } = useApp();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-6 right-6 z-[150] glass border border-white/10 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3"
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
            notification.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
          }`}>
            <Info className="w-4 h-4" />
          </div>
          <p className="text-sm font-medium text-white">{notification.msg}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const MainLayout = () => {
  const { currentView, loading, user, showLoginModal } = useApp();

  if (loading && !user && !showLoginModal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#04080f]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-xl bg-emerald-500/20 animate-ping" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            </div>
          </div>
          <div className="text-emerald-400 font-bold tracking-widest text-sm font-display uppercase">
            Memuat CuanAcademy
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#04080f] text-slate-300 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Home />
            </motion.div>
          )}
          {currentView === 'catalog' && (
            <motion.div key="catalog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Catalog />
            </motion.div>
          )}
          {currentView === 'course' && (
            <motion.div key="course" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <CoursePlayer />
            </motion.div>
          )}
          {currentView === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      {currentView !== 'course' && (
        <footer className="border-t border-white/5 bg-[#0a0f1e] py-8 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
            <p>&copy; 2026 CuanAcademy. Premium E-Learning Pasar Modal Indonesia.</p>
          </div>
        </footer>
      )}

      <AuthModal />
      <SubscribeModal />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
