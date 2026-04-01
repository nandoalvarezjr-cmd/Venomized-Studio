import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search, Lightbulb, PenTool, CheckCircle, Rocket, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    icon: Search,
    title: 'Discovery',
    desc: 'Deep dive into vision, audience, and cultural context. We identify the creative problem before solving it.',
    client: 'Vision, Goals, Inspiration',
    studio: 'Audit, Strategy, Research'
  },
  {
    icon: Lightbulb,
    title: 'Direction',
    desc: 'Concept development and moodboarding. We define the visual world and narrative framework.',
    client: 'Feedback, Alignment',
    studio: 'Moodboards, Concepts, Narrative'
  },
  {
    icon: PenTool,
    title: 'Development',
    desc: 'The buildout phase. We translate the direction into tangible brand assets and systems.',
    client: 'Review, Refinement',
    studio: 'Design, Identity, Assets'
  },
  {
    icon: CheckCircle,
    title: 'Refinement',
    desc: 'Polishing the details. We ensure every element aligns with the core creative direction.',
    client: 'Final Approval',
    studio: 'Detailing, Polishing'
  },
  {
    icon: Rocket,
    title: 'Delivery',
    desc: 'Final asset rollout. We provide everything you need to launch your creative world.',
    client: 'Launch Ready',
    studio: 'Final Files, Guidelines'
  },
  {
    icon: Layers,
    title: 'Expansion',
    desc: 'Ongoing support and scaling. We help your brand evolve and grow within its new identity.',
    client: 'Growth, New Needs',
    studio: 'Add-ons, Support'
  }
];

export default function Process() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-3xl">
          <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Workflow</span>
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-8">
            Organized <br /> <span className="text-brand-acid text-5xl md:text-7xl">Creativity</span>
          </h1>
          <p className="text-xl text-brand-bone/60 font-light leading-relaxed">
            We make premium creative work feel organized and trustworthy. 
            Our process reduces uncertainty and ensures high-impact results.
          </p>
        </div>

        <div className="space-y-12 mb-40">
          {STEPS.map((step, i) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 p-8 md:p-12 bg-brand-offblack border border-white/5 hover:border-brand-acid/20 transition-all"
            >
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 bg-brand-acid text-brand-black flex items-center justify-center font-display font-bold text-xl mb-4">
                  0{i + 1}
                </div>
                <div className="w-px h-full bg-white/10 hidden md:block" />
              </div>
              <div className="md:col-span-11">
                <div className="flex items-center gap-4 mb-6">
                  <step.icon className="text-brand-acid" size={32} />
                  <h3 className="text-3xl font-display font-bold uppercase tracking-tight">{step.title}</h3>
                </div>
                <p className="text-xl text-brand-bone/70 mb-8 font-light max-w-3xl">
                  {step.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-acid mb-3">Client Provides</h4>
                    <p className="text-brand-bone/50 text-sm">{step.client}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-acid mb-3">Studio Provides</h4>
                    <p className="text-brand-bone/50 text-sm">{step.studio}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold uppercase tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: 'How long does a typical project take?', a: 'Timelines vary by scope. A starter brand identity usually takes 2-3 weeks, while immersive identities or campaign direction can take 4-8+ weeks.' },
              { q: 'How many revisions are included?', a: 'We typically include 2 rounds of major refinements after the initial direction is approved. Our process is designed to align early so revisions are minimal.' },
              { q: 'What files will I receive?', a: 'You will receive all necessary source files, web-ready assets, and a comprehensive brand guideline document to ensure consistent rollout.' },
              { q: 'Do you offer custom scopes?', a: 'Yes. While our services are modular, we often build custom packages for unique projects, events, or long-term creative partnerships.' }
            ].map((faq, i) => (
              <details key={i} className="group bg-brand-offblack border border-white/5 p-6 cursor-pointer">
                <summary className="flex justify-between items-center font-bold uppercase tracking-widest text-sm list-none">
                  {faq.q}
                  <span className="text-brand-acid group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-6 text-brand-bone/50 font-light leading-relaxed text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
