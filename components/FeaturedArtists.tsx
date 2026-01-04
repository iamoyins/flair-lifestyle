import React from 'react';
import { ArrowRight } from 'lucide-react';

const artists = [
  {
    id: 1,
    name: "KAIO",
    genre: "Afro-Fusion",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=800",
    description: "Blending traditional rhythms with futuristic synth-wave textures to redefine the soundscape."
  },
  {
    id: 2,
    name: "ZARA X",
    genre: "Alt-R&B",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    description: "The new voice of the underground soul scene, delivering raw emotion and electric grit."
  },
  {
    id: 3,
    name: "THE SYNDICATE",
    genre: "Hip Hop Collective",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=800",
    description: "A powerhouse collective known for high-energy performances and lyrical precision."
  }
];

const FeaturedArtists: React.FC = () => {
  return (
    <section className="py-24 bg-black relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-flair-neon font-mono text-sm tracking-widest uppercase">The Talent</span>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mt-2 mb-6">
            OUR ROSTER
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We manage and represent a diverse collective of artists pushing the boundaries of sound and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artists.map((artist) => (
            <div key={artist.id} className="group relative overflow-hidden rounded-xl bg-dark-900 border border-white/10 cursor-pointer">
              {/* Image Container */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-1 bg-flair-neon text-black text-xs font-bold uppercase mb-2 tracking-wider">
                  {artist.genre}
                </span>
                <h3 className="text-3xl font-display font-bold text-white mb-2">{artist.name}</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
                  {artist.description}
                </p>
                
                <button className="flex items-center gap-2 text-white font-bold uppercase text-sm tracking-widest hover:text-flair-neon transition-colors group/btn">
                  View Profile <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
             <button className="px-8 py-3 border border-white/20 rounded-full text-white font-bold hover:bg-white hover:text-black transition-all uppercase tracking-widest text-sm">
                View Full Roster
             </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;