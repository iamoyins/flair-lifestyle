import React from 'react';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import logoImage from './src/Logo 1.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            {/* Logo Image */}
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Flair Lifestyle" className="h-14 w-auto" />
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Redefining the intersection of sound and style. The lifestyle brand for the modern creative.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Services</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="/talent-management" className="hover:text-flair-neon transition-colors">Talent Management</a></li>
              <li><a href="/music" className="hover:text-flair-neon transition-colors">Music Production</a></li>
              <li><a href="/event-management" className="hover:text-flair-neon transition-colors">Event Management</a></li>
              <li><a href="/studio" className="hover:text-flair-neon transition-colors">Studio Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="/contact" className="hover:text-flair-neon transition-colors">FAQ</a></li>
              <li><a href="/terms" className="hover:text-flair-neon transition-colors">Terms</a></li>
              <li><a href="/contact" className="hover:text-flair-neon transition-colors">Contact Us</a></li>
              <li><a href="/privacy" className="hover:text-flair-neon transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Stay Connected</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-flair-neon hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-flair-neon hover:text-black transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-flair-neon hover:text-black transition-all">
                <Youtube size={18} />
              </a>
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Join the newsletter" 
                className="w-full bg-transparent border-b border-white/20 py-2 text-sm focus:outline-none focus:border-flair-neon transition-colors placeholder:text-gray-600"
              />
              <button className="absolute right-0 top-0 h-full text-gray-400 hover:text-flair-neon">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-mono">
          <p>&copy; 2026 FLAIR LIFESTYLE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/terms" className="hover:text-white transition-colors">TERMS</a>
            <a href="/privacy" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="/cookies" className="hover:text-white transition-colors">COOKIES</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;