import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-offblack border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-brand-acid rounded-sm rotate-45" />
              <span className="font-display font-bold text-2xl tracking-tighter uppercase">
                Venomized<span className="text-brand-acid text-base align-top ml-1">®</span>
              </span>
            </Link>
            <p className="text-brand-bone/50 max-w-md text-lg leading-relaxed mb-8">
              Visual worlds for brands that want to be felt, not just seen. 
              We build visual branding, storytelling systems, and theme direction that turn ideas into identity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-acid hover:text-brand-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-acid hover:text-brand-black transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-acid hover:text-brand-black transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-8 text-brand-acid">Studio</h4>
            <ul className="space-y-4">
              <li><Link to="/portfolio" className="text-brand-bone/70 hover:text-brand-bone transition-colors">Work</Link></li>
              <li><Link to="/services" className="text-brand-bone/70 hover:text-brand-bone transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-brand-bone/70 hover:text-brand-bone transition-colors">About</Link></li>
              <li><Link to="/process" className="text-brand-bone/70 hover:text-brand-bone transition-colors">Process</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-8 text-brand-acid">Inquiries</h4>
            <p className="text-brand-bone/70 mb-4">Ready to build something unforgettable?</p>
            <Link to="/contact" className="group flex items-center gap-2 text-brand-bone font-bold uppercase tracking-widest text-sm">
              Start a Project <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-4">
          <p className="text-brand-bone/30 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Venomized Studio. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-brand-bone/30 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-brand-bone transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-bone transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
