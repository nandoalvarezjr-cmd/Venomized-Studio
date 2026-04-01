import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '@/src/constants';
import { ArrowUpRight, Filter } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = React.useState('All');
  const categories = ['All', 'Visual Branding', 'Storytelling', 'Theme Direction'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Work</span>
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-8">
            Selected <br /> <span className="text-brand-bone/30 italic">Projects</span>
          </h1>
          
          <div className="flex flex-wrap gap-4 mt-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${
                  filter === cat 
                    ? 'bg-brand-acid border-brand-acid text-brand-black' 
                    : 'border-white/10 text-brand-bone/50 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-brand-gray mb-8">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="px-8 py-4 bg-brand-bone text-brand-black font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                    View Case Study <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-brand-acid text-xs font-bold uppercase tracking-widest mb-3 block">{project.category}</span>
                  <h3 className="text-4xl font-display font-bold uppercase tracking-tight">{project.title}</h3>
                </div>
                <p className="text-brand-bone/30 text-sm font-light italic max-w-[200px] text-right">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
