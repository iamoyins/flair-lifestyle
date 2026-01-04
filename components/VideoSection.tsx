import React from 'react';
import { Share2 } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section id="videos" className="py-24 bg-black relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <div>
            <span className="text-flair-neon font-mono text-sm tracking-widest uppercase">
              [ NOW PLAYING ]
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mt-4">
              LATEST VISUALS
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-white hover:text-flair-neon transition-colors uppercase tracking-widest font-bold text-sm">
            Visit YouTube Channel <Share2 size={18} />
          </button>
        </div>

        {/* Video Container */}
        <div className="relative aspect-video w-full bg-dark-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-flair-neon/10 group">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/tQ0yjYUFKAE?si=flair&controls=1&rel=0&modestbranding=1&theme=dark" 
            title="Latest Music Video" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
            className="w-full h-full object-cover"
          ></iframe>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">NEON SHADOWS - KAIO (Official Video)</h3>
            <p className="text-gray-400">Directed by Visionary Arts • Produced by Flair Studios</p>
          </div>
          
          <div className="flex gap-4">
             <button className="bg-flair-neon text-black px-6 py-3 font-bold uppercase tracking-wider rounded-sm hover:bg-white transition-colors">
                Stream Audio
             </button>
             <button className="border border-white/20 text-white px-6 py-3 font-bold uppercase tracking-wider rounded-sm hover:border-flair-neon hover:text-flair-neon transition-colors">
                Share
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;