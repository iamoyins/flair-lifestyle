import React from 'react';
import { Music, Mic2, Radio, Disc3, Users, TrendingUp, ArrowRight, Play, ExternalLink, Heart, MoreHorizontal } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Song } from '../types';

const trendingSongs: Song[] = [
  { id: 1, title: "Neon Nights", artist: "Cyber Collective", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200", duration: "3:42" },
  { id: 2, title: "Lime Light", artist: "The Void", cover: "https://images.unsplash.com/photo-1621360841013-c768371e93cf?auto=format&fit=crop&q=80&w=200", duration: "2:55" },
  { id: 3, title: "Underground Frequency", artist: "Bassline Junkie", cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=200", duration: "4:10" },
  { id: 4, title: "Synthetic Soul", artist: "Velvet Echo", cover: "https://images.unsplash.com/photo-1619983081563-430f63602796?auto=format&fit=crop&q=80&w=200", duration: "3:15" },
];

const MusicPage: React.FC = () => {
  const musicServices = [
    {
      icon: Music,
      title: 'Music Production',
      description: 'Professional music production services with state-of-the-art facilities and experienced producers.',
      features: ['Recording Studio', 'Mixing & Mastering', 'Beat Production', 'Sound Design']
    },
    {
      icon: Mic2,
      title: 'Artist Development',
      description: 'Comprehensive artist development programs to help you reach your full potential.',
      features: ['Vocal Coaching', 'Performance Training', 'Career Guidance', 'Brand Building']
    },
    {
      icon: Radio,
      title: 'Distribution & Promotion',
      description: 'Get your music heard globally with our distribution and promotional services.',
      features: ['Multi-Platform Distribution', 'Radio Plugging', 'Playlist Pitching', 'Social Media Marketing']
    },
    {
      icon: Disc3,
      title: 'Music Licensing',
      description: 'Licensing solutions for your music across various media platforms.',
      features: ['Sync Licensing', 'Performance Rights', 'Commercial Use', 'Royalty Management']
    }
  ];

  const portfolioItems = [
    {
      title: 'Afrobeats Sensation',
      artist: 'Rising Star Records',
      genre: 'Afrobeats',
      plays: '2.5M'
    },
    {
      title: 'Urban Harmony',
      artist: 'City Sound Studios',
      genre: 'Hip-Hop',
      plays: '1.8M'
    },
    {
      title: 'Melodic Vibes',
      artist: 'Wave Productions',
      genre: 'R&B/Soul',
      plays: '3.2M'
    },
    {
      title: 'Electronic Dream',
      artist: 'Digital Collective',
      genre: 'Electronic',
      plays: '1.4M'
    }
  ];

  const managedArtists = [
    {
      id: 1,
      name: 'Cyber Collective',
      genre: 'Afrobeats/Electronic',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=500&fit=crop',
      bio: 'Award-winning artist known for fusion of traditional and modern sounds.',
      streams: '5.2M'
    },
    {
      id: 2,
      name: 'Luna Sonata',
      genre: 'R&B/Soul',
      image: 'https://images.unsplash.com/photo-1516280440614-37939f9a0ae0?w=400&h=500&fit=crop',
      bio: 'Emerging vocal powerhouse with chart-topping potential.',
      streams: '3.8M'
    },
    {
      id: 3,
      name: 'Beat Prophet',
      genre: 'Hip-Hop/Rap',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=500&fit=crop',
      bio: 'Producer and rapper pushing boundaries of hip-hop culture.',
      streams: '4.1M'
    },
    {
      id: 4,
      name: 'Neon Waves',
      genre: 'Electronic/Synthwave',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=500&fit=crop',
      bio: 'Innovative electronic artist crafting futuristic soundscapes.',
      streams: '2.9M'
    }
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-flair-neon/10 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-flair-neon/20 to-flair-neon/10 blur-2xl rounded-full"></div>
                <div className="relative bg-gradient-to-br from-flair-neon/30 to-flair-neon/10 p-6 rounded-full">
                  <Music className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Music That Moves
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              From production to promotion, we provide comprehensive music services to help artists thrive in the modern music industry.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Music Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {musicServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-flair-neon/20 p-4 rounded-lg group-hover:bg-flair-neon/30 transition-colors">
                      <IconComponent className="w-8 h-8 text-flair-neon" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-flair-neon/10 text-flair-neon px-3 py-1 rounded-full border border-flair-neon/30">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="px-4 py-16 bg-white/2 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Recent Releases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-flair-neon/30 to-flair-neon/10 rounded-lg h-32 mb-4 flex items-center justify-center group-hover:from-flair-neon/40 group-hover:to-flair-neon/20 transition-all">
                  <Play className="w-12 h-12 text-flair-neon opacity-70" />
                </div>
                <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm mb-3">{item.artist}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-flair-neon/20 text-flair-neon px-2 py-1 rounded">{item.genre}</span>
                  <span className="text-xs text-gray-400">{item.plays} plays</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sonic Landscapes Section */}
      <section className="px-4 py-16 bg-white/2 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h3 className="text-flair-neon font-sans font-bold tracking-widest uppercase mb-2">Flair Artists</h3>
              <h2 className="text-5xl md:text-6xl font-display font-bold text-white">SONIC LANDSCAPES</h2>
            </div>
            <button className="hidden md:block border border-white/20 hover:border-flair-neon px-6 py-2 rounded-full text-sm font-bold uppercase transition-colors">
              View Full Roster
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Featured Large Card */}
            <div className="group relative aspect-square md:aspect-auto md:h-full rounded-xl overflow-hidden cursor-pointer">
              <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200" alt="Album of the month" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="bg-flair-neon text-black text-xs font-bold px-2 py-1 mb-4 inline-block">ALBUM OF THE MONTH</span>
                <h3 className="text-4xl font-display font-bold mb-2">ECHOES OF TOMORROW</h3>
                <p className="text-gray-300 mb-6">Experience the genre-bending debut from our latest signing that is defining the summer sound.</p>
                <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-flair-neon transition-colors">
                  <Play size={20} className="text-black fill-current ml-1" />
                </button>
              </div>
            </div>

            {/* Track List */}
            <div className="flex flex-col justify-center space-y-4">
              {trendingSongs.map((song, index) => (
                <div key={song.id} className="group flex items-center p-4 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 cursor-pointer">
                  <span className="text-gray-500 font-display font-bold w-8 text-lg group-hover:text-flair-neon">0{index + 1}</span>
                  <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0 mx-4">
                    <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={20} className="text-white fill-current" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-white group-hover:text-flair-neon transition-colors">{song.title}</h4>
                    <p className="text-sm text-gray-400">{song.artist} (Flair Artist)</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-6 text-gray-500">
                    <span className="text-sm font-mono">{song.duration}</span>
                    <Heart size={18} className="hover:text-flair-neon transition-colors" />
                    <MoreHorizontal size={18} className="hover:text-white transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Managed Artists Section */}
      <section className="px-4 py-16 bg-white/2 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Artists We Manage</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">Discover the talented artists under Flair Lifestyle management pushing boundaries and making waves in the industry.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {managedArtists.map((artist) => (
              <div
                key={artist.id}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold text-xl mb-1">{artist.name}</h3>
                  <p className="text-flair-neon text-sm font-semibold mb-3">{artist.genre}</p>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{artist.bio}</p>
                  <p className="text-xs text-gray-400 mb-4">{artist.streams} streams</p>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-flair-neon text-black font-bold py-2 rounded-lg hover:bg-flair-neon/90 transition-all text-sm flex items-center justify-center gap-2">
                      <Mic2 className="w-4 h-4" />
                      Bio
                    </button>
                    <button className="flex-1 border border-flair-neon text-flair-neon font-bold py-2 rounded-lg hover:bg-flair-neon/10 transition-all text-sm flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Portfolio
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Why Choose Flair Lifestyle Music</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-flair-neon/20 p-4 rounded-full">
                  <Users className="w-8 h-8 text-flair-neon" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Industry Experts</h3>
              <p className="text-gray-400">Work with experienced producers, engineers, and industry professionals.</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-flair-neon/20 p-4 rounded-full">
                  <TrendingUp className="w-8 h-8 text-flair-neon" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Growth Focused</h3>
              <p className="text-gray-400">Strategic approach to artist development and career advancement.</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-flair-neon/20 p-4 rounded-full">
                  <Radio className="w-8 h-8 text-flair-neon" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Global Reach</h3>
              <p className="text-gray-400">Get your music heard worldwide through our distribution network.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-flair-neon/10 to-flair-neon/5 border border-flair-neon/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Make Your Mark?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Submit your music and let's collaborate to create something extraordinary.
          </p>
          <a
            href="/submit"
            className="inline-flex items-center gap-2 bg-flair-neon text-black font-bold px-8 py-4 rounded-lg hover:bg-flair-neon/90 transition-all duration-300"
          >
            Submit Your Music
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MusicPage;
