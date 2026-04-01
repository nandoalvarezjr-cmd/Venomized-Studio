import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '@/src/constants';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedWork() {
  return (
    <section className="py-32 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Portfolio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter"
            >
              Signature <br /> <span className="text-brand-bone/30 italic">Work</span>
            </motion.h2>
          </div>
          <Link to="/portfolio" className="group flex items-center gap-2 text-brand-bone font-bold uppercase tracking-widest text-sm border-b border-brand-bone/20 pb-2 hover:border-brand-acid transition-colors">
            View All Projects <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PROJECTS.slice(0, 4).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-gray mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 bg-brand-acid text-brand-black flex items-center justify-center rounded-full">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-brand-acid text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                  <h3 className="text-3xl font-display font-bold uppercase tracking-tight group-hover:text-brand-acid transition-colors">{project.title}</h3>
                </div>
                <p className="text-brand-bone/40 text-sm max-w-[200px] text-right font-light italic">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
