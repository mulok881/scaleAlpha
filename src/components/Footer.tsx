'use client';

import { motion } from 'motion/react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      {/* CTA Section */}
      <section className="relative overflow-hidden bg-[#050505] py-20 sm:py-32 md:py-48 border-t border-[#00ffcc]/20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-[#00ffcc] rounded-full opacity-30 blur-[150px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 sm:mb-8 tracking-tight">
              Your Business. <br className="hidden md:block" />
              <span className="text-white">Supercharged with AI.</span>
            </h3>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              Save time, boost efficiency, and streamline your business with AI automation from ScaleAlpha.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#00ffcc] text-black font-bold hover:bg-[#00ffcc]/90 transition-all text-sm group w-full sm:w-auto"
              >
                Book a call
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a 
                href="https://wa.me/+8801605796880"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-white/10 border border-white/5 text-white font-medium hover:bg-white/20 transition-all text-sm backdrop-blur-sm w-full sm:w-auto"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                Talk on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Fade to Black */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      </section>

      {/* Main Footer Links */}
      <div className="bg-[#050505] pt-20 pb-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            {/* Logo/Brand info */}
            <div className="md:col-span-12 lg:col-span-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-[#00ffcc] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-sm bg-black/20" />
                </div>
                <span className="text-2xl font-bold text-white tracking-tight">ScaleAlpha</span>
              </div>
              <p className="text-zinc-500 text-lg max-w-xs leading-relaxed">
                Powering businesses with AI-driven automation.
              </p>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-4 lg:col-span-2 lg:ml-auto">
              <h4 className="text-zinc-300 font-bold uppercase tracking-widest text-sm mb-6">Explore</h4>
              <ul className="space-y-4">
                <li><a href="#services" className="text-zinc-500 hover:text-white transition-colors">Services</a></li>
                <li><a href="#case-studies" className="text-zinc-500 hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#process" className="text-zinc-500 hover:text-white transition-colors">Process</a></li>
                <li><a href="#faq" className="text-zinc-500 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#contact" className="text-zinc-500 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 lg:col-span-2">
              <h4 className="text-zinc-300 font-bold uppercase tracking-widest text-sm mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 lg:col-span-2">
              <h4 className="text-zinc-300 font-bold uppercase tracking-widest text-sm mb-6">Connect</h4>
              <ul className="space-y-4">
                <li><a href="https://facebook.com/bijoymallick.official" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">Facebook</a></li>
                <li><a href="https://linkedin.com/in/bijoymallickofficial" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="mailto:bijoymallick213@gmail.com" className="text-zinc-500 hover:text-white transition-colors">Email</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm">
              &copy; {currentYear} ScaleAlpha AI Automation Agency. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <p className="text-zinc-600 text-sm italic">Built for the future of work.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
