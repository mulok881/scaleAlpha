'use client';

import { motion } from 'motion/react';


const testimonials = [
  {
    quote: "ScaleAlpha saved us 20+ hours weekly with their AI workflows. Truly game-changing.",
    author: "James A.",
    role: "Marketing Agency Owner (USA)",
    image: "https://i.pravatar.cc/150?u=jamesa"
  },
  {
    quote: "Their lead generation system is the most accurate we've ever used. High-quality data only.",
    author: "Sarah J.",
    role: "B2B Consultant (UK)",
    image: "https://i.pravatar.cc/150?u=sarahj"
  },
  {
    quote: "The best team for scaling Shopify brands. Their ads and design are top-notch.",
    author: "Michael C.",
    role: "E-commerce Brand Owner (Singapore)",
    image: "https://i.pravatar.cc/150?u=michaelc"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 uppercase tracking-tight"
          >
            What Our <span className="text-[#00ffcc]">Clients Say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg leading-relaxed"
          >
            Real results from businesses that have embraced the power of AI and automation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-black border border-white/10 p-8 rounded-2xl flex flex-col justify-between"
            >
              <p className="text-zinc-300 text-[17px] leading-relaxed mb-10">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src={t.image} 
                  alt={t.author} 
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex items-center flex-wrap text-[15px]">
                  <span className="text-white font-medium">{t.author}</span>
                  <span className="text-zinc-600 mx-2">•</span>
                  <span className="text-zinc-400">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
