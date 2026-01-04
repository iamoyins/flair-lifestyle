import React, { useState } from 'react';
import { Calendar, MapPin, Users, Sparkles, CheckCircle, ArrowRight, Phone, Mail, Clock } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const EventManagementPage: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  const services = [
    {
      icon: Calendar,
      title: 'Event Planning & Coordination',
      description: 'End-to-end planning and coordination of entertainment and lifestyle events from concept to execution.'
    },
    {
      icon: Users,
      title: 'Artist & Talent Booking',
      description: 'Access to our network of premium artists, performers, and talents for your event.'
    },
    {
      icon: Sparkles,
      title: 'Production & Technical Setup',
      description: 'Professional sound, lighting, stage design, and technical production for flawless events.'
    },
    {
      icon: MapPin,
      title: 'Venue & Logistics Management',
      description: 'Complete logistics coordination including venue selection, setup, and breakdown.'
    },
    {
      icon: Users,
      title: 'Event Promotion & Marketing',
      description: 'Strategic promotion and marketing to maximize attendance and brand visibility.'
    },
    {
      icon: Clock,
      title: 'On-Event Management',
      description: 'Full event day management with dedicated team to ensure everything runs smoothly.'
    }
  ];

  const demoEvents = [
    {
      id: 1,
      title: 'Afrobeats Festival Lagos',
      date: 'December 26, 2025',
      location: 'Lekki, Lagos',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      category: 'Music Festival',
      attendees: '5,000+',
      description: 'Premier music festival celebrating African artistry, culture, and entertainment'
    },
    {
      id: 2,
      title: 'Fashion Week Nigeria',
      date: 'January 15, 2026',
      location: 'Victoria Island, Lagos',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      category: 'Fashion Show',
      attendees: '3,000+',
      description: 'Showcase of emerging and established Nigerian fashion designers'
    },
    {
      id: 3,
      title: 'Lagos Music Awards',
      date: 'February 10, 2026',
      location: 'Eko Hotels, Lagos',
      image: 'https://images.unsplash.com/photo-1501612780353-0e75dcad69a8?w=800&h=600&fit=crop',
      category: 'Awards Ceremony',
      attendees: '2,500+',
      description: 'Celebrating excellence in music production, artistry, and entertainment'
    },
    {
      id: 4,
      title: 'Abuja Entertainment Expo',
      date: 'March 5, 2026',
      location: 'Abuja, FCT',
      image: 'https://images.unsplash.com/photo-1540575467063-178f50002711?w=800&h=600&fit=crop',
      category: 'Entertainment Expo',
      attendees: '4,000+',
      description: 'Multi-city entertainment expo featuring live performances and cultural displays'
    },
    {
      id: 5,
      title: 'Celebrity Gala Dinner',
      date: 'April 2, 2026',
      location: 'Lagos',
      image: 'https://images.unsplash.com/photo-1519671482677-e6a51edf495d?w=800&h=600&fit=crop',
      category: 'Corporate Event',
      attendees: '500+',
      description: 'Exclusive gala dinner with performances from top Nigerian artists'
    },
    {
      id: 6,
      title: 'Kaduna Arts Festival',
      date: 'May 20, 2026',
      location: 'Kaduna',
      image: 'https://images.unsplash.com/photo-1516905041604-da2d22fb2ac6?w=800&h=600&fit=crop',
      category: 'Arts & Culture',
      attendees: '3,500+',
      description: 'Celebration of Northern Nigerian arts, music, and cultural heritage'
    }
  ];

  const eventProcess = [
    {
      step: 1,
      title: 'Consultation & Planning',
      description: 'Meet with our team to discuss your vision, goals, and requirements for your event.'
    },
    {
      step: 2,
      title: 'Proposal & Agreement',
      description: 'Receive a customized proposal with budget, timeline, and detailed event plan.'
    },
    {
      step: 3,
      title: 'Execution & Coordination',
      description: 'Our team handles all logistics, talent coordination, and production setup.'
    },
    {
      step: 4,
      title: 'Event Delivery',
      description: 'Full management on event day with dedicated team ensuring flawless execution.'
    }
  ];

  const benefits = [
    'Network of premium artists and performers across Nigeria',
    'Professional production and technical expertise',
    'Budget-friendly packages for all event sizes',
    'Proven track record of successful events',
    'Complete event management from planning to execution',
    'Post-event analytics and feedback reporting'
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
                  <Calendar className="w-20 h-20 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Event Management
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Creating unforgettable entertainment experiences across Nigeria. From intimate corporate gatherings to large-scale music festivals, we bring your vision to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center backdrop-blur-sm hover:border-flair-neon/50 transition-all">
              <div className="text-4xl font-black text-flair-neon mb-2">50+</div>
              <p className="text-gray-300">Events Managed</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center backdrop-blur-sm hover:border-flair-neon/50 transition-all">
              <div className="text-4xl font-black text-flair-neon mb-2">100K+</div>
              <p className="text-gray-300">People Reached</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center backdrop-blur-sm hover:border-flair-neon/50 transition-all">
              <div className="text-4xl font-black text-flair-neon mb-2">12+</div>
              <p className="text-gray-300">Cities Across Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">Our Services</h2>
          <p className="text-xl text-gray-400 mb-12">Comprehensive event management solutions tailored to your needs</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm hover:border-flair-neon/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="mb-4 inline-block p-3 bg-flair-neon/10 rounded-lg group-hover:bg-flair-neon/20 transition-colors">
                    <IconComponent className="w-8 h-8 text-flair-neon" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo Events Portfolio */}
      <section className="px-4 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">Portfolio: Demo Events</h2>
          <p className="text-xl text-gray-400 mb-12">Showcasing our successful event management across Nigeria</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoEvents.map((event) => (
              <div
                key={event.id}
                className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-flair-neon/50 transition-all duration-300"
              >
                <div className="relative overflow-hidden h-56 bg-gray-900">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors"></div>
                  <div className="absolute top-4 right-4 bg-flair-neon text-black px-3 py-1 rounded-full text-sm font-bold">
                    {event.category}
                  </div>
                </div>

                <div className="p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>

                  <div className="space-y-2 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-flair-neon" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-flair-neon" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-flair-neon" />
                      <span>{event.attendees} Attendees</span>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm mb-4">{event.description}</p>

                  <button
                    onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                    className="text-flair-neon font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    View Details <ArrowRight className="w-4 h-4" />
                  </button>

                  {selectedEvent === event.id && (
                    <div className="mt-4 pt-4 border-t border-white/10 bg-white/5 -mx-6 -mb-6 px-6 py-4">
                      <p className="text-gray-300 text-sm">
                        This event was successfully managed by our team, featuring world-class production, professional artist coordination, and seamless execution. We handled all aspects from planning to on-ground management.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="px-4 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-12 text-white">Our Event Process</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {eventProcess.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm h-full">
                  <div className="absolute -top-4 left-8 w-8 h-8 bg-flair-neon text-black rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 pt-4">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
                {index < eventProcess.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-flair-neon to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-12 text-white">Why Choose Flair for Your Event?</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="mt-1">
                    <CheckCircle className="w-6 h-6 text-flair-neon flex-shrink-0" />
                  </div>
                  <p className="text-lg text-gray-300">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-flair-neon/20 to-flair-neon/10 blur-2xl rounded-2xl"></div>
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-12 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6">Ready to Create Magic?</h3>
                <p className="text-gray-300 mb-8">
                  Let our experienced team transform your event vision into reality. From intimate gatherings to large-scale productions, we've got you covered.
                </p>
                <div className="space-y-4">
                  <a
                    href="/contact"
                    className="block w-full bg-flair-neon text-black font-bold py-3 rounded-lg text-center hover:bg-flair-neon/90 transition-all duration-300"
                  >
                    Get in Touch
                  </a>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-300">
                      <Phone className="w-5 h-5 text-flair-neon" />
                      <span>+234 708 644 8647</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Mail className="w-5 h-5 text-flair-neon" />
                      <span>hello@flairlifestyle.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventManagementPage;
