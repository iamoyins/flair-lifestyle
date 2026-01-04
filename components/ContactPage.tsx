import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({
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

  const contactInfo = [
    {
      icon: <Mail size={32} />,
      title: "Email",
      details: "hello@flairlifestyle.com",
      link: "mailto:hello@flairlifestyle.com"
    },
    {
      icon: <Phone size={32} />,
      title: "Phone",
      details: "+234 (0) 123 456 7890",
      link: "tel:+2341234567890"
    },
    {
      icon: <MapPin size={32} />,
      title: "Location",
      details: "Lagos, Nigeria",
      link: "#"
    }
  ];

  const departments = [
    {
      name: "Artist Inquiries",
      email: "artists@flairlifestyle.com",
      description: "For artist submissions and talent management inquiries"
    },
    {
      name: "DJ, Event & Bookings",
      email: "events@flairlifestyle.com",
      description: "For event bookings and project management"
    },
    {
      name: "Partnerships & Consulting",
      email: "partnerships@flairlifestyle.com",
      description: "For brand partnerships and consulting services"
    },
    {
      name: "Studio & Services",
      email: "studio@flairlifestyle.com",
      description: "For sound engineering and production services"
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-dark-900 min-h-screen text-gray-900 dark:text-white selection:bg-flair-neon selection:text-black transition-colors duration-300">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-dark-900 to-black z-0"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-30 z-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-flair-neon rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-6xl md:text-7xl font-display font-black text-white mb-6 leading-tight">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Have a question about our services? Want to collaborate or submit your music? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactInfo.map((info, idx) => (
                <a key={idx} href={info.link} className="group">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-8 hover:border-flair-neon/50 transition-all duration-300 h-full">
                    <div className="w-16 h-16 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon mb-6 group-hover:bg-flair-neon group-hover:text-black transition-all duration-300">
                      {info.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{info.title}</h3>
                    <p className="text-gray-300 text-lg font-semibold group-hover:text-flair-neon transition-colors">
                      {info.details}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form and Departments */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Form */}
              <div className="lg:col-span-2">
                <h2 className="text-4xl font-display font-bold text-white mb-8">
                  Send us a Message
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-white mb-3 uppercase tracking-widest">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-white mb-3 uppercase tracking-widest">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-white mb-3 uppercase tracking-widest">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all duration-300"
                        placeholder="+234 (0) 123 456 7890"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-bold text-white mb-3 uppercase tracking-widest">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all duration-300"
                      >
                        <option value="" disabled>Select a subject</option>
                        <option value="artist-inquiry">Artist Inquiry</option>
                        <option value="event-booking">Event Booking</option>
                        <option value="partnership">Partnership</option>
                        <option value="studio-services">Studio Services</option>
                        <option value="consulting">Consulting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-white mb-3 uppercase tracking-widest">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all duration-300 resize-none"
                      placeholder="Tell us about your inquiry..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-flair-neon text-black font-bold py-3 rounded-lg hover:bg-flair-neon/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader size={20} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>

                  {submitStatus === 'success' && (
                    <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4 text-green-400 text-center font-semibold">
                      Message sent successfully! We'll get back to you soon.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-center font-semibold">
                      Failed to send message. Please try again.
                    </div>
                  )}
                </form>
              </div>

              {/* Departments */}
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-8">
                  Departments
                </h2>
                
                <div className="space-y-6">
                  {departments.map((dept, idx) => (
                    <a key={idx} href={`mailto:${dept.email}`} className="group">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-flair-neon/50 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-flair-neon transition-colors">
                          {dept.name}
                        </h3>
                        <p className="text-sm text-gray-400 mb-3">
                          {dept.description}
                        </p>
                        <p className="text-flair-neon font-mono text-sm break-all">
                          {dept.email}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-400 text-lg">Quick answers to common inquiries</p>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "How do I submit my music for consideration?",
                  a: "You can submit your music through the contact form above with the 'Artist Inquiry' subject, or email us directly at artists@flairlifestyle.com with your demos and bio."
                },
                {
                  q: "What services does Flair offer?",
                  a: "We offer music production, distribution, promotion, talent management, event and project management, sound engineering, training, consulting, and graphics design."
                },
                {
                  q: "How long does it take to get a response?",
                  a: "We aim to respond to all inquiries within 3-5 business days. High-priority submissions may receive faster responses."
                },
                {
                  q: "Do you work with international artists?",
                  a: "Yes! While we're rooted in Nigeria, we work with talented artists from around the world and help them reach global stages."
                },
                {
                  q: "Can I book Flair artists for events?",
                  a: "Absolutely! For event bookings and artist inquiries, please contact events@flairlifestyle.com with your event details."
                },
                {
                  q: "What's the best way to reach you?",
                  a: "Email is the most reliable way to reach us. For urgent matters, you can also call the main line. Use the contact information above."
                }
              ].map((faq, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-8 hover:border-flair-neon/50 transition-all duration-300">
                  <h3 className="text-lg font-bold text-white mb-3">{faq.q}</h3>
                  <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Ready to Collaborate?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Whether you're an artist, brand, or just want to chat about culture and creativity, we're here for it.
            </p>
            <a href="#" className="inline-flex items-center gap-2 px-8 py-3 bg-flair-neon text-black font-bold rounded-lg hover:bg-flair-neon/90 transition-colors">
              <Mail size={20} />
              Start a Conversation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
