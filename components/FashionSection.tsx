import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { FashionItem } from '../types';

const fashionItems: FashionItem[] = [
  { id: 1, name: "Acid Wash Oversized Tee", price: "$45.00", category: "Apparel", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Neon Runner 2049", price: "$120.00", category: "Footwear", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600" },
];

const FashionSection: React.FC = () => {
  return (
    <section id="fashion" className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-flair-neon font-mono text-sm tracking-widest">[ NEW ARRIVALS ]</span>
          <h2 className="text-5xl md:text-7xl font-display font-black text-white mt-4 uppercase">
            The Drop
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {fashionItems.map((item) => (
            <div key={item.id} className="group relative bg-dark-900 rounded-sm overflow-hidden">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-flair-neon/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <button className="bg-black text-white px-6 py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors">
                     Add to Cart
                   </button>
                </div>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white rounded-full">
                  {item.category}
                </div>
              </div>
              
              <div className="p-4 border-t border-white/5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-flair-neon transition-colors leading-tight mb-1">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 font-mono text-sm">{item.price}</p>
                  </div>
                  <ArrowUpRight size={20} className="text-gray-500 group-hover:text-flair-neon transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6">
          <a href="/fashion" className="inline-flex items-center gap-2 bg-flair-neon text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors">
            View Full Collection <ArrowRight size={20} />
          </a>
          <a href="/fashion" className="inline-flex items-center justify-center px-8 py-3 border border-white/20 text-white font-bold uppercase tracking-widest hover:border-flair-neon hover:text-flair-neon transition-colors">
            Visit Fashion Page
          </a>
        </div>
      </div>
    </section>
  );
};

export default FashionSection;