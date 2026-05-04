'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 md:px-6">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-5xl rounded-xl border border-white/5 bg-[#0a0a0a]/90 backdrop-blur-xl px-4 md:px-5 h-14 flex items-center justify-between shadow-2xl"
        >
          {/* Logo */}
          <div className="flex items-center gap-3 pl-1">
            <div className="w-6 h-6 rounded bg-[#00ffcc] flex items-center justify-center flex-shrink-0">
              <div className="w-2.5 h-2.5 bg-brand-dark rounded-sm"></div>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">ScaleAlpha</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 text-sm font-medium">
            <a href="#" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Home</a>
            <a href="#services" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Services</a>
            <a href="#process" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Process</a>
            <a href="#testimonials" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Testimonials</a>
            <a href="#faq" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">FAQ</a>
            <a href="#contact" className="px-5 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Contact</a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 pr-1">
            <a href="#contact" className="px-5 py-2 rounded-lg bg-[#00ffcc] text-brand-dark text-sm font-bold transition-colors hover:bg-[#00ffcc]/90 shadow-[0_0_15px_rgba(0,255,204,0.2)]">
              Book a call
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/70 hover:text-white p-1 transition-colors"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-[4.5rem] sm:top-[5.5rem] left-3 right-3 sm:left-4 sm:right-4 z-40 lg:hidden"
          >
            <div className="bg-[#0d0d0d]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              <nav className="flex flex-col py-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    className="px-6 py-4 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors text-base font-medium border-b border-white/5 last:border-0"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="px-6 py-4">
                  <a
                    href="#contact"
                    onClick={closeMobile}
                    className="block w-full text-center py-3.5 rounded-xl bg-[#00ffcc] text-black font-bold hover:bg-[#00ffcc]/90 transition-colors text-sm shadow-[0_0_20px_rgba(0,255,204,0.3)]"
                  >
                    Book a call
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 lg:hidden bg-black/40 backdrop-blur-sm"
            onClick={closeMobile}
          />
        )}
      </AnimatePresence>
    </>
  );
}
