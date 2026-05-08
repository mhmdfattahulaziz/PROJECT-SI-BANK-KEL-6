import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Star, Users, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';

const CATEGORIES = ['All', 'Essential', 'Sector'];

export default function Catalog() {
  const { navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredCourse, setHoveredCourse] = useState(null);

  const filteredCourses = activeTab === 'All'
    ? COURSES
    : COURSES.filter(course => course.category === activeTab);

  return (
    <div className="min-h-screen pt-24 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white font-special mb-4 tracking-tight">
          Katalog <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-gold-400 text-glow-emerald">Kelas Premium</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Eksplorasi seluruh materi investasi saham. Dari pemula hingga mahir, dari teknikal hingga fundamental.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center mb-12"
      >
        <div className="flex p-1.5 glass rounded-xl border border-white/10">
          {CATEGORIES.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 z-10 ${
                activeTab === tab ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="catalogTab"
                  className="absolute inset-0 bg-white/10 rounded-lg -z-10 border border-white/10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {tab === 'All' ? 'Semua Materi' : tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[600px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredCourses.map((course) => (
            <motion.div
              layout="position"
              key={course.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ 
                y: -5,
                borderColor: 'rgba(16, 185, 129, 0.3)',
                transition: { duration: 0.2 }
              }}
              transition={{ 
                type: 'spring',
                stiffness: 400,
                damping: 35,
              }}
              className="group relative glass-card rounded-2xl overflow-hidden border border-white/5 cursor-pointer flex flex-col h-full"
              onClick={() => navigateTo('course', course.id)}
            >
              {/* Image Container */}
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900 animate-pulse" />
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744] via-transparent to-transparent opacity-80" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`badge ${course.category === 'Sector' ? 'badge-blue' : 'badge-gold'} backdrop-blur-md`}>
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1 relative z-10">
                <h3 className="text-lg font-bold text-white mb-2 font-display group-hover:text-emerald-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-400 text-xs mb-4 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400">
                    <span className="flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5 text-emerald-500" /> {course.chapters.length} Bab</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-gold-500" /> {course.rating}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
