import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-40 px-6 bg-brand-acid text-brand-black relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tighter leading-[0.8] mb-12">
            Let's build <br /> something <br /> unforgettable.
          </h2>
          <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-12 opacity-80">
            The more specific your vision, the stronger the direction we can build. Ready to enter the creative world?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/contact" 
              className="px-10 py-5 bg-brand-black text-brand-acid font-bold uppercase tracking-[0.2em] text-sm hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Start a Project <ArrowUpRight size={20} />
            </Link>
            <Link 
              to="/portfolio" 
              className="px-10 py-5 border-2 border-brand-black text-brand-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-brand-black hover:text-brand-acid transition-all flex items-center justify-center"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
