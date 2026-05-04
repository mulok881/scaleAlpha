'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Facebook, Instagram, Twitter, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const teamMembers = [
  {
    id: 1,
    name: "Bijoy Mallick",
    role: "Founder & AI Automation Specialist",
    image: "/ChatGPT Image May 2, 2026, 12_45_23 PM 1.png",
    color: "bg-[#7CD5E4]",
    bio: "Digital Marketing & AI Automation Specialist and the Founder of LeadSpark. With 2+ years of hands-on experience, he has engineered 100+ automation workflows across industries. He specializes in advanced AI automation using tools like n8n, Zapier, and modern AI frameworks.",
    mission: "To empower businesses and agencies with scalable, automation-first lead generation systems.",
    links: [
      { label: "Facebook", url: "https://www.facebook.com/bijoymallick.official/" },
      { label: "Instagram", url: "https://www.instagram.com/bijoymollick.official/" },
      { label: "X", url: "https://x.com/BijoyMallickX" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/bijoymallickofficial/" },
      { label: "Portfolio", url: "https://ai-automation-by-bijoy.lovable.app/" },
      { label: "WhatsApp", url: "https://wa.me/8801605796880" }
    ]
  },
  {
    id: 2,
    name: "Sajid Hasan",
    role: "Co-Founder & Automation Strategist",
    image: "/ChatGPT Image May 2, 2026, 12_45_26 PM 1.png",
    color: "bg-[#E6A99A]",
    bio: "Co-Founder of LeadSpark, helping businesses discover verified leads through automation. Began his journey in 2025 with a strong focus on AI automation, cybersecurity, and web development. He works on system logic, product direction, and intelligent workflows.",
    mission: "Building scalable systems to simplify lead generation and digital operations.",
    links: [
      { label: "Facebook", url: "https://www.facebook.com/share/1H1MxZqom7/?mibextid=wwXIfr" },
      { label: "Instagram", url: "https://www.instagram.com/exp_sajid_69?igsh=Y2pwd3didGk4b2pl&utm_source=qr" },
      { label: "Portfolio", url: "https://myprotfolio6938.lovable.app" },
      { label: "WhatsApp", url: "https://wa.me/8801620039469" }
    ]
  },
  {
    id: 3,
    name: "Alif Arafat",
    role: "Marketing Consultant & Shopify Growth Specialist",
    image: "/ChatGPT Image May 2, 2026, 12_45_28 PM 1.png",
    color: "bg-[#E2C382]",
    bio: "Results-driven marketing consultant with 2+ years of experience in digital growth and brand strategy. He specializes in data-driven marketing, Shopify store optimization, and precise audience targeting.",
    mission: "Driving data-backed growth and high-performing e-commerce strategies.",
    links: []
  },
  {
    id: 4,
    name: "S. M. Nizam Uddin Niaz",
    role: "Digital Marketing Specialist & Graphic Designer",
    image: "/ChatGPT Image May 2, 2026, 12_45_30 PM 1.png",
    color: "bg-[#D89CF6]",
    bio: "A multidisciplinary digital growth specialist with a focus on high-converting Google Ads and premium visual design. I bridge the gap between data-driven marketing and aesthetic storytelling to optimize ROAS.",
    mission: "Transforming brand visions into measurable business growth through strategic advertising and precision-led graphics.",
    links: []
  },
  {
    id: 5,
    name: "Nillkanta Mallick",
    role: "Cybersecurity Specialist & Ethical Hacker",
    image: "/ChatGPT Image May 2, 2026, 12_45_32 PM 1.png",
    color: "bg-[#7CE4A5]",
    bio: "Cybersecurity Specialist and Ethical Hacker with 2+ years of practical experience in identifying vulnerabilities and securing modern digital infrastructures. Specializes in penetration testing and system hardening.",
    mission: "Protecting digital systems through proactive security and advanced ethical hacking.",
    links: []
  }
];

export default function Team() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedMember]);

  const slide = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -404 : 404;
      containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="team" className="py-16 sm:py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 uppercase tracking-tight"
            >
              Meet Our <span className="text-[#00ffcc]">Team</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-zinc-400 text-lg leading-relaxed"
            >
              The dedicated professionals behind our successful automation solutions.
            </motion.p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => slide('left')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 hover:border-[#00ffcc] transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => slide('right')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 hover:border-[#00ffcc] transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Slider Container */}
        <div className="relative -mx-6 px-6 md:mx-0 md:px-0">
          <div 
            ref={containerRef}
            className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedMember(member)}
                className="w-[280px] sm:w-[320px] md:w-[380px] flex-shrink-0 snap-start bg-[#141414] border border-white/5 rounded-xl overflow-hidden group hover:-translate-y-2 hover:shadow-xl hover:shadow-[#00ffcc]/10 transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Image Section */}
                <div className="w-full relative overflow-hidden bg-[#1a1a1a]">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white bg-white/20 px-4 py-2 rounded-full backdrop-blur-md text-sm font-medium border border-white/20">View Profile</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col bg-[#141414]">
                  <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-zinc-400 text-sm flex-1 font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for Member Details */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/80 transition-all backdrop-blur-md border border-white/10"
              >
                <X size={20} />
              </button>

              {/* Image side */}
              <div className="w-full md:w-2/5 h-[300px] md:h-auto bg-[#1a1a1a] relative flex-shrink-0">
                 <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-60 md:hidden" />
              </div>
              
              {/* Content side */}
              <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col overflow-y-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">{selectedMember.name}</h2>
                <p className="text-[#00ffcc] font-medium mb-10 text-lg">{selectedMember.role}</p>

                <div className="space-y-10">
                  <div>
                    <h3 className="text-[#00ffcc] text-[12px] font-bold tracking-[2px] uppercase mb-3">Bio</h3>
                    <p className="text-white/90 text-[16px] leading-relaxed">
                      {selectedMember.bio}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#00ffcc] text-[12px] font-bold tracking-[2px] uppercase mb-3">Mission</h3>
                    <p className="text-white/90 text-[16px] leading-relaxed">
                      {selectedMember.mission}
                    </p>
                  </div>
                </div>

                {selectedMember.links && selectedMember.links.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-white/10">
                     <div className="flex flex-wrap gap-3">
                        {selectedMember.links.map((link, i) => (
                          <a 
                            key={i} 
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-[#00ffcc]/10 text-white hover:text-[#00ffcc] text-sm font-medium transition-colors border border-white/10 hover:border-[#00ffcc]/30"
                          >
                            {link.label}
                          </a>
                        ))}
                     </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

