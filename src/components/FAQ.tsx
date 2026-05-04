'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How can AI automation help my business?",
    answer: "AI automation streamlines repetitive tasks, reduces human error, and provides deeper insights into your data. This allows your team to focus on high-value creative work while AI handles the mundane operations, leading to increased efficiency and lower costs."
  },
  {
    question: "What industries do you serve?",
    answer: "We serve a wide range of industries including Real Estate, E-commerce, Logistics, SaaS, and Professional Services. Any business with digital workflows can benefit from our automation solutions."
  },
  {
    question: "How long does it take to implement AI automation?",
    answer: "The timeline depends on the complexity of the workflow. Small automations can be live in a few days, while larger, more integrated systems typically take 2-4 weeks to fully design, test, and deploy."
  },
  {
    question: "Is my data secure with AI automation?",
    answer: "Security is our top priority. We implement end-to-end encryption, regular security audits, and ensure all automations comply with industry regulations like GDPR and SOC2. Your data remains private and protected at all times."
  },
  {
    question: "Can I get a demo before committing?",
    answer: "Absolutely! We offer a free consultation and a prototype demo for select workflows so you can see exactly how automation will impact your bottom line before you commit to a full implementation."
  }
];

function FAQItem({ question, answer, isOpen, onClick }: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onClick: () => void;
  key?: React.Key;
}) {
  return (
    <div className="mb-4">
      <button
        onClick={onClick}
        className="w-full px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-between text-left group bg-[#0D0D0D] border border-white/5 rounded-2xl transition-all hover:bg-[#111] focus:outline-none"
      >
        <span className={`text-base sm:text-lg md:text-xl font-medium transition-colors ${isOpen ? 'text-[#00ffcc]' : 'text-zinc-300 group-hover:text-white'}`}>
          {question}
        </span>
        <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#00ffcc]' : 'text-zinc-500'}`}>
          <Plus size={24} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-6 pt-2 text-zinc-400 leading-relaxed text-base md:text-lg bg-[#0D0D0D] border-x border-b border-white/5 rounded-b-2xl -mt-4 relative z-0">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#050505]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="text-[#00ffcc] text-sm font-bold tracking-[0.2em] uppercase">
                Answers
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight">
                FAQs
              </h2>
            </motion.div>
          </div>

          {/* FAQ List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
