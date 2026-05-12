import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, LayoutDashboard, Menu, X, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const {
    user, isSubscribed, currentView, navigateTo,
    setShowLoginModal, setShowSubscribeModal, handleLogout,
  } = useApp();

  const isHome = currentView === 'home';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Katalog', view: 'catalog' },
    { label: 'Pricing', view: 'pricing' },
    ...(user ? [{ label: 'Kelas Saya', view: 'dashboard' }] : [])
  ];

  const handleNavClick = (link) => {
    if (link.view === 'pricing') {
      if (currentView !== 'home') {
        navigateTo('home');
        setTimeout(() => {
          document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      } else {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigateTo(link.view);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#04080f] shadow-[0_10px_40px_rgba(0,0,0,0.9)]'
            : 'bg-transparent'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => navigateTo('home')}
              className="flex items-center group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <img 
                src="/CUANAKADEMILOGO.svg" 
                alt="CuanAcademy Logo" 
                className="h-10 w-auto object-contain"
              />
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <button
                  key={link.view}
                  onClick={() => handleNavClick(link)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentView === link.view && link.view !== 'pricing'
                      ? 'text-emerald-400 bg-emerald-400/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Theme toggle removed as per request */}

              {!user ? (
                <motion.button
                  onClick={() => setShowLoginModal(true)}
                  className="btn-primary px-5 py-2 rounded-lg text-sm"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Masuk / Daftar
                </motion.button>
              ) : (
                <div className="flex items-center gap-2">
                  {!isSubscribed && (
                    <motion.button
                      onClick={() => setShowSubscribeModal(true)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/20"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Premium <ChevronRight className="w-3 h-3" />
                    </motion.button>
                  )}
                  {/* "Kelas Saya" Dashboard link is now part of navLinks */}

                  {/* Avatar */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/5 transition-all"
                    title="Keluar"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-xs font-bold text-white">
                      {user.name?.charAt(0) || 'U'}
                    </div>
                    <span className="hidden lg:inline">Keluar</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden glass border-t border-white/5"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map(link => (
                  <button
                    key={link.view}
                    onClick={() => { handleNavClick(link); setMobileOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      currentView === link.view && link.view !== 'pricing'
                        ? 'text-emerald-400 bg-emerald-400/10'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                {!user ? (
                  <button
                    onClick={() => { setShowLoginModal(true); setMobileOpen(false); }}
                    className="w-full btn-primary px-4 py-3 rounded-lg text-sm"
                  >
                    Masuk / Daftar
                  </button>
                ) : (
                  <>
                    {!isSubscribed && (
                      <button
                        onClick={() => { setShowSubscribeModal(true); setMobileOpen(false); }}
                        className="w-full px-4 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-gold-500 to-gold-600"
                      >
                        Mulai Premium
                      </button>
                    )}
                    <button
                      onClick={() => { handleLogout(); setMobileOpen(false); }}
                      className="w-full text-left px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-400/5"
                    >
                      Keluar
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for fixed nav - only needed on non-home views */}
      {!isHome && <div className="h-16" />}
    </>
  );
}
