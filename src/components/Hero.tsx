'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Component, Globe, Hexagon } from 'lucide-react';

const logoRow = [
  <div key="1" className="flex items-center gap-2 shrink-0">
    <Component size={20} />
    <span className="font-bold text-base sm:text-lg tracking-tight">Logoipsum</span>
  </div>,
  <div key="2" className="flex items-center gap-1 shrink-0">
    <span className="font-bold text-base sm:text-lg italic tracking-tighter">logoipsum</span>
    <Zap size={13} className="-ml-1" />
  </div>,
  <div key="3" className="flex items-center gap-2 shrink-0">
    <Globe size={20} />
    <span className="font-medium text-base sm:text-lg tracking-tight">logo<span className="font-light">ipsum</span></span>
  </div>,
  <div key="4" className="flex items-center gap-2 shrink-0">
    <Hexagon size={20} />
    <span className="font-bold text-base sm:text-lg">Logoipsum</span>
  </div>,
  <div key="5" className="flex items-center gap-1.5 shrink-0">
    <span className="font-semibold text-base sm:text-lg">logo</span>
    <Globe size={16} />
    <span className="font-semibold text-base sm:text-lg">ipsum</span>
  </div>,
];

export default function Hero() {
  return (
    <div className="relative min-h-[100svh] sm:min-h-[90vh] flex items-center justify-center pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://i.ibb.co.com/mwgvVX4/Chat-GPT-Image-Apr-29-2026-10-45-06-AM.png"
          alt=""
          className="w-full h-full object-cover opacity-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/40 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg bg-[#111] border border-white/5 shadow-lg text-zinc-300 mb-6 sm:mb-8"
          >
            <Zap size={12} className="text-[#00ffcc]" fill="currentColor" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Automation Agency</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl w-full font-semibold leading-[1.2] sm:leading-[1.25] mb-5 sm:mb-8 font-heading text-white tracking-tight drop-shadow-lg"
          >
            Accelerating the Future with<br className="hidden sm:block" />
            {' '}AI &amp; Digital Excellence
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-zinc-300 mb-8 sm:mb-10 max-w-2xl leading-relaxed px-2"
          >
            From lead generation to full automation — we build systems that grow your business.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#00ffcc] text-black font-bold hover:bg-[#00ffcc]/90 transition-all text-sm group w-full sm:w-auto">
              Get in touch
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/10 border border-white/5 text-white font-medium hover:bg-white/20 transition-all text-sm backdrop-blur-sm w-full sm:w-auto">
              View services
            </a>
          </motion.div>

          {/* Logo Slider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 sm:mt-20 lg:mt-32 w-full flex flex-col items-center"
          >
            <p className="text-zinc-400 text-xs sm:text-sm font-medium mb-6 sm:mb-8">Over 50+ businesses trust us</p>

            <div className="w-full relative overflow-hidden flex [mask-image:_linear-gradient(to_right,transparent_0,_black_60px,_black_calc(100%-60px),transparent_100%)] sm:[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
              <div className="flex w-max animate-sliding items-center grayscale opacity-50 hover:opacity-100 transition-opacity duration-500">
                {/* First set */}
                <div className="flex items-center gap-8 sm:gap-12 px-6 shrink-0" style={{ width: '100vw', minWidth: '480px' }}>
                  {logoRow}
                </div>
                {/* Duplicate for infinite loop */}
                <div className="flex items-center gap-8 sm:gap-12 px-6 shrink-0" style={{ width: '100vw', minWidth: '480px' }}>
                  {logoRow}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
