import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, Zap, Users, ChevronLeft, ChevronRight, Mail, Phone, MapPin, Send, Loader } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const StudioPage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contactFormData, setContactFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sliderImages = [
    {
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=500&fit=crop',
      title: 'State-of-the-Art Recording Studio',
      subtitle: 'Professional mixing and mastering equipment'
    },
    {
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&h=500&fit=crop',
      title: 'Premium Monitoring Systems',
      subtitle: 'Crystal clear audio feedback for perfect production'
    },
    {
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13e10d?w=1200&h=500&fit=crop',
      title: 'Full Production Suite',
      subtitle: 'Everything you need for world-class music production'
    },
    {
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&h=500&fit=crop',
      title: 'Acoustically Optimized Space',
      subtitle: 'Professional soundproofing and treatment'
    },
    {
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=500&fit=crop',
      title: 'Premium Microphone Collection',
      subtitle: 'Industry-leading condenser and dynamic microphones'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        subject: '',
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

  const contactDetails = [
    {
      icon: <Mail className="w-8 h-8" />,
      title: 'Email',
      value: 'studio@flairlifestyle.com',
      link: 'mailto:studio@flairlifestyle.com'
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Phone',
      value: '+234 (0) 123 456 7890',
      link: 'tel:+2341234567890'
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Location',
      value: 'Lagos, Nigeria',
      link: '#'
    }
  ];

  const equipmentImages = [
    {
      name: 'Recording Console',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=400&fit=crop',
      description: 'Professional mixing console'
    },
    {
      name: 'Microphone Setup',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=400&fit=crop',
      description: 'Premium condenser microphones'
    },
    {
      name: 'Soundproofing',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&h=400&fit=crop',
      description: 'Acoustic treatment system'
    },
    {
      name: 'Monitoring System',
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500&h=400&fit=crop',
      description: 'High-end monitoring speakers'
    },
    {
      name: 'Production Suite',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=400&fit=crop',
      description: 'Complete production setup'
    },
    {
      name: 'Control Room',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13e10d?w=500&h=400&fit=crop',
      description: 'Professional control room'
    }
  ];

  const features = [
    {
      icon: <Music className="w-12 h-12" />,
      title: 'State-of-the-Art Equipment',
      description: 'Top-tier recording and production equipment from industry leaders'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Expert Team',
      description: 'Highly skilled sound engineers and producers with years of experience'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Seamless Experience',
      description: 'Professional workflow designed to exceed your expectations'
    }
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Slider Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden bg-black">
        {/* Slider Container */}
        <div className="relative w-full h-full">
          {sliderImages.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              
              {/* Slide Content */}
              <div className="absolute inset-0 flex flex-col justify-end items-center text-center p-8 md:p-12">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-10 bg-flair-neon/20 hover:bg-flair-neon/40 text-white p-3 rounded-full transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-10 bg-flair-neon/20 hover:bg-flair-neon/40 text-white p-3 rounded-full transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'bg-flair-neon w-3 h-3'
                  : 'bg-white/30 hover:bg-white/50 w-2 h-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Hero Section */}
      <section className="px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-flair-neon/10 to-transparent" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Our <span className="text-flair-neon">Studio</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A hub for innovation and artistry. With state-of-the-art equipment and a highly skilled team, we offer a seamless production experience that exceeds expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300"
              >
                <div className="text-flair-neon mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Gallery */}
      <section className="px-4 py-20 bg-gradient-to-b from-white/5 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Our <span className="text-flair-neon">Equipment</span>
            </h2>
            <p className="text-gray-400 text-lg">Premium gear for world-class production</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipmentImages.map((equipment, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-white/10 hover:border-flair-neon/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden bg-black">
                  <img
                    src={equipment.image}
                    alt={equipment.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{equipment.name}</h3>
                  <p className="text-gray-300 text-sm">{equipment.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-20 bg-gradient-to-b from-white/5 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Get in <span className="text-flair-neon">Touch</span>
            </h2>
            <p className="text-gray-400 text-lg">Have questions? Contact us directly or fill out the form below</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-6 mb-12">
                {contactDetails.map((detail, index) => (
                  <a
                    key={index}
                    href={detail.link}
                    className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:border-flair-neon/50 transition-all duration-300 group"
                  >
                    <div className="text-flair-neon group-hover:scale-110 transition-transform duration-300">
                      {detail.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{detail.title}</h3>
                      <p className="text-gray-400 hover:text-flair-neon transition-colors">{detail.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Studio Hours</h3>
                <div className="space-y-3 text-gray-300">
                  <p className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="text-flair-neon font-semibold">9:00 AM - 9:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="text-flair-neon font-semibold">10:00 AM - 8:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="text-flair-neon font-semibold">12:00 PM - 6:00 PM</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleContactSubmit} className="space-y-4">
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
                  <label className="block text-white font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={contactFormData.subject}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                    placeholder="Studio booking inquiry"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={contactFormData.message}
                    onChange={handleContactChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-sm">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                    ✗ Failed to send message. Please try again.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-flair-neon text-black font-bold py-3 rounded-lg hover:bg-flair-neon/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudioPage;
