import React, { useState, useEffect, useRef } from 'react';
import { Users, Star, TrendingUp, Briefcase, Award, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const TalentManagementPage: React.FC = () => {
  const [counts, setCounts] = useState({ artists: 0, years: 0, connections: 0, success: 0 });
  const metricsRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const services = [
    {
      icon: Users,
      title: 'Artist Representation',
      description: 'Comprehensive representation and advocacy for your career growth and success.',
      features: ['Contract Negotiation', 'Deal Structuring', 'Rights Management', 'Legal Support']
    },
    {
      icon: TrendingUp,
      title: 'Career Development',
      description: 'Strategic planning and execution to elevate your career to new heights.',
      features: ['Strategic Planning', 'Market Analysis', 'Brand Positioning', 'Growth Strategy']
    },
    {
      icon: Briefcase,
      title: 'Booking & Events',
      description: 'Premium event bookings and performance opportunities across top venues.',
      features: ['Concert Booking', 'Festival Placement', 'Corporate Events', 'Tour Management']
    },
    {
      icon: Award,
      title: 'Brand Partnerships',
      description: 'Connect with premium brands for lucrative endorsement and collaboration deals.',
      features: ['Endorsement Deals', 'Sponsorships', 'Collaborations', 'Ambassador Programs']
    },
    {
      icon: Star,
      title: 'Media & PR',
      description: 'Strategic media placement and public relations to build your brand presence.',
      features: ['Press Releases', 'Media Coverage', 'Social Strategy', 'Crisis Management']
    },
    {
      icon: Zap,
      title: 'Performance Coaching',
      description: 'Professional coaching to enhance your stage presence and performance skills.',
      features: ['Stage Training', 'Media Training', 'Interview Prep', 'Brand Development']
    }
  ];

  const benefits = [
    {
      title: 'Expert Guidance',
      description: 'Access to industry veterans with decades of combined experience'
    },
    {
      title: 'Network Access',
      description: 'Connections to producers, labels, venues, and industry influencers'
    },
    {
      title: 'Revenue Optimization',
      description: 'Maximize earnings through strategic deals and diversified income streams'
    },
    {
      title: 'Career Acceleration',
      description: 'Proven strategies to accelerate your growth and market presence'
    },
    {
      title: 'Legal Protection',
      description: 'Comprehensive contract review and legal support for all agreements'
    },
    {
      title: 'Personalized Strategy',
      description: 'Tailored approach customized to your unique goals and vision'
    }
  ];

  // Counter animation effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const targets = { artists: 50, years: 15, connections: 500, success: 95 };
          const duration = 2000; // 2 seconds
          const steps = 60;
          const stepDuration = duration / steps;

          let currentStep = 0;

          const interval = setInterval(() => {
            currentStep++;
            const progress = Math.min(currentStep / steps, 1);

            setCounts({
              artists: Math.floor(targets.artists * progress),
              years: Math.floor(targets.years * progress),
              connections: Math.floor(targets.connections * progress),
              success: Math.floor(targets.success * progress)
            });

            if (progress === 1) {
              clearInterval(interval);
            }
          }, stepDuration);
        }
      },
      { threshold: 0.5 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }

    return () => {
      if (metricsRef.current) {
        observer.unobserve(metricsRef.current);
      }
    };
  }, []);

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
                  <Users className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Talent Management
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your dedicated partner in building a sustainable, profitable career in the entertainment industry. We don't just manage talent—we build legacies.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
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
                      <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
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

      {/* Success Metrics */}
      <section className="px-4 py-16 bg-white/2 border-y border-white/10" ref={metricsRef}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Track Record</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-flair-neon/20 to-flair-neon/10 rounded-2xl p-8 mb-4">
                <p className="text-5xl font-black text-flair-neon mb-2">{counts.artists}+</p>
                <p className="text-gray-300 font-semibold">Artists Managed</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-flair-neon/20 to-flair-neon/10 rounded-2xl p-8 mb-4">
                <p className="text-5xl font-black text-flair-neon mb-2">{counts.years}+</p>
                <p className="text-gray-300 font-semibold">Years Experience</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-flair-neon/20 to-flair-neon/10 rounded-2xl p-8 mb-4">
                <p className="text-5xl font-black text-flair-neon mb-2">{counts.connections}+</p>
                <p className="text-gray-300 font-semibold">Industry Connections</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-flair-neon/20 to-flair-neon/10 rounded-2xl p-8 mb-4">
                <p className="text-5xl font-black text-flair-neon mb-2">{counts.success}%</p>
                <p className="text-gray-300 font-semibold">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Why Choose Flair Lifestyle Talent Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-flair-neon flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-flair-neon/10 to-flair-neon/5 border border-flair-neon/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Process</h2>
          <div className="space-y-6">
            {[
              { step: 1, title: 'Discovery & Assessment', description: 'We evaluate your talent, goals, market potential, and unique value proposition' },
              { step: 2, title: 'Strategy Development', description: 'Create a comprehensive roadmap tailored to your vision and career objectives' },
              { step: 3, title: 'Implementation & Growth', description: 'Execute strategic initiatives, secure opportunities, and build your brand' },
              { step: 4, title: 'Optimization & Scaling', description: 'Continuously refine strategy and scale success for long-term sustainability' }
            ].map((phase) => (
              <div key={phase.step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-flair-neon text-black font-bold text-lg">
                    {phase.step}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2">{phase.title}</h3>
                  <p className="text-gray-300">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Take Your Career to the Next Level?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Let's discuss how Flair Talent Management can help you achieve your goals and build a lasting career.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-flair-neon text-black font-bold px-8 py-4 rounded-lg hover:bg-flair-neon/90 transition-all duration-300"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TalentManagementPage;
