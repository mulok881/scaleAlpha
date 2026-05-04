'use client';

import { motion } from 'motion/react';

const steps = [
  {
    number: '1',
    title: 'Strategy & Discovery Call',
    description: 'We begin by thoroughly understanding your business goals, target audience, and current workflow bottlenecks. This deep dive allows us to identify the highest-impact automation opportunities tailored specifically for you.'
  },
  {
    number: '2',
    title: 'Planning & System Architecture',
    description: 'Based on our discovery, we map out a comprehensive automation blueprint. This includes selecting the right tools, designing efficient data flows, and defining clear milestones to ensure a robust and scalable architecture.'
  },
  {
    number: '3',
    title: 'Implementation & Execution',
    description: 'Our expert team brings the plan to life. We build the integrations, develop custom logic, and set up the AI agents. Throughout this phase, we maintain open communication to ensure every detail aligns with your vision.'
  },
  {
    number: '4',
    title: 'Optimization & Scaling',
    description: 'Once deployed, we don\'t just walk away. We monitor system performance, refine the logic based on real-world usage, and identify further opportunities to scale your operations as your business grows.'
  }
];

export default function Process() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 uppercase tracking-tight"
          >
            Our <span className="text-[#00ffcc]">Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-2xl"
          >
            A systematic approach to transforming your manual workflows into intelligent, automated systems.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{
                width: '100%',
                background: 'rgba(24, 24, 27, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px'
              }}
              className="group p-6 md:p-8 relative overflow-hidden flex flex-col justify-start hover:border-[#00ffcc]/30 transition-colors duration-500"
            >
              {/* Bottom Glow Effect */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 h-32 bg-[#00F0FF]/10 blur-[40px] pointer-events-none rounded-full" />
              
              <div className="mb-6">
                <span className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-b from-[#00ffcc] to-[#00ccaa] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,204,0.4)] opacity-90 group-hover:opacity-100 transition-all duration-300">
                  {step.number}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-3 relative z-10 uppercase tracking-wide">
                {step.title}
              </h3>
              
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed relative z-10">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
