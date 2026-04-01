import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '@/src/constants';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesPreview() {
  return (
    <section className="py-32 px-6 bg-brand-offblack relative overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute -right-20 top-0 text-[20vw] font-display font-black text-white/[0.02] select-none pointer-events-none leading-none">
        SERVICES
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-8"
          >
            What we <span className="text-brand-acid">build</span>
          </motion.h2>
          <p className="text-xl text-brand-bone/50 font-light leading-relaxed">
            We don't just design; we architect creative worlds. Our services are modular, strategic, and built for brands that refuse to blend in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 bg-brand-black border border-white/5 hover:border-brand-acid/30 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-acid/10 border border-brand-acid/20 flex items-center justify-center mb-8 group-hover:bg-brand-acid group-hover:text-brand-black transition-all">
                <span className="font-display font-bold text-xl">0{i + 1}</span>
              </div>
              <h3 className="text-3xl font-display font-bold uppercase tracking-tight mb-6">{service.title}</h3>
              <p className="text-brand-bone/60 mb-8 leading-relaxed font-light">
                {service.description}
              </p>
              <ul className="space-y-4 mb-10">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-brand-bone/80">
                    <Check size={14} className="text-brand-acid" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                to="/contact" 
                className="flex items-center gap-2 text-brand-acid font-bold uppercase tracking-widest text-xs group/link"
              >
                {service.cta} <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
