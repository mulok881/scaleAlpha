'use client';

import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { useEffect } from 'react';

const caseStudiesData: Record<string, any> = {
  notionflow: {
    title: 'How NotionFlow Streamlined\nWorkflows & Cut Manual Hours by 40%',
    industry: 'SaaS',
    clientType: 'B2B Software',
    focusArea: 'Internal Workflow Automation',
    challenge: [
      'NotionFlow needed 500 leads daily, but paying multiple employees for lead generation yielded poor results.',
      'The process was expensive, slow, and unable to scale to meet their ambitious growth targets.'
    ],
    strategy: [
      'We designed an intelligent AI-powered agent to automate lead discovery requiring just 4 simple inputs.',
      'This established a 24/7 scalable framework tailored exactly to their target customer profile.'
    ],
    solution: [
      'We built a comprehensive agent for end-to-end discovery and qualification.',
      'Features included automated scoring, real-time data enrichment, and seamless CRM integration to streamline their entire pipeline.'
    ],
    impact: [
      { value: '5', label: 'Full-time employees replaced' },
      { value: '80%', label: 'Reduction in costs' },
      { value: '24/7', label: 'Capacity with high-quality output' }
    ],
    bgGlow: 'bg-emerald-500/10',
    image: 'https://i.ibb.co.com/x8DkKsNP/case-lead-gen.jpg'
  },
  freshfuel: {
    title: 'AI Customer Support Agent\nScaling Support with AI',
    industry: 'Fintech',
    clientType: 'Financial Services',
    focusArea: 'Customer Support Automation',
    challenge: [
      'Expensive human team with limited hours.',
      'Unanswered queries after hours.',
      'Slow response times and inconsistent quality.'
    ],
    strategy: [
      'Design a 24/7 agent handling unlimited simultaneous chats.',
      'Train on company knowledge base.',
      'Multi-language support.'
    ],
    solution: [
      'Developed NLU (Natural Language Understanding) system.',
      'Context-aware responses.',
      'Ticketing system integration.'
    ],
    impact: [
      { value: '24/7', label: 'Availability' },
      { value: 'Instant', label: 'Response time' },
      { value: '70%', label: 'Reduced support costs' },
      { value: 'Yes', label: 'Improved customer satisfaction' }
    ],
    bgGlow: 'bg-[#00ffcc]/10',
    image: 'https://i.ibb.co.com/jv2yk8kS/case-support.jpg'
  },
  estateflow: {
    title: 'Messenger & WhatsApp\nAutomation',
    industry: 'E-commerce',
    clientType: 'Online Retailer',
    focusArea: 'Messaging Automation',
    challenge: [
      '2000+ daily messages across platforms',
      'Manual handling causing delays and missed orders',
      'Staff burnout from repetitive queries'
    ],
    strategy: [
      'Create intelligent categorization and smart auto-responses',
      'Build automated order processing and unified dashboard'
    ],
    solution: [
      'Comprehensive messaging system',
      'Automated order capture',
      'Smart response templates',
      'Real-time analytics'
    ],
    impact: [
      { value: '85%', label: 'Reduced manual workload' },
      { value: 'Zero', label: 'Missed orders' },
      { value: 'Yes', label: 'Increased sales conversion' },
      { value: 'Less', label: 'Stressed staff' }
    ],
    bgGlow: 'bg-[#4ade80]/10',
    image: 'https://i.ibb.co.com/x85kHZdx/case-messenger.jpg'
  }
};

export default function CaseStudyDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;
  
  const caseStudy = id && caseStudiesData[id] ? caseStudiesData[id] : caseStudiesData['notionflow'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-32 overflow-hidden relative">
      {/* Abstract Glow in the background */}
      <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${caseStudy.bgGlow} blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3`} />
      
      <div className="container mx-auto px-6 max-w-[900px] relative z-10">
        
        {/* Back Button */}
        <div className="flex justify-center mb-16">
          <button 
            onClick={() => router.push('/')}
            className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-semibold tracking-tight leading-[1.1] mb-16 whitespace-pre-line"
          >
            {caseStudy.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-24"
          >
            <div className="text-center">
              <div className="text-zinc-400 text-sm mb-2">Industry</div>
              <div className="text-lg font-semibold">{caseStudy.industry}</div>
            </div>
            <div className="text-center">
              <div className="text-zinc-400 text-sm mb-2">Client Type</div>
              <div className="text-lg font-semibold">{caseStudy.clientType}</div>
            </div>
            <div className="text-center">
              <div className="text-zinc-400 text-sm mb-2">Focus Area</div>
              <div className="text-lg font-semibold">{caseStudy.focusArea}</div>
            </div>
          </motion.div>
        </div>

        {/* Feature Image */}
        {caseStudy.image && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full bg-[#111] border border-white/10 rounded-[2rem] p-4 md:p-6 mb-24 h-[400px] md:h-[600px] lg:h-[700px]"
          >
            <img 
              src={caseStudy.image} 
              alt={caseStudy.title}
              className="w-full h-full object-contain rounded-[1.5rem]"
            />
          </motion.div>
        )}

        {/* Content Divider */}
        <div className="w-full h-px bg-white/10 mb-16" />

        {/* Sections */}
        <div className="space-y-24">
          
          {/* CHALLENGE */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-[#00ffcc] text-sm font-bold tracking-widest uppercase mb-8">
              Challenge
            </h2>
            <div className="text-[28px] md:text-[36px] font-medium leading-[1.3] tracking-tight text-white space-y-4">
              {caseStudy.challenge.map((text: string, i: number) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* STRATEGY */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-[#00ffcc] text-sm font-bold tracking-widest uppercase mb-8">
              Strategy
            </h2>
            <div className="text-[28px] md:text-[36px] font-medium leading-[1.3] tracking-tight text-white space-y-4">
              {caseStudy.strategy.map((text: string, i: number) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* SOLUTION */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-[#00ffcc] text-sm font-bold tracking-widest uppercase mb-8">
              Solutions
            </h2>
            <div className="text-[28px] md:text-[36px] font-medium leading-[1.3] tracking-tight text-white space-y-4">
              {caseStudy.solution.map((text: string, i: number) => (
                <p key={i} className={i > 0 ? "text-zinc-400 text-[22px] md:text-[28px] !leading-relaxed mt-4" : ""}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* IMPACT */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-[#00ffcc] text-sm font-bold tracking-widest uppercase mb-6">
              Impact
            </h2>
            <h3 className="text-[32px] md:text-[40px] font-medium leading-[1.3] tracking-tight text-white mb-8">
              Saving Time. Boosting Output.
            </h3>
            
            <div className="w-full h-[1px] bg-white/10 mb-12" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {caseStudy.impact.map((stat: any, i: number) => (
                <div key={i}>
                  <div className="text-[56px] md:text-[80px] font-medium leading-none tracking-tight mb-4 bg-gradient-to-r from-[#00ffcc] to-[#00ccaa] bg-clip-text text-transparent drop-shadow-lg">
                    {stat.value}
                  </div>
                  <div className="text-zinc-400 text-lg md:text-xl font-medium max-w-[200px] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pt-16 pb-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-6">Want similar results for your business?</h3>
            <button
               onClick={() => router.push('/#contact')} 
               className="bg-[#00ffcc] text-black px-8 py-4 rounded-xl font-medium hover:bg-[#c2e640] transition-colors"
            >
              Let's Discuss Your Project
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
