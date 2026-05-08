import React from 'react';
import { motion } from 'framer-motion';

// Geometric Glassmorphic 3D Background
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#04080f]" aria-hidden="true">
      {/* Deep gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#04080f] to-[#0a0f1e] opacity-80" />

      {/* Radial glow centers for depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-600/10 blur-[150px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gold-600/10 blur-[150px]" />

      {/* 3D Rotating Glass Cards Container */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1200px' }}>
        
        {/* Center Main Glow */}
        <motion.div
          className="absolute w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-emerald-500/5 blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Card 1 - Top Right - Emerald Focus */}
        <motion.div
          className="absolute top-[15%] right-[15%] w-[300px] h-[350px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-[0_0_50px_rgba(16,185,129,0.1)]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ 
            rotateX: [15, 25, 15], 
            rotateY: [-20, -10, -20],
            y: [-20, 20, -20]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Inner elements to give 3D depth inside the glass */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-3xl" style={{ transform: 'translateZ(20px)' }} />
          <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-emerald-400/20 blur-xl" style={{ transform: 'translateZ(40px)' }} />
          {/* Abstract chart bar 1 */}
          <div className="absolute bottom-12 left-12 w-8 h-32 rounded-lg bg-gradient-to-t from-emerald-600/40 to-emerald-400/80 backdrop-blur-md border border-white/20" style={{ transform: 'translateZ(60px)' }} />
          {/* Abstract chart bar 2 */}
          <div className="absolute bottom-12 left-24 w-8 h-48 rounded-lg bg-gradient-to-t from-gold-600/40 to-gold-400/80 backdrop-blur-md border border-white/20" style={{ transform: 'translateZ(80px)' }} />
        </motion.div>

        {/* Card 2 - Bottom Left - Gold Focus */}
        <motion.div
          className="absolute bottom-[10%] left-[10%] w-[350px] h-[250px] rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_0_50px_rgba(245,158,11,0.08)]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ 
            rotateX: [-10, -20, -10], 
            rotateY: [15, 25, 15],
            y: [20, -20, 20]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent rounded-[40px]" style={{ transform: 'translateZ(20px)' }} />
          {/* Floating Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-[12px] border-white/5" style={{ transform: 'translateZ(50px)' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-gold-500/20 border-dashed" style={{ transform: 'translateZ(30px) rotate(45deg)' }} />
        </motion.div>

        {/* Small floating elements */}
        {[
          { size: 60, top: '20%', left: '30%', delay: 0, rotate: [0, 180, 360], radius: '16px' },
          { size: 40, top: '70%', right: '35%', delay: 1, rotate: [360, 180, 0], radius: '50%' },
          { size: 80, top: '40%', right: '10%', delay: 2, rotate: [0, 90, 180], radius: '24px' }
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute border border-white/10 bg-white/5 backdrop-blur-md"
            style={{
              width: item.size,
              height: item.size,
              top: item.top,
              left: item.left,
              right: item.right,
              borderRadius: item.radius
            }}
            animate={{ 
              y: [-15, 15, -15],
              rotateZ: item.rotate
            }}
            transition={{ duration: 8 + i * 2, delay: item.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}

        {/* Animated Grid Lines behind everything but inside the perspective */}
        <motion.div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #fff 1px, transparent 1px),
              linear-gradient(to bottom, #fff 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
            transform: 'translateZ(-400px) rotateX(60deg)',
            transformOrigin: 'bottom'
          }}
          animate={{ backgroundPosition: ['0px 0px', '0px 100px'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Overlay gradient to fade out bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#04080f] to-transparent z-10" />
    </div>
  );
}
