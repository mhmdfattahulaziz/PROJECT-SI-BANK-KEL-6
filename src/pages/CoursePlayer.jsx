import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CheckCircle, PlayCircle, ChevronRight, Share2, AlertCircle, BookOpen, Clock, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';

const getYouTubeId = (url) => {
  if (!url) return 'dQw4w9WgXcQ';
  const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/);
  return (match && match[2].length === 11) ? match[2] : 'dQw4w9WgXcQ';
};

export default function CoursePlayer() {
  const { 
    activeCourseId, isSubscribed, user, navigateTo, 
    setShowSubscribeModal, setShowLoginModal, 
    markChapterCompleted, userProgress 
  } = useApp();
  
  const course = COURSES.find(c => c.id === activeCourseId);
  const [activeChapter, setActiveChapter] = useState(course?.chapters[0]);
  const [isVideoLoading, setIsVideoLoading] = useState(true);

  // Reset loading state when chapter changes
  useEffect(() => {
    setIsVideoLoading(true);
  }, [activeChapter]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center p-8 glass rounded-2xl">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Kelas Tidak Ditemukan</h2>
          <button onClick={() => navigateTo('home')} className="btn-primary px-6 py-2 rounded-lg mt-4">Kembali ke Katalog</button>
        </div>
      </div>
    );
  }

  const isAccessible = activeChapter.isPreview || isSubscribed;
  const isCompleted = userProgress[course.id]?.includes(activeChapter.id);
  const totalCompleted = userProgress[course.id]?.length || 0;
  const progressPercentage = Math.round((totalCompleted / course.chapters.length) * 100);

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-sm text-slate-400 mb-6 font-medium">
          <button onClick={() => navigateTo('home')} className="hover:text-emerald-400 transition-colors">Beranda</button>
          <ChevronRight className="w-4 h-4 mx-2 text-slate-600" />
          <span className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => navigateTo('home')}>{course.category}</span>
          <ChevronRight className="w-4 h-4 mx-2 text-slate-600" />
          <span className="text-white truncate">{course.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT COLUMN: Player & Details */}
          <div className="lg:w-2/3 flex flex-col gap-6">
            
            {/* Video Player Container */}
            <motion.div 
              className="w-full bg-[#04080f] rounded-2xl overflow-hidden aspect-video relative border border-white/10 shadow-2xl shadow-black/50"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {isAccessible ? (
                <>
                  {isVideoLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0a0f1e] z-10">
                      <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                    </div>
                  )}
                  <iframe 
                    className="w-full h-full relative z-20" 
                    src={`https://www.youtube.com/embed/${getYouTubeId(activeChapter.videoUrl)}?autoplay=0&rel=0`} 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    onLoad={() => setIsVideoLoading(false)}
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-[#0a0f1e] to-[#04080f]">
                  <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] border border-slate-700">
                    <Lock className="w-8 h-8 text-gold-500" />
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-3 font-display">Materi Premium Terkunci</h3>
                  <p className="text-slate-400 max-w-md mx-auto mb-8">
                    Video ini eksklusif untuk member Premium. Berlangganan sekarang untuk membuka semua materi dan fitur CuanAcademy.
                  </p>
                  <button 
                    onClick={() => user ? setShowSubscribeModal(true) : setShowLoginModal(true)} 
                    className="px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white font-bold rounded-xl shadow-lg shadow-gold-500/20 transition-all hover:-translate-y-1"
                  >
                    Buka Akses Premium
                  </button>
                </div>
              )}
            </motion.div>

            {/* Chapter Header & Actions */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col md:flex-row md:items-start justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge badge-emerald">Bab {course.chapters.findIndex(c => c.id === activeChapter.id) + 1}</span>
                  <span className="text-sm font-medium text-slate-400 flex items-center gap-1.5"><Clock className="w-4 h-4" /> {activeChapter.duration}</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-white font-display leading-tight">{activeChapter.title}</h1>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors border border-white/5" title="Bagikan">
                  <Share2 className="w-5 h-5" />
                </button>
                {isAccessible && (
                  <button 
                    onClick={() => user ? markChapterCompleted(course.id, activeChapter.id) : setShowLoginModal(true)} 
                    className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
                      isCompleted 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                        : 'btn-primary'
                    }`}
                  >
                     <CheckCircle className={`w-5 h-5 ${isCompleted ? 'text-emerald-400' : 'text-white'}`} />
                     {isCompleted ? 'Telah Diselesaikan' : 'Tandai Selesai'}
                  </button>
                )}
              </div>
            </div>

            {/* Course Info Section */}
            <div className="bg-[#0a0f1e] rounded-2xl p-6 md:p-8 border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6 font-display flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" /> Tentang Kelas Ini
              </h2>
              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed mb-8">
                <p>{course.description}</p>
                <p>Materi ini dirancang khusus untuk memberikan pemahaman komprehensif dengan pendekatan praktis yang bisa langsung diterapkan di pasar modal Indonesia.</p>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-0.5">Instruktur Utama</div>
                  <div className="font-bold text-white">{course.instructor}</div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Playlist Sidebar */}
          <div className="lg:w-1/3">
            <div className="glass-card rounded-2xl p-1 border border-white/5 sticky top-24 shadow-2xl flex flex-col max-h-[calc(100vh-120px)]">
              
              {/* Sidebar Header */}
              <div className="p-5 border-b border-white/5">
                <h3 className="font-bold text-lg text-white mb-4 font-display leading-tight">{course.title}</h3>
                
                {user && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-400">Progres Anda</span>
                      <span className="text-emerald-400 font-mono">{progressPercentage}%</span>
                    </div>
                    <div className="progress-bar bg-slate-800">
                      <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Playlist Items */}
              <div className="overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {course.chapters.map((ch, idx) => {
                  const isActive = activeChapter.id === ch.id;
                  const completed = userProgress[course.id]?.includes(ch.id);
                  const isLocked = !ch.isPreview && !isSubscribed;

                  return (
                    <motion.div 
                      key={ch.id} 
                      onClick={() => setActiveChapter(ch)} 
                      className={`group relative p-3 rounded-xl cursor-pointer flex items-start gap-3 transition-all duration-200 ${
                        isActive 
                          ? 'bg-emerald-500/10 border border-emerald-500/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]' 
                          : 'hover:bg-white/5 border border-transparent'
                      }`}
                      whileHover={{ x: isActive ? 0 : 4 }}
                    >
                      {/* Active Indicator Line */}
                      {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-r-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />}
                      
                      {/* Status Icon / Number */}
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-bold font-mono text-sm transition-colors ${
                        isActive ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
                        : completed ? 'bg-emerald-500/20 text-emerald-400' 
                        : isLocked ? 'bg-slate-800 text-slate-500'
                        : 'bg-white/5 text-slate-400 group-hover:bg-white/10'
                      }`}>
                        {isActive ? <PlayCircle className="w-5 h-5" /> 
                         : completed ? <CheckCircle className="w-5 h-5"/> 
                         : isLocked ? <Lock className="w-4 h-4" />
                         : idx + 1}
                      </div>
                      
                      {/* Title & Duration */}
                      <div className="flex-1 min-w-0 pt-0.5">
                        <p className={`text-sm font-semibold leading-snug mb-1 ${isActive ? 'text-emerald-400' : 'text-slate-200 group-hover:text-white'}`}>
                          {ch.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <span className={isActive ? 'text-emerald-500/80' : 'text-slate-500'}>{ch.duration}</span>
                          {ch.isPreview && !isSubscribed && (
                            <span className="badge bg-emerald-500/20 text-emerald-400 border-none px-1.5 py-0 text-[9px]">PREVIEW</span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
