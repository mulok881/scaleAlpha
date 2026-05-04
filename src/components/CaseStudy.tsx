'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

const caseStudies = [
  {
    id: 'notionflow',
    slug: 'case-study/notionflow',
    category: 'SaaS',
    title: 'How NotionFlow Streamlined Workflows & Cut Manual Hours by 40%',
    description: 'We automated lead processing, task assignments, and email responses, allowing the team to focus on high-value work.',
    stats: [
      { label: 'Increased Efficiency', value: '40%' },
      { label: 'Reduction In Manual Time', value: '70%' }
    ],
    image: 'https://i.ibb.co.com/x8DkKsNP/case-lead-gen.jpg',
    color: 'from-[#1e3a8a] to-[#0f172a]'
  },
  {
    id: 'freshfuel',
    slug: 'case-study/freshfuel',
    category: 'Fintech',
    title: 'FreshFuel: Scaling Support with AI to Save $12,000 Monthly',
    description: 'Implementing a custom RAG-based AI agent to resolve 85% of tier-1 support tickets instantly, 24/7.',
    stats: [
      { label: 'Monthly Savings', value: '$12k' },
      { label: 'AI Resolution Rate', value: '85%' }
    ],
    image: 'https://i.ibb.co.com/jv2yk8kS/case-support.jpg',
    color: 'from-emerald-900 to-black'
  },
  {
    id: 'estateflow',
    slug: 'case-study/estateflow',
    category: 'E-commerce',
    title: 'Messenger & WhatsApp Automation',
    description: 'Comprehensive messaging system with automated order capture, smart response templates, and real-time analytics.',
    stats: [
      { label: 'Reduced manual workload', value: '85%' },
      { label: 'Missed orders', value: 'Zero' }
    ],
    image: 'https://i.ibb.co.com/x85kHZdx/case-messenger.jpg',
    color: 'from-purple-900 to-black'
  }
];

export default function CaseStudy() {
  const router = useRouter();

  return (
    <section id="case-study" className="py-16 sm:py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 uppercase tracking-tight"
          >
            Case <span className="text-[#00ffcc]">Studies</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {caseStudies.map((study, index) => (
            <motion.div 
              key={study.id}
              onClick={() => router.push(`/${study.slug}`)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#141414] border border-white/5 rounded-3xl overflow-hidden shadow-2xl cursor-pointer group hover:border-white/10 transition-colors relative flex flex-col justify-between min-h-[340px] sm:aspect-square"
            >
              {/* Arrow Button */}
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white backdrop-blur-md border border-white/10 group-hover:bg-white/10 transition-colors z-10 hidden sm:flex">
                <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 flex flex-col h-full justify-between">
                <div>
                  <span className="text-zinc-500 text-xs font-medium tracking-wider mb-4 block uppercase">{study.category}</span>
                  <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4 leading-[1.3] tracking-tight group-hover:text-[#00ffcc] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8 line-clamp-3">
                    {study.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 sm:gap-8 mt-auto">
                  {study.stats.map((stat, sIndex) => (
                    <div key={sIndex}>
                      <div className="text-3xl md:text-4xl font-semibold text-white mb-2">{stat.value}</div>
                      <div className="text-zinc-400 text-xs md:text-sm leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
