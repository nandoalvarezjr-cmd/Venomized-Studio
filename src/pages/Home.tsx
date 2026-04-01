import React from 'react';
import Hero from '@/src/components/sections/Hero';
import FeaturedWork from '@/src/components/sections/FeaturedWork';
import ServicesPreview from '@/src/components/sections/ServicesPreview';
import CTASection from '@/src/components/sections/CTASection';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      
      {/* Positioning Strip */}
      <div className="bg-brand-acid py-6 overflow-hidden border-y border-brand-black/10">
        <div className="flex whitespace-nowrap animate-marquee gap-12 text-brand-black font-display font-bold uppercase tracking-widest text-sm">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              <span>Visual Branding</span>
              <span className="w-2 h-2 bg-brand-black rotate-45" />
              <span>Storytelling</span>
              <span className="w-2 h-2 bg-brand-black rotate-45" />
              <span>Theme Direction</span>
              <span className="w-2 h-2 bg-brand-black rotate-45" />
            </span>
          ))}
        </div>
      </div>

      <FeaturedWork />
      
      {/* What We Build Section (Additional Context) */}
      <section className="py-32 px-6 bg-brand-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="w-12 h-1 bg-brand-acid" />
              <h3 className="text-2xl font-display font-bold uppercase">Intentional Visuals</h3>
              <p className="text-brand-bone/50 font-light leading-relaxed">
                Brand visuals that look intentional and culturally relevant. We don't do generic; we do identity.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-1 bg-brand-acid" />
              <h3 className="text-2xl font-display font-bold uppercase">Emotional Connection</h3>
              <p className="text-brand-bone/50 font-light leading-relaxed">
                Story systems that connect emotionally. We build narratives that turn attention into loyalty.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-1 bg-brand-acid" />
              <h3 className="text-2xl font-display font-bold uppercase">Full Creative Worlds</h3>
              <p className="text-brand-bone/50 font-light leading-relaxed">
                Theme direction that creates a full creative world. Immersive experiences for launches and events.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServicesPreview />
      
      {/* Process Preview */}
      <section className="py-32 px-6 bg-brand-black">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Workflow</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">The <span className="italic text-brand-bone/30">Process</span></h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Discover', desc: 'Deep dive into vision' },
            { step: '02', title: 'Develop', desc: 'Concept & strategy' },
            { step: '03', title: 'Direct', desc: 'Visual buildout' },
            { step: '04', title: 'Deliver', desc: 'Asset rollout' }
          ].map((item, i) => (
            <div key={item.step} className="text-center group">
              <div className="text-4xl md:text-6xl font-display font-bold text-brand-bone/10 mb-4 group-hover:text-brand-acid/20 transition-colors">{item.step}</div>
              <h4 className="text-xl font-bold uppercase mb-2">{item.title}</h4>
              <p className="text-brand-bone/40 text-sm font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
