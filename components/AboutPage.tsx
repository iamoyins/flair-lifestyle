import React from 'react';
import { Disc, Zap, Globe, Users, Target, Heart, Award, TrendingUp } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const values = [
  {
    icon: <Disc size={32} />,
    title: "Music Production & Distribution",
    description: "From beat creation to global distribution, we handle every aspect of music production, helping artists reach audiences worldwide."
  },
  {
    icon: <Users size={32} />,
    title: "Talent Management",
    description: "We nurture and elevate emerging powerhouses like Fiva, Ben G Paino, and Eova, taking their artistry from concept to global recognition."
  },
  {
    icon: <Zap size={32} />,
    title: "Event & Project Management",
    description: "We curate unforgettable experiences—from intimate studio sessions to large-scale events that define cultural moments."
  },
  {
    icon: <Globe size={32} />,
    title: "Consulting & Creative Services",
    description: "Sound engineering, training, consulting, and graphics design—all designed to elevate Africa's creative voices to global stages."
  }
];

const milestones = [
  {
    year: "2021",
    title: "Founded",
    description: "Flair Lifestyle Limited is established in Nigeria, rooted in the vision to engineer experiences that move people and define moments."
  },
  {
    year: "2021",
    title: "Artist Signings Begin",
    description: "Signed emerging powerhouses Fiva, Ben G Paino, and Eova, marking the beginning of our journey to elevate Africa's creative voices."
  },
  {
    year: "2022",
    title: "Expansion of Services",
    description: "Expanded ecosystem to include music production, distribution, event management, sound engineering, training, and consulting services."
  },
  {
    year: "2024",
    title: "Global Impact",
    description: "Established as a respected force in entertainment, connecting African talent with global stages and building platforms for emerging artists."
  }
];

const team = [
  {
    name: "Creative Visionary",
    role: "Founder & Creative Director",
    bio: "10+ years in music production and artist development, previously worked with major labels before striking out solo."
  },
  {
    name: "Fashion Innovation Lead",
    role: "Head of Fashion",
    bio: "Former designer at prestigious fashion houses, now channeling creative energy into Flair's unique aesthetic."
  },
  {
    name: "Artist Relations",
    role: "A&R Manager",
    bio: "Talent scout with an ear for undiscovered gems and the relationships to nurture emerging artists."
  },
  {
    name: "Brand Strategist",
    role: "Head of Marketing",
    bio: "Storyteller at heart, crafting narratives that connect Flair's vision with our global audience."
  }
];

const AboutPage: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-dark-900 min-h-screen text-gray-900 dark:text-white selection:bg-flair-neon selection:text-black transition-colors duration-300">
      <Navbar />
      
      <main>
        {/* Enhanced Hero Section with Background */}
        <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background gradient and patterns */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-dark-900 to-black z-0"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-30 z-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-flair-neon rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Text Content */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-6xl md:text-7xl font-display font-black text-white mb-6 leading-tight">
                    About Flair
                  </h1>
                  <p className="text-xl text-gray-300 leading-relaxed mb-4">
                    Flair Lifestyle Limited is a dynamic entertainment and lifestyle agency shaping the next wave of African sound, talent, and culture.
                  </p>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Founded in 2021 and rooted in Nigeria, we engineer experiences that move people and define moments.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <a href="#story" className="px-8 py-3 bg-flair-neon text-black font-bold rounded-lg hover:bg-flair-neon/90 transition-colors">
                    Read Our Story
                  </a>
                  <a href="#values" className="px-8 py-3 border-2 border-flair-neon text-flair-neon font-bold rounded-lg hover:bg-flair-neon/10 transition-colors">
                    Our Services
                  </a>
                </div>
              </div>

              {/* Right Visual Content - Image placeholder with gradient */}
              <div className="relative h-96 md:h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-flair-neon/20 to-purple-500/20 rounded-2xl overflow-hidden border border-white/10">
                  {/* Image would go here */}
                  <img 
                    src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=800&fit=crop" 
                    alt="Music and Fashion Culture" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
                
                {/* Floating stats boxes */}
                <div className="absolute -bottom-6 -left-6 bg-black border border-white/10 rounded-xl p-4 backdrop-blur-md z-20">
                  <div className="text-2xl font-bold text-flair-neon">500+</div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest">Artists Managed</div>
                </div>
                <div className="absolute -top-6 -right-6 bg-black border border-white/10 rounded-xl p-4 backdrop-blur-md z-20">
                  <div className="text-2xl font-bold text-flair-neon">30+</div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest">Countries</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black" id="story">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Image */}
              <div className="relative h-96 md:h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-flair-neon/10 to-blue-500/10 rounded-2xl overflow-hidden border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&h=800&fit=crop" 
                    alt="Our Story" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Right Text Content */}
              <div className="space-y-6">
                <h2 className="text-4xl font-display font-bold text-white">
                  Our Story
                </h2>
                <div className="border-l-4 border-flair-neon pl-6 space-y-4">
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Flair Lifestyle Limited doesn't just manage creativity—we engineer experiences that move people and define moments. Our ecosystem cuts across music production, distribution, and promotion, talent management, event and project management, DJs, Hypemen, and MC services, sound engineering, training, consulting, and graphics design.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    We are home to emerging powerhouses Fiva, Ben G Paino, and Eova—artists whose sound and vision embody the spirit of Flair: bold, boundary-pushing, and impossible to ignore. From the studio to the spotlight, we build platforms where art meets ambition, and creativity becomes legacy.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    At Flair, we blend strategy with soul. Whether we're crafting hits, curating events, or consulting for brands that want to connect with culture, we stand at the intersection of entertainment, innovation, and identity, driving the rhythm of a new generation.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed font-semibold text-flair-neon">
                    We don't just create moments, we set the tempo for the culture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900" id="values">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                What We Do
              </h2>
              <p className="text-gray-400 text-lg">Our core services and expertise</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, idx) => (
                <div key={idx} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-flair-neon/50 transition-all duration-300">
                  {/* Image for each value */}
                  <div className="h-48 bg-gradient-to-br from-flair-neon/20 to-purple-500/20 overflow-hidden">
                    {idx === 0 && <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop" alt={value.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 1 && <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&h=300&fit=crop" alt={value.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 2 && <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop" alt={value.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 3 && <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop" alt={value.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-900/80"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8">
                    <div className="w-14 h-14 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon mb-6">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">
              Our Journey
            </h2>
            
            <div className="space-y-12">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-flair-neon text-black font-bold text-lg font-mono">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-bold text-white mb-2">{milestone.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Our Team
              </h2>
              <p className="text-gray-400 text-lg">The creative minds behind the movement</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-flair-neon/50 transition-all duration-300">
                  {/* Member Image */}
                  <div className="relative h-64 bg-gradient-to-br from-flair-neon/20 to-purple-500/20 overflow-hidden">
                    {idx === 0 && <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 1 && <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop" alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 2 && <img src="https://images.unsplash.com/photo-1517849845537-1d51a20414de?w=400&h=500&fit=crop" alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    {idx === 3 && <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-flair-neon text-sm font-mono mb-3">{member.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-display font-bold text-white mb-8">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              To turn today's talents into tomorrow's icons. We blend strategy with soul, building platforms where art meets ambition, and creativity becomes legacy. At the intersection of entertainment, innovation, and identity, we drive the rhythm of a new generation.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-flair-neon to-flair-neon/50 mx-auto"></div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Join the Movement
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Whether you're an artist looking for management or a fan of cutting-edge culture, there's a place for you at Flair.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/submit" className="px-8 py-3 bg-flair-neon text-black font-bold rounded-lg hover:bg-flair-neon/90 transition-colors">
                Submit Your Music
              </a>
              <a href="/fashion" className="px-8 py-3 border-2 border-flair-neon text-flair-neon font-bold rounded-lg hover:bg-flair-neon/10 transition-colors">
                Shop Collection
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
