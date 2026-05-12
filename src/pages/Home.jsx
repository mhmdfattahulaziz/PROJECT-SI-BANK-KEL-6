import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform, useInView } from 'framer-motion';
import { PlayCircle, Star, Users, ArrowRight, ChevronDown, CheckCircle, Quote, Plus, Minus, Hexagon, Triangle, Circle, Square, Compass, Sun, Video, UserCheck, Award, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, TICKER_DATA, STATS } from '../data/courses';
import HeroBackground from '../components/HeroBackground';

function Counter({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const springValue = useSpring(0, {
    stiffness: 100,
    damping: 30,
    duration: 2
  });
  const displayValue = useTransform(springValue, (current) =>
    decimals > 0 ? current.toFixed(decimals) : Math.round(current)
  );

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  return (
    <span ref={ref}>
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </span>
  );
}

export default function Home() {
  const { navigateTo, user, isSubscribed, setShowSubscribeModal, setShowLoginModal } = useApp();
  const [openFaq, setOpenFaq] = useState(null);
  const [hoveredCourse, setHoveredCourse] = useState(null);

  const featuredCourses = COURSES.slice(0, 3);

  const faqs = [
    { q: 'Apakah materi ini cocok untuk pemula yang belum pernah beli saham?', a: 'Sangat cocok! Kami merancang kurikulum dari level paling dasar, mulai dari cara buka rekening saham hingga analisa teknikal sederhana.' },
    { q: 'Bagaimana cara mengakses video materi?', a: 'Setelah Anda mendaftar atau berlangganan paket Premium, Anda bisa langsung mengakses seluruh video secara on-demand kapan saja melalui Dashboard.' },
    { q: 'Apakah ada komunitas atau grup diskusi?', a: 'Ya, untuk member Premium, kami menyediakan akses eksklusif ke grup diskusi bersama instruktur dan ribuan investor lainnya.' },
    { q: 'Apakah pembayarannya bisa dicicil?', a: 'Saat ini kami menerima berbagai metode pembayaran termasuk cicilan menggunakan kartu kredit atau PayLater dari platform mitra kami.' },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="relative min-h-screen pb-24">
      {/* === HERO SECTION === */}
      <section className="relative h-[100vh] min-h-[700px] flex items-center justify-center overflow-hidden pb-16">
        <HeroBackground />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 badge badge-emerald mb-8 px-4 py-1.5 border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-emerald-300">PLATFORM INVESTASI #1 DI INDONESIA</span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-2xl font-special leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Kuasai Pasar Modal<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-500 to-gold-400 text-glow-emerald">
              Dari Nol Hingga Mahir
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-base md:text-lg text-slate-300 mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Pahami cara kerja pasar modal, analisa fundamental perusahaan, dan bangun portofolio investasi yang menguntungkan bersama pakar Wall Street Indonesia.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <button
              onClick={() => document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2 group shadow-emerald-500/30 shadow-xl"
            >
              Mulai Belajar Sekarang
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="btn-ghost px-8 py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-2 glass border-white/20"
            >
              <PlayCircle className="w-5 h-5" /> Tonton Trailer
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll Ke Bawah</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* === LIVE TICKER TAPE === */}
      <div className="border-y border-white/5 bg-[#0a0f1e]/80 backdrop-blur-md py-3 relative z-20 overflow-hidden">
        <div className="ticker-wrapper">
          <div className="ticker-content space-x-12 px-6">
            {TICKER_DATA.map((stock, i) => (
              <div key={i} className="inline-flex items-center gap-2">
                <span className="font-bold text-white tracking-wider font-mono">{stock.symbol}</span>
                <span className="text-slate-300 font-mono">{stock.price}</span>
                <span className={`text-sm font-semibold ${stock.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stock.change}
                </span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {TICKER_DATA.map((stock, i) => (
              <div key={`dup-${i}`} className="inline-flex items-center gap-2">
                <span className="font-bold text-white tracking-wider font-mono">{stock.symbol}</span>
                <span className="text-slate-300 font-mono">{stock.price}</span>
                <span className={`text-sm font-semibold ${stock.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stock.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === STATS SECTION === */}
      <section className="py-12 md:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: 'Pelajar Aktif', value: 120, suffix: 'K+', decimals: 0 },
              { label: 'Materi Video', value: 500, suffix: '+', decimals: 0 },
              { label: 'Pakar Instruktur', value: 12, suffix: '', decimals: 0 },
              { label: 'Rating Platform', value: 4.9, suffix: '/5', decimals: 1 },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="text-4xl md:text-5xl font-black text-white font-special mb-2 tracking-tight">
                  {typeof stat.value === 'number' ? (
                    <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === ECONOMIST QUOTE SECTION === */}
      <section className="py-16 relative overflow-hidden bg-[#0d1526]/50 border-y border-white/5">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
            {/* Grayscale Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="w-full md:w-1/3 lg:w-1/4"
            >
              <div className="relative h-72 rounded-3xl overflow-hidden border border-white/10 glass-card">
                <img
                  src="/warren-buffett-dbw2.jpg"
                  alt="Warren Buffett"
                  className="absolute inset-0 w-full h-full object-cover object-top grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1526] via-[#0d1526]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="badge badge-gold mb-2 backdrop-blur-md">Legendary Investor</div>
                  <h3 className="text-xl font-bold text-white font-display mb-1">Warren Buffett</h3>
                  <p className="text-slate-400 text-xs">CEO, Berkshire Hathaway</p>
                </div>
              </div>
            </motion.div>

            {/* Quote Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="w-full md:w-2/3 lg:w-3/4 space-y-6"
            >
              <Quote className="w-12 h-12 text-emerald-500/20" />
              <h2 className="text-2xl md:text-4xl font-semibold text-white font-display leading-tight italic">
                "Pasar saham adalah alat untuk memindahkan uang dari orang yang tidak sabar kepada orang yang sabar."
              </h2>
              <p className="text-slate-400 text-base leading-relaxed max-w-2xl">
                Kesuksesan di pasar modal tidak bergantung pada seberapa pintar Anda menebak pergerakan harga besok, melainkan pada pemahaman mendalam tentang nilai intrinsik sebuah perusahaan dan kesabaran untuk melihatnya tumbuh.
              </p>
              <div className="pt-6">
                <button
                  onClick={() => document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold hover:bg-emerald-500/20 transition-all border border-emerald-500/20"
                >
                  Pelajari Strateginya <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === TRUSTED BY MARQUEE === */}
      <section className="py-12 border-y border-white/5 bg-white/[0.01] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Telah Diliput Oleh Media & Institusi Terkemuka</p>
        </div>
        <div className="ticker-wrapper opacity-50 hover:opacity-100 transition-opacity duration-500 overflow-hidden flex">
          <div className="ticker-content flex w-max gap-12 px-8 items-center">
            {[
              { name: 'Forbes', url: '/logos/forbes.svg' },
              { name: 'CNBC Indonesia', url: '/logos/cnbc.svg' },
              { name: 'Bloomberg', url: '/logos/bloomberg.svg' },
              { name: 'Wall Street Journal', url: '/logos/wsj.svg' },
              { name: 'Tech In Asia', url: '/logos/techinasia.svg' },
              { name: 'Daily Social', url: '/logos/dailysocial.svg' }
            ].map((brand, i) => (
              <div key={i} className="flex items-center opacity-80 hover:opacity-100 transition-all grayscale hover:grayscale-0 cursor-default shrink-0">
                <img src={brand.url} alt={brand.name} className="h-12 md:h-14 w-auto object-contain shrink-0" onError={(e) => e.target.style.display = 'none'} />
              </div>
            ))}
            {/* Duplicated for loop */}
            {[
              { name: 'Forbes', url: '/logos/forbes.svg' },
              { name: 'CNBC Indonesia', url: '/logos/cnbc.svg' },
              { name: 'Bloomberg', url: '/logos/bloomberg.svg' },
              { name: 'Wall Street Journal', url: '/logos/wsj.svg' },
              { name: 'Tech In Asia', url: '/logos/techinasia.svg' },
              { name: 'Daily Social', url: '/logos/dailysocial.svg' }
            ].map((brand, i) => (
              <div key={`dup-${i}`} className="flex items-center opacity-80 hover:opacity-100 transition-all grayscale hover:grayscale-0 cursor-default shrink-0">
                <img src={brand.url} alt={brand.name} className="h-12 md:h-14 w-auto object-contain shrink-0" onError={(e) => e.target.style.display = 'none'} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === FEATURED CATALOG SECTION === */}
      <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        {/* Glow effect behind catalog */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-3">Materi Unggulan</h2>
            <p className="text-slate-400 text-base max-w-2xl">Mulai perjalanan investasi Anda dengan kelas-kelas paling populer yang dirancang khusus untuk mempercepat pemahaman Anda.</p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => navigateTo('catalog')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10"
          >
            Lihat Semua Kelas <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative glass-card rounded-2xl overflow-hidden border border-white/5 card-hover flex flex-col h-full"
              onClick={() => navigateTo('course', course.id)}
              onMouseEnter={() => setHoveredCourse(course.id)}
              onMouseLeave={() => setHoveredCourse(null)}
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
              <div className="p-6 flex flex-col flex-1 relative z-10">
                <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-emerald-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-400 text-sm mb-5 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                    <span className="flex items-center gap-1.5"><PlayCircle className="w-4 h-4 text-emerald-500" /> {course.chapters.length} Bab</span>
                    <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-500" /> {course.rating}</span>
                  </div>
                </div>
              </div>

              {/* Hover Play overlay */}
              <motion.div
                className="absolute inset-0 bg-emerald-900/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none"
                initial={false}
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                  <PlayCircle className="w-8 h-8" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === TESTIMONIAL BENTO GRID === */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-4">Ribuan Investor Telah Membuktikan</h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">Bergabung dengan komunitas CuanAcademy dan mulai perjalanan investasi yang cerdas dan terarah.</p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {/* Main Large Testimonial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 gradient-border flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
            <Quote className="w-12 h-12 text-emerald-500/40 mb-6" />
            <p className="text-2xl md:text-3xl font-display font-medium text-white leading-snug mb-8 relative z-10">
              "Sebelum belajar di CuanAcademy, saya hanya ikut-ikutan beli saham tanpa mengerti fundamentalnya. Sekarang saya bisa screening saham sendiri dan portofolio saya tumbuh stabil 20% tahun ini."
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
                alt="Andi Pratama"
                className="w-14 h-14 rounded-full border-2 border-emerald-500/30 object-cover"
              />
              <div>
                <h4 className="font-bold text-white text-lg">Andi Pratama</h4>
                <p className="text-sm text-slate-400">Retail Investor • Member 1 Tahun</p>
              </div>
            </div>
          </motion.div>

          {/* Small Testimonial 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-6 relative overflow-hidden border border-white/5 flex flex-col justify-between"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />)}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              "Materi Technical Analysis sangat mudah dipahami. Support dan resistance sekarang terlihat jelas di chart."
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=150&h=150"
                alt="Budi S."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-white text-sm">Budi S.</h4>
                <p className="text-xs text-slate-400">Day Trader</p>
              </div>
            </div>
          </motion.div>

          {/* Small Testimonial 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="glass rounded-3xl p-6 relative overflow-hidden border border-white/5 flex flex-col justify-between"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />)}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              "Pembahasan laporan keuangan dan valuasi DCF disajikan sangat praktikal. Sangat worth the investment!"
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
                alt="Diana R."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-white text-sm">Diana R.</h4>
                <p className="text-xs text-slate-400">Value Investor</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* === PRICING SECTION === */}
      <section id="pricing" className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-900/10 pointer-events-none" />
        
        {/* Floating 3D Objects for Pricing */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 45, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] -left-10 w-32 h-32 border-[12px] border-emerald-500/10 rounded-full blur-[2px]"
          />
          <motion.div
            animate={{ 
              y: [0, 40, 0],
              rotate: [0, -30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[20%] -right-16 w-48 h-48 border-[16px] border-gold-500/5 rounded-[40px] blur-[3px]"
          />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-4">Investasi Terbaik Untuk Diri Sendiri</h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto">Berlangganan Premium untuk membuka seluruh kelas, fitur eksklusif, dan komunitas CuanAcademy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Basic Plan */}
            <div className="glass rounded-3xl p-8 border border-white/10 flex flex-col relative">
              <h3 className="text-xl font-bold text-white mb-2">Member Gratis</h3>
              <p className="text-slate-400 text-sm mb-6">Untuk pemula yang ingin melihat preview materi.</p>
              <div className="text-4xl font-bold text-white mb-8">Rp 0<span className="text-lg text-slate-500 font-normal">/selamanya</span></div>

              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle className="w-5 h-5 text-slate-500 shrink-0" /> Akses materi preview</li>
                <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle className="w-5 h-5 text-slate-500 shrink-0" /> Informasi market dasar</li>
                <li className="flex gap-3 text-slate-500 text-sm opacity-50"><Minus className="w-5 h-5 shrink-0" /> Akses video premium</li>
                <li className="flex gap-3 text-slate-500 text-sm opacity-50"><Minus className="w-5 h-5 shrink-0" /> Komunitas eksklusif</li>
              </ul>
              <button
                onClick={() => !user ? setShowLoginModal(true) : navigateTo('catalog')}
                className="w-full py-4 rounded-xl glass border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors"
              >
                {user ? 'Jelajahi Katalog' : 'Daftar Gratis'}
              </button>
            </div>

            {/* Premium Plan */}
            <div className="glass-card rounded-3xl p-8 border border-emerald-500/30 flex flex-col relative transform md:-translate-y-4 shadow-[0_20px_50px_rgba(16,185,129,0.15)] gradient-border">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 badge badge-gold px-4 py-1.5 shadow-lg">Paling Populer</div>
              <h3 className="text-xl font-bold text-emerald-400 mb-2 mt-2 font-display">Premium Akses</h3>
              <p className="text-slate-400 text-sm mb-6">Membuka semua fitur dan materi eksklusif tanpa batas.</p>
              <div className="text-4xl font-bold text-white mb-8 font-display">Rp 125K<span className="text-lg text-slate-500 font-normal font-body">/bulan</span></div>

              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-3 text-slate-200 text-sm"><CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> Buka seluruh 13+ Kelas Premium</li>
                <li className="flex gap-3 text-slate-200 text-sm"><CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> Update materi seumur hidup</li>
                <li className="flex gap-3 text-slate-200 text-sm"><CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> Gabung komunitas eksklusif</li>
                <li className="flex gap-3 text-slate-200 text-sm"><CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> Sesi Q&A Live Instruktur</li>
                <li className="flex gap-3 text-slate-200 text-sm"><CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> Sertifikat resmi CuanAcademy</li>
              </ul>
              <button
                onClick={() => user ? setShowSubscribeModal(true) : setShowLoginModal(true)}
                className="w-full btn-primary py-4 rounded-xl font-semibold shadow-lg shadow-emerald-500/30"
              >
                {isSubscribed ? 'Premium Aktif' : 'Mulai Premium Sekarang'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* === FAQ SECTION === */}
      <section className="relative py-24 overflow-hidden border-t border-white/5">
        {/* Floating 3D Objects for FAQ */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              x: [0, 20, 0],
              y: [0, -40, 0],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -right-10 w-24 h-24 border-2 border-emerald-500/20 rotate-12 blur-[1px]"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
          />
          <motion.div
            animate={{ 
              rotate: [0, 360]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 left-1/4 w-40 h-40 border border-white/5 rounded-full"
          >
             <div className="absolute top-0 left-1/2 w-4 h-4 bg-gold-500/20 rounded-full blur-sm" />
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white font-display mb-4">Pertanyaan Seputar CuanAcademy</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="glass rounded-2xl border border-white/5 overflow-hidden"
              initial={false}
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full p-6 text-left flex items-center justify-between font-semibold text-white hover:bg-white/5 transition-colors"
              >
                {faq.q}
                {openFaq === i ? <Minus className="w-5 h-5 text-emerald-400 shrink-0" /> : <Plus className="w-5 h-5 text-slate-400 shrink-0" />}
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-slate-400 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
