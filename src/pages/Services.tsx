import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '@/src/constants';
import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-3xl">
          <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Services</span>
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-8">
            Modular <br /> <span className="text-brand-acid">Strategy</span>
          </h1>
          <p className="text-xl text-brand-bone/60 font-light leading-relaxed">
            We clarify exactly what Venomized Studio offers and help you self-identify your need. 
            Our services are modular, strategic, and built for brands that refuse to blend in.
          </p>
        </div>

        <div className="space-y-32">
          {SERVICES.map((service, i) => (
            <div key={service.title} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="text-brand-acid font-display font-bold text-6xl mb-6 opacity-20">0{i + 1}</div>
                <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-8">{service.title}</h2>
                <p className="text-xl text-brand-bone/70 mb-10 leading-relaxed font-light">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-4 bg-brand-offblack border border-white/5">
                      <Check size={16} className="text-brand-acid" />
                      <span className="text-sm font-medium uppercase tracking-widest">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-3 px-8 py-4 bg-brand-bone text-brand-black font-bold uppercase tracking-widest text-xs hover:bg-brand-acid transition-colors"
                >
                  {service.cta} <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className={`aspect-square bg-brand-gray overflow-hidden border border-white/5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img 
                  src={`https://picsum.photos/seed/service-${i}/1000/1000`} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-40">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold uppercase tracking-tight">Package Comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-4 text-left text-xs font-bold uppercase tracking-widest text-brand-acid">Feature</th>
                  <th className="py-6 px-4 text-center text-xs font-bold uppercase tracking-widest">Starter Brand</th>
                  <th className="py-6 px-4 text-center text-xs font-bold uppercase tracking-widest">Immersive Identity</th>
                  <th className="py-6 px-4 text-center text-xs font-bold uppercase tracking-widest">Campaign Direction</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Visual Identity', '✓', '✓', '✓'],
                  ['Typography System', '✓', '✓', '✓'],
                  ['Storytelling Framework', '-', '✓', '✓'],
                  ['Full Theme Direction', '-', '-', '✓'],
                  ['Social Rollout', 'Basic', 'Full', 'Premium'],
                  ['Timeline', '2-3 Weeks', '4-6 Weeks', '8+ Weeks'],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-4 text-sm font-medium uppercase tracking-widest text-brand-bone/70">{row[0]}</td>
                    <td className="py-6 px-4 text-center text-sm font-light">{row[1]}</td>
                    <td className="py-6 px-4 text-center text-sm font-light">{row[2]}</td>
                    <td className="py-6 px-4 text-center text-sm font-light">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
