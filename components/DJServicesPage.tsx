import React, { useState } from 'react';
import { Music, Headphones, Radio, Award, Users, Zap, Send, Loader } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const DJServicesPage: React.FC = () => {
  const [contactFormData, setContactFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const services = [
    {
      icon: <Music className="w-12 h-12" />,
      title: 'Event DJing',
      description: 'Professional DJ services for weddings, corporate events, parties, and special occasions with custom music selections.'
    },
    {
      icon: <Radio className="w-12 h-12" />,
      title: 'Radio Broadcasting',
      description: 'Experience in radio shows and broadcast services, bringing your favorite music to the airwaves.'
    },
    {
      icon: <Headphones className="w-12 h-12" />,
      title: 'Music Mixing & Blending',
      description: 'Expert mixing techniques to create seamless transitions and energetic sets for any venue.'
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Competition & Recognition',
      description: 'Award-winning DJs with proven track records in major competitions and industry events.'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Crowd Engagement',
      description: 'Master of reading the crowd and keeping the energy high throughout the night.'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Live Performance',
      description: 'Dynamic live DJ sets with state-of-the-art equipment and professional sound systems.'
    }
  ];

  const djTeam = [
    {
      name: 'DJ Apex',
      specialty: 'Afrobeats & House',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      experience: '8+ years'
    },
    {
      name: 'DJ Rhythm',
      specialty: 'Hip-Hop & Urban',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13e10d?w=300&h=300&fit=crop',
      experience: '6+ years'
    },
    {
      name: 'DJ Wave',
      specialty: 'Techno & Electronic',
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
      experience: '10+ years'
    },
    {
      name: 'DJ Soul',
      specialty: 'R&B & Reggae',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=300&fit=crop',
      experience: '7+ years'
    }
  ];

  const packages = [
    {
      name: 'Essential Package',
      price: '₦150,000',
      duration: 'Up to 4 hours',
      features: ['Professional DJ', 'Basic Sound System', 'Standard Lighting', 'Music Requests']
    },
    {
      name: 'Premium Package',
      price: '₦300,000',
      duration: 'Up to 8 hours',
      features: ['Professional DJ', 'High-End Sound System', 'Advanced Lighting', 'MC Services', 'Music Requests', 'Custom Playlist']
    },
    {
      name: 'Elite Package',
      price: '₦500,000+',
      duration: 'Customizable',
      features: ['Award-Winning DJ', 'Premium Sound & Lighting', 'Live Band Integration', 'MC Services', 'Full Customization', 'Technical Support']
    }
  ];

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setContactFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: ''
      });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-flair-neon/10 to-transparent" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              DJ <span className="text-flair-neon">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional DJs for every occasion. From intimate gatherings to large-scale events, we bring the perfect soundtrack to your celebration.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-12 text-center">
            Our <span className="text-flair-neon">DJ Services</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300"
              >
                <div className="text-flair-neon mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 text-center">
            Book a <span className="text-flair-neon">DJ</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">Fill out the form below and we'll get back to you with available DJs and pricing for your event.</p>
          
          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-12 backdrop-blur-sm">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={contactFormData.name}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={contactFormData.email}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={contactFormData.phone}
                    onChange={handleContactChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                    placeholder="+234 123 456 7890"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Event Type</label>
                  <select
                    name="eventType"
                    value={contactFormData.eventType}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-flair-neon transition-colors"
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate">Corporate Event</option>
                    <option value="Party">Private Party</option>
                    <option value="Nightclub">Nightclub</option>
                    <option value="Festival">Festival</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white font-semibold mb-2">Event Date</label>
                  <input
                    type="date"
                    name="eventDate"
                    value={contactFormData.eventDate}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-flair-neon transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Event Details & Message</label>
                <textarea
                  name="message"
                  value={contactFormData.message}
                  onChange={handleContactChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors resize-none"
                  placeholder="Tell us about your event, venue, duration, and any special requests..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-sm">
                  ✓ Booking request sent successfully! We'll contact you soon with available DJs and pricing.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                  ✗ Failed to send booking request. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-flair-neon text-black font-bold py-4 rounded-lg hover:bg-flair-neon/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Booking Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DJServicesPage;
