import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">About</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-8">
              Artistic <br /> <span className="text-brand-acid">Edge</span> <br /> Meets Strategy.
            </h1>
            <p className="text-xl text-brand-bone/60 font-light leading-relaxed mb-10">
              Venomized Studio exists to solve creative problems for brands that want to be felt. 
              We believe identity should feel immersive, visuals should carry emotion, and branding should create memory, not clutter.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-acid text-brand-black font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform"
            >
              Collaborate With Us <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-brand-gray overflow-hidden border border-white/10">
              <img 
                src="https://picsum.photos/seed/founder/800/1000" 
                alt="Founder" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-acid p-6 flex items-center justify-center text-brand-black font-display font-bold text-center leading-tight uppercase tracking-tighter">
              Niche Taste <br /> Global Vision
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {[
            { title: 'Niche Taste', desc: 'We speak directly to aesthetic-conscious clients who value cultural awareness.' },
            { title: 'Creative Depth', desc: 'Every visual choice is backed by a narrative system that connects emotionally.' },
            { title: 'Cohesive Vision', desc: 'From logo to event theme, we ensure your creative world is seamless.' }
          ].map((item) => (
            <div key={item.title} className="p-10 bg-brand-offblack border border-white/5">
              <h3 className="text-2xl font-display font-bold uppercase mb-6 text-brand-acid">{item.title}</h3>
              <p className="text-brand-bone/50 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-brand-acid p-12 md:p-20 text-brand-black text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-8 max-w-4xl mx-auto">
            "Visuals should carry emotion. Branding should create memory."
          </h2>
          <p className="text-xl font-medium uppercase tracking-widest opacity-60">— Studio Philosophy</p>
        </div>
      </div>
    </motion.div>
  );
}
