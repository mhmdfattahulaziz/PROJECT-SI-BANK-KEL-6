import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Award, BookOpen, Clock, ChevronRight, PlayCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';

export default function Dashboard() {
  const { user, isSubscribed, userProgress, navigateTo } = useApp();

  // Calculator State
  const [monthlyInvestment, setMonthlyInvestment] = useState(1000000);
  const [years, setYears] = useState(10);
  const estimatedReturnRate = 0.12; // 12% per year
  
  // Calculate Compound Interest
  const totalMonths = years * 12;
  const monthlyRate = estimatedReturnRate / 12;
  const finalAmount = monthlyInvestment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
  const totalInvested = monthlyInvestment * totalMonths;

  const ongoingCourses = COURSES.filter(course => userProgress[course.id]?.length > 0).map(course => {
    const completed = userProgress[course.id].length;
    const total = course.chapters.length;
    return { ...course, completed, total, percentage: Math.round((completed / total) * 100) };
  });

  const totalCompletedChapters = Object.values(userProgress).reduce((acc, curr) => acc + curr.length, 0);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* HEADER / PROFILE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-8 mb-10 relative overflow-hidden gradient-border"
      >
        {/* BG Accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-4xl font-bold text-white shadow-lg shadow-emerald-500/20 glow-emerald">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-slate-900 rounded-full p-1 border border-slate-700">
                <div className={`w-4 h-4 rounded-full ${isSubscribed ? 'bg-gold-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-slate-500'}`} />
              </div>
            </div>
            
            <div>
              <h1 className="text-3xl font-bold text-white font-display mb-1 tracking-tight">
                Halo, {user?.name || 'Investor'}!
              </h1>
              <p className="text-slate-400 flex items-center gap-2">
                {user?.email || 'investor@cuanacademy.id'}
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span className={`badge ${isSubscribed ? 'badge-gold' : 'badge-emerald'}`}>
                  {isSubscribed ? 'Akun Premium' : 'Akun Dasar'}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4 w-full md:w-auto">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 md:w-32 text-center">
              <div className="text-2xl font-bold text-white mb-1 font-mono">{ongoingCourses.length}</div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Kelas Aktif</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 md:w-32 text-center">
              <div className="text-2xl font-bold text-emerald-400 mb-1 font-mono">{totalCompletedChapters}</div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Bab Selesai</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ONGOING COURSES */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-400" /> Kelas Berjalan
        </h2>
        {ongoingCourses.length > 0 && (
          <button onClick={() => navigateTo('home')} className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {ongoingCourses.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="glass border border-white/5 rounded-2xl p-12 text-center"
        >
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
            <Clock className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2 font-display">Belum ada kelas yang dimulai</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">Mulai perjalanan investasimu sekarang dengan memilih kelas dari katalog premium kami.</p>
          <button onClick={() => navigateTo('home')} className="btn-primary px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-emerald-500/20">
            Jelajahi Katalog Kelas
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ongoingCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigateTo('course', course.id)}
              className="glass-card rounded-2xl p-6 border border-white/5 card-hover flex flex-col group cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-white leading-tight mb-1 group-hover:text-emerald-400 transition-colors">{course.title}</h3>
                  <p className="text-xs text-slate-400">{course.category} • {course.level}</p>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">Progres Belajar</span>
                  <span className="text-emerald-400 font-mono">{course.percentage}%</span>
                </div>
                <div className="progress-bar bg-slate-800">
                  <div className="progress-bar-fill" style={{ width: `${course.percentage}%` }} />
                </div>
                <div className="mt-3 text-xs text-slate-500 flex justify-between items-center">
                  <span>{course.completed} dari {course.total} bab selesai</span>
                  {course.percentage === 100 && (
                    <span className="flex items-center gap-1 text-gold-500"><Award className="w-3 h-3" /> Selesai</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* === ROI CALCULATOR SECTION === */}
      <section className="mt-16 pt-16 border-t border-white/5 relative overflow-hidden">
        <div className="absolute -left-[400px] top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="text-center mb-10">
          <h2 className="text-2xl font-extrabold text-white font-display">
            Simulasi <span className="text-emerald-400">Keuntungan Investasi</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">Estimasi imbal hasil 12% per tahun (compounding bulanan)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: Sliders */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 border border-white/8 space-y-6"
          >
            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Investasi Rutin Bulanan</label>
                <span className="text-xl font-bold text-white font-mono">
                  Rp {(monthlyInvestment / 1000000).toFixed(1)}jt
                </span>
              </div>
              <input
                type="range" min="100000" max="10000000" step="100000"
                value={monthlyInvestment} onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                <span>Rp 100rb</span><span>Rp 10jt</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Durasi Investasi</label>
                <span className="text-xl font-bold text-white font-mono">{years} Tahun</span>
              </div>
              <input
                type="range" min="1" max="30" step="1"
                value={years} onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                <span>1 Tahun</span><span>30 Tahun</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Result card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass rounded-2xl border border-white/10 overflow-hidden gradient-border"
          >
            <div className="bg-gradient-to-br from-emerald-500/10 to-transparent p-6">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Proyeksi Nilai Akhir</p>
              <div className="text-3xl font-extrabold text-white font-display text-glow-emerald leading-tight">
                Rp {Math.round(finalAmount).toLocaleString('id-ID')}
              </div>
              <p className="text-xs text-emerald-400 font-medium mt-1">setelah {years} tahun</p>
            </div>

            <div className="px-6 pb-6 space-y-0">
              {/* Modal Disetor */}
              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm bg-slate-600 flex-shrink-0" />
                  <span className="text-sm text-slate-400">Modal Disetor</span>
                </div>
                <span className="text-sm font-semibold text-white font-mono">
                  Rp {Math.round(totalInvested).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Total Bunga */}
              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/60 flex-shrink-0" />
                  <span className="text-sm text-slate-400">Keuntungan Bunga</span>
                </div>
                <span className="text-sm font-semibold text-emerald-400 font-mono">
                  +Rp {Math.round(finalAmount - totalInvested).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Visual Bar */}
              <div className="pt-4 space-y-1.5">
                <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
                  <span>Modal</span>
                  <span>{Math.round((totalInvested / finalAmount) * 100)}%</span>
                  <span>Bunga</span>
                  <span>{Math.round(((finalAmount - totalInvested) / finalAmount) * 100)}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/5 overflow-hidden flex">
                  <motion.div
                    className="h-full bg-slate-600 rounded-l-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(totalInvested / finalAmount) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-r-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${((finalAmount - totalInvested) / finalAmount) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
