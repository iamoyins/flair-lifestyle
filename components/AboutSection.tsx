import React from 'react';
import { Link } from 'react-router-dom';
import { Disc, Zap, Globe, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Disc size={32} />,
    title: "Artist Management",
    description: "We don't just play music; we create it. We manage and nurture a roster of groundbreaking artists redefining the sound of tomorrow."
  },
  {
    icon: <Zap size={32} />,
    title: "Exclusive Drops",
    description: "Small-batch fashion collections ensuring your look remains unique. Once it's gone, it's gone forever."
  },
  {
    icon: <Globe size={32} />,
    title: "Global Culture",
    description: "We bridge the gap between Lagos' electric energy, London street style, and NYC grit, connecting the local scene with the global stage."
  }
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flair-neon/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Text Content - Centered without team image */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="space-y-8">
            <h2 className="text-flair-neon font-mono text-sm tracking-widest uppercase">
              // Who We Are
            </h2>
            <h3 className="text-5xl md:text-6xl font-display font-black text-white leading-tight">
              MORE THAN A BRAND.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">IT'S A MOVEMENT.</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mx-auto max-w-2xl">
              Flair Lifestyle operates at the intersection where rhythm meets runway. We are more than a brand; we are a dedicated artist management agency and lifestyle house. We discover, manage, and amplify the voices of the underground, merging their sonic art with our avant-garde fashion.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mx-auto max-w-2xl">
              We believe that style isn't just visual—it's auditory, it's experiential, it's a vibe. Whether you're here for the limited-edition drops or to discover our latest artist signing, you've found your tribe.
            </p>
            <div className="pt-4">
              <Link to="/about" className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest border-b border-flair-neon pb-1 hover:text-flair-neon transition-colors">
                Read Our Manifesto <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="bg-dark-900 border border-white/10 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-16">
            <h4 className="text-3xl font-display font-bold text-white mb-4">THE FLAIR FACTOR</h4>
            <div className="w-16 h-1 bg-flair-neon mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <div key={idx} className="group text-center">
                <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center text-white mb-6 group-hover:bg-flair-neon group-hover:text-black transition-all duration-300">
                  {feature.icon}
                </div>
                <h5 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{feature.title}</h5>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;