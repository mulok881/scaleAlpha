'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Zap, TrendingUp, ShoppingBag, Palette, Target, ShieldCheck, Hexagon } from 'lucide-react';
import { useState } from 'react';

const services = [
  { 
    id: '01', 
    title: 'AI & Automation', 
    description: 'Custom-built automation systems using n8n, Zapier, and AI frameworks to eliminate repetitive tasks, reduce costs, and improve operational efficiency.',
    icon: <Zap size={24} />,
    tags: ['n8n', 'Zapier', 'AI Frameworks', 'Efficiency']
  },
  { 
    id: '02', 
    title: 'Digital Marketing', 
    description: 'High-performance Meta Ads, Google Ads, and Social Media Management focused on ROI, conversion optimization, and scalable growth.',
    icon: <TrendingUp size={24} />,
    tags: ['Meta Ads', 'Google Ads', 'SMM', 'ROI focus']
  },
  { 
    id: '03', 
    title: 'E-commerce', 
    description: 'Shopify store setup, customization, and sales funnel optimization designed to maximize conversion and revenue.',
    icon: <ShoppingBag size={24} />,
    tags: ['Shopify', 'Funnel Optimization', 'Conversion', 'Revenue']
  },
  { 
    id: '04', 
    title: 'Creative Content', 
    description: 'Premium UI/UX design, high-quality graphics, and engaging video content tailored for brand growth and social media performance.',
    icon: <Palette size={24} />,
    tags: ['UI/UX Design', 'Graphics', 'Video Content', 'Social Media']
  },
  { 
    id: '05', 
    title: 'Lead Generation', 
    description: 'Our in-house SaaS product, LeadSpark, delivers verified, high-quality B2B leads using advanced filtering (keyword, location, volume).',
    icon: <Target size={24} />,
    tags: ['LeadSpark', 'B2B Leads', 'Data Filtering', 'Qualified']
  },
  { 
    id: '06', 
    title: 'Cyber Security', 
    description: 'Advanced security solutions including vulnerability assessment, penetration testing, and infrastructure protection.',
    icon: <ShieldCheck size={24} />,
    tags: ['Pentesting', 'Vuln Assessment', 'Protection', 'Infrastructure']
  },
];

export default function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="services" className="py-16 sm:py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-10 sm:mb-12">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter"
          >
            Our <span className="text-[#00ffcc]">Services</span>
          </motion.h2>
          <a 
            href="#services" 
            className="flex items-center gap-2 text-[#00ffcc] hover:text-white transition-colors font-medium group pb-1 self-start sm:self-auto"
          >
            See all services
            <ArrowUpRight size={18} className="translate-y-0.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative border-bottom border-white/10 overflow-hidden"
            >
              <div className="flex flex-col">
                <a 
                  href={`#${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex items-center justify-between py-6 sm:py-8 md:py-10 transition-all group-hover:px-4"
                >
                  <div className="flex items-center gap-3 sm:gap-6 md:gap-12">
                    <span className="text-base sm:text-xl md:text-2xl font-mono text-zinc-500 group-hover:text-[#00ffcc] transition-colors shrink-0">
                      .{service.id}/
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white transition-all uppercase">
                      {service.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full border border-white/10 text-[#00ffcc] group-hover:border-[#00ffcc] group-hover:bg-[#00ffcc] group-hover:text-white transition-all duration-500 shrink-0 ml-2">
                    <ArrowUpRight size={20} className="transition-transform duration-500 group-hover:rotate-0 rotate-45 md:rotate-0" />
                  </div>
                </a>

                {/* Animated Details */}
                <AnimatePresence>
                  {hoveredId === service.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                      className="px-3 sm:px-4 pb-8 sm:pb-12 md:pb-16"
                    >
                      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                        {/* Icon Hexagon / Shape */}
                        <div className="relative shrink-0 flex items-center justify-center w-[88px] h-[88px]">
                          {service.id === '01' ? (
                            <svg 
                              width="88" 
                              height="88" 
                              viewBox="0 0 100 100" 
                              fill="currentColor" 
                              className="text-[#00ffcc] absolute inset-0"
                            >
                              <mask id="holeMask">
                                <rect width="100" height="100" fill="white" />
                                <rect x="35" y="35" width="30" height="30" rx="8" fill="black" />
                              </mask>
                              <g mask="url(#holeMask)">
                                <rect x="38" y="5" width="24" height="90" rx="2" />
                                <rect x="5" y="38" width="90" height="24" rx="2" />
                                <g transform="rotate(45 50 50)">
                                  <rect x="38" y="5" width="24" height="90" rx="2" />
                                  <rect x="5" y="38" width="90" height="24" rx="2" />
                                </g>
                              </g>
                            </svg>
                          ) : service.id === '02' ? (
                            <svg 
                              width="88" 
                              height="88" 
                              viewBox="0 0 100 100" 
                              fill="currentColor" 
                              className="text-[#00ffcc] absolute inset-0"
                            >
                              <mask id="holeMask2">
                                <rect width="100" height="100" fill="white" />
                                <circle cx="68" cy="56" r="15" fill="black" />
                              </mask>
                              <g mask="url(#holeMask2)">
                                <circle cx="68" cy="56" r="28" />
                                <path d="M68 56 L20 22" stroke="currentColor" strokeWidth="8" />
                                <circle cx="20" cy="22" r="11" />
                                <path d="M68 56 L68 15" stroke="currentColor" strokeWidth="8" />
                                <circle cx="68" cy="15" r="11" />
                                <path d="M68 56 L42 85" stroke="currentColor" strokeWidth="8" />
                                <circle cx="42" cy="85" r="11" />
                              </g>
                            </svg>
                          ) : service.id === '03' ? (
                            <div 
                              className="absolute inset-0 bg-[#00ffcc] w-full h-full group-hover:drop-shadow-[0_0_15px_rgba(0,255,204,0.5)] transition-all"
                              style={{
                                WebkitMaskImage: `url('https://i.ibb.co.com/GQPnnmzt/Chat-GPT-Image-May-2-2026-05-40-49-PM-Photoroom.png')`,
                                WebkitMaskSize: 'contain',
                                WebkitMaskPosition: 'center',
                                WebkitMaskRepeat: 'no-repeat',
                                maskImage: `url('https://i.ibb.co.com/GQPnnmzt/Chat-GPT-Image-May-2-2026-05-40-49-PM-Photoroom.png')`,
                                maskSize: 'contain',
                                maskPosition: 'center',
                                maskRepeat: 'no-repeat'
                              }}
                            />
                          ) : service.id === '04' ? (
                            <svg 
                              width="88" 
                              height="88" 
                              viewBox="0 0 100 100" 
                              fill="currentColor" 
                              className="text-[#00ffcc] absolute inset-0"
                            >
                              <rect x="18" y="18" width="64" height="64" rx="16" stroke="currentColor" strokeWidth="8" fill="none" />
                              <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="8" fill="none" />
                              <circle cx="66" cy="34" r="5" fill="currentColor" />
                            </svg>
                          ) : service.id === '05' ? (
                            <svg 
                              width="88" 
                              height="88" 
                              viewBox="0 0 100 100" 
                              fill="currentColor" 
                              className="text-[#00ffcc] absolute inset-0"
                            >
                              <path d="M20,10 L4,35 L13,35 L13,95 L27,95 L27,35 L36,35 Z" />
                              <path d="M50,40 L34,65 L43,65 L43,95 L57,95 L57,65 L66,65 Z" />
                              <path d="M80,0 L64,25 L73,25 L73,95 L87,95 L87,25 L96,25 Z" />
                            </svg>
                          ) : service.id === '06' ? (
                            <svg 
                              width="88" 
                              height="88" 
                              viewBox="0 0 24 24" 
                              fill="currentColor" 
                              className="text-[#00ffcc] absolute inset-0 group-hover:drop-shadow-[0_0_15px_rgba(0,255,204,0.5)] transition-all"
                            >
                              <path d="M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727"/>
                            </svg>
                          ) : (
                            <Hexagon size={88} className="text-[#00ffcc] fill-[#00ffcc] absolute inset-0" />
                          )}
                          <div className="relative z-10 flex items-center justify-center text-black">
                            {service.id !== '01' && service.id !== '02' && service.id !== '03' && service.id !== '04' && service.id !== '05' && service.id !== '06' && service.icon}
                          </div>
                        </div>

                        {/* Description and Tags */}
                        <div className="max-w-2xl">
                          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8">
                            {service.description}
                          </p>
                          <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {service.tags.map((tag, i) => (
                              <span key={i} className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest uppercase text-white">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] shadow-[0_0_8px_rgba(0,255,204,0.6)]" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Horizontal Line */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 group-hover:bg-[#00ffcc] transition-colors duration-500 shadow-[0_0_15px_rgba(0,255,204,0.3)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
