import React from 'react';
import { Sparkles, Clock, Mail, ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const FashionComingSoon: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Coming Soon Section */}
      <main className="flex-1 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-16">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-flair-neon/20 to-flair-neon/10 blur-2xl rounded-full"></div>
                <div className="relative bg-gradient-to-br from-flair-neon/30 to-flair-neon/10 p-6 rounded-full">
                  <Sparkles className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Fashion Coming Soon
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto">
              We're crafting something extraordinary in the fashion space. Get ready to experience style like never before.
            </p>
          </div>

          {/* Fashion Gallery Images */}
          {/* Images removed */}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-flair-neon/20 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-flair-neon" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-white mb-2">Curated Collections</h3>
                  <p className="text-sm text-gray-400">Exclusive fashion pieces selected by industry experts</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-flair-neon/20 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-flair-neon" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-white mb-2">Trend Forward</h3>
                  <p className="text-sm text-gray-400">Stay ahead with the latest fashion trends and styles</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-flair-neon/20 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-flair-neon" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-white mb-2">Quality Assured</h3>
                  <p className="text-sm text-gray-400">Premium quality and authentic designer collaborations</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-flair-neon/20 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-flair-neon" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-white mb-2">Community Driven</h3>
                  <p className="text-sm text-gray-400">Join a vibrant community of fashion enthusiasts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown / Status */}
          <div className="bg-gradient-to-r from-flair-neon/10 to-flair-neon/5 border border-flair-neon/30 rounded-2xl p-8 mb-12 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className="w-6 h-6 text-flair-neon" />
              <span className="text-flair-neon font-bold uppercase tracking-widest">Coming Q1 2026</span>
            </div>
            <p className="text-gray-300">
              We're working hard to bring you an exceptional fashion experience. Stay tuned for updates!
            </p>
          </div>

          {/* Email Subscription */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Get Early Access</h2>
            <p className="text-gray-400 mb-6">Be the first to know when Fashion launches</p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all"
                />
              </div>
              <button
                type="submit"
                className="bg-flair-neon text-black font-bold px-8 py-3 rounded-lg hover:bg-flair-neon/90 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Notify Me
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {subscribed && (
              <div className="mt-4 text-flair-neon font-semibold animate-pulse">
                ✓ Thank you! We'll notify you when Fashion launches.
              </div>
            )}
          </div>

          {/* Back Link */}
          <p className="text-gray-500">
            Want to explore other services?{' '}
            <a href="/" className="text-flair-neon hover:text-flair-neon/80 font-semibold transition-colors">
              Return Home
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FashionComingSoon;
