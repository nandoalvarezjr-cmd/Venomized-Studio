import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden px-6">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-acid/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-acid/5 blur-[120px] rounded-full animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-3 bg-brand-acid/10 border border-brand-acid/20 text-brand-acid text-xs font-bold uppercase tracking-[0.2em] mb-6 rounded-full">
                Creative World Entry Point
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] tracking-tighter uppercase mb-8">
                Visual worlds <br />
                <span className="text-brand-acid">for brands</span> <br />
                to be felt.
              </h1>
              <p className="text-xl md:text-2xl text-brand-bone/60 max-w-2xl leading-relaxed mb-10 font-light">
                We build visual branding, storytelling systems, and theme direction that turn ideas into identity. Brands that want to be felt, not just seen.
              </p>
              
              <div className="flex flex-wrap gap-6">
                <Link 
                  to="/portfolio" 
                  className="px-8 py-4 bg-brand-acid text-brand-black font-bold uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2"
                >
                  View Work <ArrowUpRight size={20} />
                </Link>
                <Link 
                  to="/contact" 
                  className="px-8 py-4 border border-white/20 text-brand-bone font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Start a Project
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[3/4] bg-brand-gray overflow-hidden border border-white/10 group">
                <img 
                  src="https://picsum.photos/seed/studio/800/1200" 
                  alt="Studio Visual" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-display font-bold text-xs uppercase tracking-widest text-brand-acid mb-1">Featured Concept</p>
                  <p className="text-lg font-medium">Venomized Identity v1.0</p>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-brand-acid" />
              <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-brand-acid" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden py-4 border-y border-white/5 bg-brand-offblack/50 backdrop-blur-sm">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 text-xs font-bold uppercase tracking-[0.4em] text-brand-bone/20"
        >
          <span>Visual Branding</span>
          <span>Storytelling Systems</span>
          <span>Theme Direction</span>
          <span>Creative Strategy</span>
          <span>Visual Branding</span>
          <span>Storytelling Systems</span>
          <span>Theme Direction</span>
          <span>Creative Strategy</span>
          <span>Visual Branding</span>
          <span>Storytelling Systems</span>
          <span>Theme Direction</span>
          <span>Creative Strategy</span>
        </motion.div>
      </div>
    </section>
  );
}
