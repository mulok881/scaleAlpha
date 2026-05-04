'use client';

import { motion } from 'motion/react';
import { Send, Clock, ArrowRight, MessageSquare, Mail } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden bg-[#050505]">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#1a3a2a]/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#00ffcc]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#00ffcc] text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <MessageSquare size={16} />
              <span>Get in Touch</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight"
            >
              Ready to <span className="text-[#00ffcc]">ScaleAlpha?</span>
            </motion.h2>
            <p className="text-zinc-400 text-lg md:text-xl">
              Let's discuss how we can automate your business and drive exponential growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0a0a] border border-white/5 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-12 shadow-2xl relative overflow-hidden"
            >
              {/* Form Inner Glow */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              {submitted ? (
                <div className="py-20 text-center">
                  <div className="w-20 h-20 bg-[#00ffcc]/20 rounded-full flex items-center justify-center mx-auto mb-6 text-[#00ffcc]">
                    <Send size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-zinc-400 text-lg">We'll get back to you lightning fast.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-[#00ffcc] hover:underline font-medium"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-zinc-200 text-sm font-medium ml-1">Full Name</label>
                      <input 
                        type="text" 
                        id="name"
                        required
                        placeholder="John Doe"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ffcc] focus:bg-white/[0.05] transition-all placeholder:text-zinc-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-zinc-200 text-sm font-medium ml-1">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        required
                        placeholder="john@company.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ffcc] focus:bg-white/[0.05] transition-all placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="text-zinc-200 text-sm font-medium ml-1">Company / Organization</label>
                    <input 
                      type="text" 
                      id="company"
                      placeholder="Company Name"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ffcc] focus:bg-white/[0.05] transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-zinc-200 text-sm font-medium ml-1">Message</label>
                    <textarea 
                      id="message"
                      required
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ffcc] focus:bg-white/[0.05] transition-all resize-none placeholder:text-zinc-600"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 rounded-2xl bg-white text-black font-bold hover:bg-[#00ffcc] transition-all text-lg shadow-xl flex items-center justify-center gap-2 group disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        Send Message
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
