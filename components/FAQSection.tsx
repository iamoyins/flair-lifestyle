import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How do I submit my music?",
    answer: "We accept demos exclusively through our online portal. Click the 'Send My Music Now' button in the Artist section to access the submission form. Please provide streaming links (SoundCloud, private links) rather than file attachments."
  },
  {
    question: "What is the return policy on fashion drops?",
    answer: "Due to the limited nature of our collections, all sales on 'Drop' items are final. For standard apparel, we accept returns within 14 days of delivery if the item is unworn and tags are attached."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, Flair Lifestyle ships globally. International shipping rates vary by zone and are calculated at checkout. Please note that customs duties may apply depending on your country."
  },
  {
    question: "How can I book a Flair Lifestyle artist?",
    answer: "For booking inquiries regarding any artist on our roster, please reach out to our management team via the contact form in the footer with details about your event, budget, and dates."
  },
  {
    question: "Are your events open to the public?",
    answer: "Most of our label showcases and pop-up events are ticketed. Sign up for our newsletter or follow us on social media to get early access codes and venue locations."
  }
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-black border-t border-white/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <span className="text-flair-neon font-mono text-xs tracking-[0.3em] uppercase">Need Help?</span>
           <h2 className="text-4xl md:text-6xl font-display font-black text-white mt-4">
            FAQ
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`group border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-dark-900 border-flair-neon' : 'bg-transparent hover:border-white/30'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-display font-bold text-lg md:text-xl transition-colors ${openIndex === index ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <span className={`p-2 rounded-full transition-colors ${openIndex === index ? 'bg-flair-neon text-black' : 'bg-white/10 text-white group-hover:bg-white group-hover:text-black'}`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 text-gray-400 leading-relaxed text-base border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;