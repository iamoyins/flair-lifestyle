import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    type: 'video',
    // High-quality stock footage of city night/fashion vibe
    src: 'https://cdn.coverr.co/videos/coverr-walking-in-a-city-at-night-4527/1080p.mp4', 
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1920',
    title: "DEFINE YOUR FLAIR",
    subtitle: "Where high fashion meets underground sound. The intersection of culture, rhythm, and style.",
    cta: "Explore Collection"
  },
  {
    id: 2,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&q=80&w=1920',
    title: "SONIC LANDSCAPES",
    subtitle: "Experience the pulse of the underground. Curated tracks for your daily vibe.",
    cta: "Listen Now"
  },
  {
    id: 3,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1509631179647-b849389774de?auto=format&fit=crop&q=80&w=1920',
    title: "STYLE EVOLUTION",
    subtitle: "Bold cuts. Neon accents. The future of streetwear is here.",
    cta: "Shop The Drop"
  }
];

const categories = [
  { name: 'MUSIC', href: '/music' },
  { name: 'FASHION', href: '/fashion' },
  { name: 'BLOG', href: '/blog' },
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col">
      {/* Slider Backgrounds */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {slide.type === 'video' ? (
            <>
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={slide.poster}
                className="w-full h-full object-cover"
              >
                <source src={slide.src} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-dark-900/60 mix-blend-multiply"></div>
            </>
          ) : (
            <>
              <img
                src={slide.src}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dark-900/40"></div>
            </>
          )}
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent"></div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 flex-grow flex items-center justify-center text-center px-4">
        <div className="max-w-5xl mx-auto">
          {slides.map((slide, index) => (
             <div 
               key={slide.id} 
               className={`transition-all duration-1000 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 hidden'}`}
             >
                <h2 className="text-flair-neon font-sans font-bold tracking-[0.2em] mb-4 animate-pulse uppercase">
                  EST. 2024
                </h2>
                <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-white leading-none mb-8 mix-blend-difference drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="max-w-2xl mx-auto text-gray-200 text-lg md:text-xl mb-12 font-light drop-shadow-md">
                  {slide.subtitle}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <a href="/fashion" className="group relative px-8 py-4 bg-flair-neon text-black font-bold tracking-wider uppercase overflow-hidden hover:bg-white transition-colors">
                    <span className="relative z-10 flex items-center gap-2">
                      {slide.cta} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                    </span>
                  </a>
                  <button className="flex items-center gap-3 text-white hover:text-flair-neon transition-colors group">
                    <span className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-flair-neon group-hover:bg-flair-neon/10 transition-all">
                      <Play size={20} fill="currentColor" />
                    </span>
                    <span className="font-bold tracking-widest uppercase text-sm drop-shadow-md">Watch Reel</span>
                  </button>
                </div>
             </div>
          ))}
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute top-1/2 left-4 z-30 hidden md:block">
        <button onClick={prevSlide} className="p-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all">
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="absolute top-1/2 right-4 z-30 hidden md:block">
        <button onClick={nextSlide} className="p-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Category Tabs / Navigation Body */}
      <div className="relative z-30 w-full bg-black/40 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="flex gap-0">
            {categories.map((cat, idx) => (
              <a 
                key={cat.name} 
                href={cat.href}
                className={`
                  group relative h-20 md:h-24 flex items-center justify-center px-8
                  border-r border-white/10 last:border-r-0
                  hover:bg-white/5 transition-colors cursor-pointer
                `}
              >
                <span className="font-display font-bold text-xl md:text-2xl text-white group-hover:text-flair-neon tracking-wide z-10 transition-colors">
                  {cat.name}
                </span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-flair-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-28 md:bottom-32 w-full flex justify-center gap-3 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-flair-neon w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;