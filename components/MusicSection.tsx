import React from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { Song } from '../types';

const trendingSongs: Song[] = [
  { id: 1, title: "Neon Nights", artist: "Cyber Collective", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200", duration: "3:42" },
  { id: 2, title: "Lime Light", artist: "The Void", cover: "https://images.unsplash.com/photo-1621360841013-c768371e93cf?auto=format&fit=crop&q=80&w=200", duration: "2:55" },
  { id: 3, title: "Underground Frequency", artist: "Bassline Junkie", cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=200", duration: "4:10" },
  { id: 4, title: "Synthetic Soul", artist: "Velvet Echo", cover: "https://images.unsplash.com/photo-1619983081563-430f63602796?auto=format&fit=crop&q=80&w=200", duration: "3:15" },
];

const MusicSection: React.FC = () => {
  return (
    <section id="music" className="py-24 bg-dark-900 border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      </div>
    </section>
  );
};

export default MusicSection;