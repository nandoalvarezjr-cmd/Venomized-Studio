import React from 'react';
import { motion } from 'motion/react';
import { Send, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-brand-acid font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Inquiry</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-8">
              Let's build <br /> your <span className="text-brand-acid">world</span>.
            </h1>
            <p className="text-xl text-brand-bone/60 font-light leading-relaxed mb-12 max-w-md">
              The more specific your vision, the stronger the direction we can build. Tell us what you're building.
            </p>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-brand-acid font-bold uppercase tracking-widest text-xs mb-2">Email</h4>
                <p className="text-2xl font-display">hello@venomized.studio</p>
              </div>
              <div>
                <h4 className="text-brand-acid font-bold uppercase tracking-widest text-xs mb-2">Social</h4>
                <p className="text-2xl font-display">@venomizedstudio</p>
              </div>
              <div>
                <h4 className="text-brand-acid font-bold uppercase tracking-widest text-xs mb-2">Location</h4>
                <p className="text-2xl font-display">Global / Remote</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-offblack p-8 md:p-12 border border-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-bone/50">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-brand-black border border-white/10 p-4 text-brand-bone focus:border-brand-acid outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-bone/50">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-brand-black border border-white/10 p-4 text-brand-bone focus:border-brand-acid outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-bone/50">Brand / Company</label>
                <input 
                  type="text" 
                  className="w-full bg-brand-black border border-white/10 p-4 text-brand-bone focus:border-brand-acid outline-none transition-colors"
                  placeholder="Your Brand Name"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-bone/50">Service Interest</label>
                <select className="w-full bg-brand-black border border-white/10 p-4 text-brand-bone focus:border-brand-acid outline-none transition-colors appearance-none">
                  <option>Visual Branding</option>
                  <option>Storytelling Systems</option>
                  <option>Theme Direction</option>
                  <option>Full Creative World</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-bone/50">Project Details</label>
                <textarea 
                  rows={4}
                  className="w-full bg-brand-black border border-white/10 p-4 text-brand-bone focus:border-brand-acid outline-none transition-colors"
                  placeholder="Tell us about your vision..."
                />
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-brand-acid text-brand-black font-bold uppercase tracking-[0.3em] text-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                Send Inquiry <Send size={18} />
              </button>
              
              <p className="text-[10px] text-center text-brand-bone/30 uppercase tracking-widest">
                Expected response time: 24-48 hours
              </p>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
