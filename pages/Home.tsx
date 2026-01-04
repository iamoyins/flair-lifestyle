import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import FeaturedArtists from '../components/FeaturedArtists';
import ArtistSubmission from '../components/ArtistSubmission';
import TestimonialsSection from '../components/TestimonialsSection';
import VideoSection from '../components/VideoSection';
import FAQSection from '../components/FAQSection';
import NewsletterHero from '../components/NewsletterHero';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-dark-900 min-h-screen text-gray-900 dark:text-white selection:bg-flair-neon selection:text-black transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <FeaturedArtists />
        <ArtistSubmission />
        <TestimonialsSection />
        <VideoSection />
        <FAQSection />
        <NewsletterHero />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
