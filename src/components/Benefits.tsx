'use client';

import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

const benefits = [
  {
    icon: <Zap className="text-white relative z-10" size={32} strokeWidth={1.5} />,
    title: "Operational Efficiency",
    description: "Custom AI automation systems using n8n and Zapier to eliminate repetitive tasks and reduce costs."
  },
  {
    icon: <img src="https://i.ibb.co.com/nGwbywD/Profit.png" alt="Profit" className="w-8 h-8 object-contain relative z-10" />,
    title: "Maximum Revenue",
    description: "High-performance ads and sales funnel optimization designed to maximize your conversion and scalable growth."
  },
  {
    icon: <img src="https://i.ibb.co.com/d0HxTRW7/Funnel.png" alt="Funnel" className="w-8 h-8 object-contain relative z-10" />,
    title: "High-Quality Leads",
    description: "Our in-house SaaS product delivers verified, high-quality B2B leads using advanced filtering."
  }
];

export default function Benefits() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 px-4 sm:px-0">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 uppercase tracking-tight"
          >
            For Your Business <span className="text-[#00ffcc]">Growth</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed"
          >
            Driven by AI and automation, we eliminate bottlenecks and build systems designed for scalable conversion.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1240px] mx-auto justify-items-center">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{
                width: '100%',
                maxWidth: '397px',
                minHeight: '180px',
                background: 'rgba(24, 24, 27, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px'
              }}
              className="w-full group p-6 md:p-8 relative overflow-hidden flex flex-col justify-start hover:border-[#00ffcc]/30 transition-colors duration-500"
            >
              {/* Bottom Glow Effect exactly like the picture */}
              <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[300px] h-[180px] bg-[#00F0FF]/30 blur-[50px] pointer-events-none rounded-full" />
              
              <div className="mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-[22px] font-bold text-white mb-2 relative z-10 tracking-tight leading-tight">
                {benefit.title}
              </h3>
              <p className="text-white/90 leading-relaxed text-[15px] relative z-10">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
