import React from 'react';
import { Star, Quote } from 'lucide-react';

const clients = [
  "UNIVERSAL MUSIC", "SONY MUSIC", "MTV BASE", "THE NATIVE", "TRACE", "SOUNDCITY", "BOILER ROOM", "EMPIRE", "MAVIN", "APPLE MUSIC"
];

const testimonials = [
  {
    id: 1,
    name: "Tunde Balogun",
    role: "Artist, Lagos",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "Flair took my brand from local underground to main stage. Their management team understands the Afro-fusion sound like no one else."
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Fashion Editor, London",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    text: "The aesthetic, the sound, the vision. Flair isn't just a label, it's a culture shifter. Their drops are the highlight of my calendar."
  },
  {
    id: 3,
    name: "Kofi Mensah",
    role: "Event Producer, Accra",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    text: "Working with Flair on the 'Neon Nights' tour was seamless. Professional, edgy, and always on pulse with what the youth wants."
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-black border-t border-white/10 relative overflow-hidden">
      
      {/* Trusted By Section (Marquee) */}
      <div className="mb-32 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
           <p className="text-gray-500 font-mono text-xs tracking-[0.3em] uppercase">Trusted by Industry Giants</p>
        </div>
        
        <div className="relative w-full overflow-hidden bg-white/5 py-12 border-y border-white/5">
          {/* Gradient Masks for fading edges */}
          <div className="absolute top-0 left-0 w-32 h-full z-10 bg-gradient-to-r from-black to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-32 h-full z-10 bg-gradient-to-l from-black to-transparent pointer-events-none"></div>

          <div className="flex">
            <div className="flex animate-marquee min-w-full items-center">
              {clients.map((client, idx) => (
                <span key={`1-${idx}`} className="mx-12 text-3xl md:text-5xl font-display font-black text-white/20 hover:text-flair-neon transition-colors cursor-default whitespace-nowrap uppercase tracking-tighter">
                  {client}
                </span>
              ))}
            </div>
            <div className="flex animate-marquee min-w-full items-center" aria-hidden="true">
              {clients.map((client, idx) => (
                <span key={`2-${idx}`} className="mx-12 text-3xl md:text-5xl font-display font-black text-white/20 hover:text-flair-neon transition-colors cursor-default whitespace-nowrap uppercase tracking-tighter">
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4">
              VOICES OF <span className="text-flair-neon">THE CULTURE</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Don't just take our word for it. Hear from the artists, creatives, and partners shaping the movement with us.
            </p>
          </div>
          
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={24} className="text-flair-neon fill-current" />
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-dark-900 border border-white/10 p-8 rounded-2xl relative group hover:border-flair-neon/50 transition-colors">
              <Quote className="absolute top-8 right-8 text-white/5 group-hover:text-flair-neon/20 transition-colors" size={64} />
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-flair-neon transition-colors"
                />
                <div>
                  <h4 className="font-bold text-white leading-none">{testimonial.name}</h4>
                  <span className="text-xs text-flair-neon font-mono uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;