import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UploadCloud, Disc } from 'lucide-react';

const ArtistSubmission: React.FC = () => {
  return (
    <section id="submit-music" className="relative py-24 md:py-32 bg-flair-neon overflow-hidden">
      {/* Decorative Background Texture */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      {/* Floating Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-10 left-10 text-black/10 transform -rotate-12">
            <Disc size={120} />
         </div>
         <div className="absolute bottom-10 right-10 text-black/10 transform rotate-12">
            <Disc size={180} />
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        <div className="mb-8 animate-pulse-fast">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center shadow-xl">
                <UploadCloud size={40} className="text-flair-neon" />
            </div>
        </div>

        <h2 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-black leading-[0.9] mb-8 uppercase tracking-tighter max-w-5xl">
          Get Your Music <br />
          <span className="relative inline-block my-2">
            <span className="relative z-10 text-flair-neon px-4 py-1 bg-black transform -rotate-2 inline-block">Heard By The</span>
            <span className="absolute top-2 left-2 w-full h-full bg-black/20 transform -rotate-2"></span>
          </span> <br />
          Right People
        </h2>

        <p className="max-w-2xl text-lg md:text-xl font-bold text-dark-900/80 mb-12 leading-relaxed tracking-wide">
          Don't let your sound get lost in the noise. We connect raw talent with global stages. 
          Submit your demo today for review by our A&R specialists.
        </p>

        <Link to="/submit" className="group relative inline-flex items-center justify-center bg-black text-white px-12 py-6 font-display font-black uppercase tracking-widest text-lg md:text-xl hover:bg-dark-800 transition-all transform hover:-translate-y-1 hover:shadow-2xl border-2 border-transparent hover:border-black/50">
          <span>Send My Music Now</span>
          <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={24} />
        </Link>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-black/60">
          Accepting Demos for 2026
        </p>

      </div>
    </section>
  );
};

export default ArtistSubmission;