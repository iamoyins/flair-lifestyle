import React, { useState } from 'react';
import { Sparkles, Loader2, Music, Shirt, Quote } from 'lucide-react';
import { getVibeCuration } from '../services/geminiService';
import { VibeResponse } from '../types';

const VibeCheck: React.FC = () => {
  const [mood, setMood] = useState('');
  const [activity, setActivity] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VibeResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood || !activity) return;

    setLoading(true);
    setResult(null);
    
    const data = await getVibeCuration(mood, activity);
    setResult(data);
    setLoading(false);
  };

  return (
    <section id="vibe-check" className="py-24 bg-gradient-to-br from-dark-900 to-dark-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-flair-neon/5 rounded-full blur-3xl pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
           <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
              <Sparkles size={16} className="text-flair-neon" />
              <span className="text-xs font-bold uppercase tracking-widest text-white">Powered by Gemini</span>
           </div>
           <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
             AI VIBE CURATOR
           </h2>
           <p className="text-gray-400 text-lg">
             Tell us how you feel and what you're doing. We'll style your sound and look.
           </p>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-12 shadow-2xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="space-y-2">
               <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Current Mood</label>
               <input 
                  type="text" 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="e.g., Energetic, Melancholy..." 
                  className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-flair-neon transition-colors"
               />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Activity</label>
               <input 
                  type="text" 
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  placeholder="e.g., Going to a rave, Study..." 
                  className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-flair-neon transition-colors"
               />
             </div>
             <div className="flex items-end">
               <button 
                type="submit" 
                disabled={loading || !mood || !activity}
                className="w-full bg-flair-neon text-black font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
               >
                 {loading ? <Loader2 className="animate-spin" /> : 'Generate Vibe'}
               </button>
             </div>
          </form>
        </div>

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
            {/* Playlist Card */}
            <div className="bg-dark-800 rounded-xl p-6 border border-white/5 hover:border-flair-neon/50 transition-colors">
               <div className="flex items-center gap-3 mb-4 text-flair-neon">
                 <Music size={24} />
                 <h3 className="font-display font-bold text-xl uppercase">Playlist: {result.playlistName}</h3>
               </div>
               <ul className="space-y-3">
                 {result.songs.map((song, idx) => (
                   <li key={idx} className="flex items-center gap-3 text-gray-300">
                     <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono text-white">{idx + 1}</span>
                     {song}
                   </li>
                 ))}
               </ul>
            </div>

            {/* Outfit Card */}
            <div className="bg-dark-800 rounded-xl p-6 border border-white/5 hover:border-flair-neon/50 transition-colors">
               <div className="flex items-center gap-3 mb-4 text-flair-neon">
                 <Shirt size={24} />
                 <h3 className="font-display font-bold text-xl uppercase">The Look</h3>
               </div>
               <p className="text-gray-300 leading-relaxed italic">
                 "{result.outfitDescription}"
               </p>
            </div>

            {/* Quote Card (Full Width) */}
            <div className="md:col-span-2 bg-flair-neon/10 rounded-xl p-6 border border-flair-neon/20 text-center">
               <Quote size={32} className="text-flair-neon mx-auto mb-3 opacity-50" />
               <p className="text-2xl font-display font-black text-white uppercase tracking-tight">
                 {result.vibeQuote}
               </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VibeCheck;
