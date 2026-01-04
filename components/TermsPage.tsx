import React, { useState } from 'react';
import { FileText, ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const TermsPage: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<{ [key: number]: boolean }>({});

  const toggleSection = (index: number) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const sections = [
    {
      title: '1. Agreement to Terms',
      content: 'By accessing and using the Flair Lifestyle website and services, you agree to be bound by these Terms and Conditions. If you do not agree to abide by the above, please do not use this service. We reserve the right to update these terms at any time without notice. Your continued use of this website following the posting of revised Terms means that you accept and agree to the changes.'
    },
    {
      title: '2. Use License',
      content: 'Permission is granted to temporarily download one copy of the materials (information or software) on Flair Lifestyle\'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: (a) modify or copy the materials; (b) use the materials for any commercial purpose or for any public display (commercial or non-commercial); (c) attempt to decompile or reverse engineer any software contained on the website; (d) remove any copyright or other proprietary notations from the materials; (e) transfer the materials to another person or "mirror" the materials on any other server.'
    },
    {
      title: '3. Disclaimer',
      content: 'The materials on Flair Lifestyle\'s website are provided on an \'as is\' basis. Flair Lifestyle makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. Further, Flair Lifestyle does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet web site or otherwise relating to such materials or on any sites linked to this site.'
    },
    {
      title: '4. Limitations',
      content: 'In no event shall Flair Lifestyle or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Flair Lifestyle\'s website, even if Flair Lifestyle or an authorized representative has been notified orally or in writing of the possibility of such damage.'
    },
    {
      title: '5. Accuracy of Materials',
      content: 'The materials appearing on Flair Lifestyle\'s website could include technical, typographical, or photographic errors. Flair Lifestyle does not warrant that any of the materials on its website are accurate, complete, or current. Flair Lifestyle may make changes to the materials contained on its website at any time without notice.'
    },
    {
      title: '6. Materials on Website',
      content: 'Flair Lifestyle has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Flair Lifestyle of the site. Use of any such linked website is at the user\'s own risk. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us immediately.'
    },
    {
      title: '7. Modifications',
      content: 'Flair Lifestyle may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service. We reserve the right, at our sole discretion, to modify or replace any portion of this agreement. If we make changes to this agreement, we will post the changes on this page and will indicate at the top of this page the date these terms were last revised.'
    },
    {
      title: '8. Governing Law',
      content: 'These terms and conditions are governed by and construed in accordance with the laws of Nigeria, and you irrevocably submit to the exclusive jurisdiction of the courts located in Lagos, Nigeria. These Terms and Conditions are the entire agreement between you and Flair Lifestyle relating to the subject matter and supersede all prior negotiations, representations, or agreements, whether written or oral.'
    },
    {
      title: '9. User Responsibilities',
      content: 'As a user of Flair Lifestyle services, you agree to: (a) provide accurate and complete information; (b) maintain the confidentiality of your account information; (c) not engage in unlawful or unethical behavior; (d) respect the intellectual property rights of others; (e) not upload or transmit viruses or malicious code; (f) not engage in harassment or abuse of other users.'
    },
    {
      title: '10. Contact Information',
      content: 'If you have any questions about these Terms and Conditions, please contact us at: hello@flairlifestyle.com or call us at +234 708 644 8647. We are committed to resolving any issues or concerns you may have regarding our services and these terms.'
    }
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
                  <FileText className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Terms & Conditions
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Please read these terms carefully before using Flair Lifestyle's services. Your use of our services constitutes your agreement to these terms.
            </p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="px-4 py-4 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-400 text-sm">
            Last updated: December 15, 2025
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="flex-1 px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {sections.map((section, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm hover:border-flair-neon/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
                >
                  <h2 className="text-xl font-bold text-white text-left">{section.title}</h2>
                  <ChevronDown
                    className={`w-6 h-6 text-flair-neon transition-transform duration-300 ${
                      expandedSections[index] ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedSections[index] && (
                  <div className="px-6 pb-6 border-t border-white/10">
                    <p className="text-gray-300 leading-relaxed">{section.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-16 bg-gradient-to-r from-flair-neon/10 to-flair-neon/5 border border-flair-neon/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Our Terms?</h3>
            <p className="text-gray-300 mb-6">
              If you have any questions or concerns about these terms and conditions, please don't hesitate to contact us.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-flair-neon text-black font-bold px-8 py-3 rounded-lg hover:bg-flair-neon/90 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage;
