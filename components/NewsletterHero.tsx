import React, { useState } from 'react';
import { ArrowRight, Mail, Check } from 'lucide-react';

const NewsletterHero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-flair-neon overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-white rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="font-display font-black text-6xl md:text-8xl text-black leading-none mb-6 uppercase tracking-tighter">
          Join The <br className="hidden md:block" /> Movement
        </h2>
        
        <p className="max-w-2xl mx-auto text-black/80 text-xl md:text-2xl font-medium mb-12 leading-relaxed">
          Get exclusive access to secret shows, limited merch drops, and new artist signings before anyone else.
        </p>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto relative group">
          <div className="flex flex-col md:block relative">
             <div className="relative flex-grow">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-black/40 z-10" size={24} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL" 
                  className="w-full h-16 md:h-20 pl-16 md:pr-48 bg-white border-4 border-black text-black placeholder:text-black/40 font-bold uppercase tracking-wider text-sm md:text-lg focus:outline-none focus:ring-0 transition-all rounded-none"
                  required
                />
             </div>
            <button 
              type="submit" 
              className="mt-4 md:mt-0 md:absolute md:right-2 md:top-2 md:bottom-2 bg-black text-white px-8 py-4 md:py-0 font-bold uppercase tracking-widest hover:bg-dark-800 transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
            >
              {status === 'success' ? (
                <>Joined <Check size={20} /></>
              ) : (
                <>Subscribe <ArrowRight size={20} /></>
              )}
            </button>
          </div>
          {/* Brutalist Shadow Effect */}
          <div className="hidden md:block absolute top-2 left-2 w-full h-full bg-black -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"></div>
        </form>

        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-black/50">
          Be the first to know. No spam, just flair.
        </p>
      </div>
    </section>
  );
};

export default NewsletterHero;