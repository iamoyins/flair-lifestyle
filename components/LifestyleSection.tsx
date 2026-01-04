import React from 'react';
import { Article } from '../types';

const articles: Article[] = [
  { id: 1, title: "The Resurgence of Rave Culture in 2024", excerpt: "How underground warehouses are reclaiming the night scene.", date: "OCT 12", image: "https://images.unsplash.com/photo-1574391884720-2e4552033b87?auto=format&fit=crop&q=80&w=800", category: 'Music' },
  { id: 2, title: "Styling Lime Green: Not Just for Summer", excerpt: "Incorporating the boldest color of the year into your winter wardrobe.", date: "OCT 08", image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=800", category: 'Fashion' },
  { id: 3, title: "Digital Detox: Disconnecting to Reconnect", excerpt: "Why the youth are ditching smartphones for flip phones on weekends.", date: "OCT 01", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800", category: 'Lifestyle' },
];

const LifestyleSection: React.FC = () => {
  return (
    <section id="lifestyle" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-display font-bold text-white mb-12 border-l-4 border-flair-neon pl-6">
          CULTURE
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feature */}
          <div className="lg:col-span-2 group cursor-pointer">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-6">
              <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1200" alt="Main Article" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute top-6 left-6 bg-flair-neon text-black px-4 py-1 text-sm font-bold uppercase">
                Featured
              </div>
            </div>
            <div className="space-y-4 pr-0 lg:pr-12">
              <div className="flex items-center gap-4 text-sm text-gray-400 font-mono">
                <span>NOV 01, 2024</span>
                <span className="w-1 h-1 bg-flair-neon rounded-full"></span>
                <span className="text-flair-neon uppercase">Interviews</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-flair-neon transition-colors duration-300 leading-tight">
                Defining the "Flair" Aesthetic: A Conversation with Our Creative Director
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                We sit down to discuss the origins of the brand, the importance of lime green, and why music is the heartbeat of modern fashion.
              </p>
              <span className="relative inline-block text-white font-bold tracking-wide py-1">
                Read Full Story
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-flair-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
              </span>
            </div>
          </div>

          {/* Sidebar Articles */}
          <div className="space-y-12">
            {articles.map((article) => (
              <div key={article.id} className="group cursor-pointer flex flex-col sm:flex-row lg:flex-col gap-4">
                 <div className="w-full sm:w-48 lg:w-full aspect-video rounded-lg overflow-hidden shrink-0">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                 </div>
                 <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-mono mb-2">
                      <span className="text-flair-neon">{article.category.toUpperCase()}</span>
                      <span>— {article.date}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white group-hover:text-flair-neon transition-colors duration-300 mb-2">
                      {article.title}
                    </h4>
                    <p className="text-gray-500 text-sm line-clamp-2">{article.excerpt}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;