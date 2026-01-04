import React, { useState } from 'react';
import { Cookie, ChevronDown, Toggle2 } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const CookiesPage: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<{ [key: number]: boolean }>({});
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false
  });

  const toggleSection = (index: number) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleCookieToggle = (key: keyof typeof cookiePreferences) => {
    if (key !== 'essential') {
      setCookiePreferences(prev => ({
        ...prev,
        [key]: !prev[key]
      }));
    }
  };

  const saveCookiePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    alert('Cookie preferences saved successfully!');
  };

  const sections = [
    {
      title: '1. What Are Cookies?',
      content: 'Cookies are small text files that are placed on your device (computer, tablet, or mobile phone) when you visit a website. Cookies are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information and assist with service improvement. Cookies set by the website owner (in this case, Flair Lifestyle) are called "first party cookies." Cookies set by parties other than the website owner are called "third party cookies."'
    },
    {
      title: '2. How We Use Cookies',
      content: 'Flair Lifestyle uses cookies to: (a) Remember information about your visit to allow us to improve the website; (b) Understand how you use our website; (c) Personalize your experience and the advertising you see; (d) Measure the effectiveness of advertising campaigns; (e) Remember your preferences; (f) Ensure website security; (g) Analyze traffic and usage patterns; (h) Facilitate social media integration.'
    },
    {
      title: '3. Types of Cookies We Use',
      content: 'Essential Cookies: These are necessary for the website to function properly and cannot be disabled. They help with basic functions such as page navigation and access to secure areas of the website. Analytics Cookies: These help us understand how visitors interact with our website by collecting and reporting information anonymously. Marketing Cookies: These are used to track visitors across websites to display relevant advertising. Functional Cookies: These enable personalized features such as remembering your preferences and language selection.'
    },
    {
      title: '4. Third-Party Cookies',
      content: 'We use third-party services such as Google Analytics, social media platforms, and advertising networks that may set their own cookies on your device. These third parties have their own cookie policies. We recommend reviewing their privacy policies to understand how they handle your information. Some examples include: Google Analytics (analytics), Meta/Facebook (marketing), Twitter (marketing), YouTube (functional and marketing).'
    },
    {
      title: '5. Cookie Duration',
      content: 'Cookies can be either session cookies or persistent cookies. Session cookies expire when you close your browser window. Persistent cookies remain on your device for a specified period and help us recognize you when you return to our website. The duration of cookies varies depending on their purpose, ranging from a few hours to several years.'
    },
    {
      title: '6. Your Cookie Choices',
      content: 'You have the right to accept or reject cookies (except essential cookies which are necessary for website functionality). You can control your cookie preferences through: (a) The cookie preference settings on this page; (b) Your browser settings; (c) Opt-out mechanisms provided by third parties. Please note that disabling cookies may affect the functionality and performance of our website.'
    },
    {
      title: '7. Managing Cookies in Your Browser',
      content: 'Most web browsers allow you to control cookies through their settings. You can typically: (a) View what cookies are set; (b) Accept or reject cookies before they are set; (c) Delete cookies that have already been set; (d) Block all cookies or only third-party cookies. Instructions for managing cookies vary by browser. Please consult your browser\'s help section or visit www.allaboutcookies.org for more information.'
    },
    {
      title: '8. Data Privacy and Security',
      content: 'Any personal data collected through cookies is handled in accordance with our Privacy Policy and applicable data protection laws. We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All data transmitted is encrypted and secure.'
    },
    {
      title: '9. Changes to This Cookie Policy',
      content: 'Flair Lifestyle reserves the right to modify this Cookie Policy at any time. Changes will be effective immediately upon posting to our website. Your continued use of the website following the posting of revised Cookie Policy means that you accept and agree to the changes. We recommend reviewing this policy periodically to stay informed about how we use cookies.'
    },
    {
      title: '10. Contact Us',
      content: 'If you have any questions or concerns about our use of cookies, please contact us at: hello@flairlifestyle.com or call us at +234 708 644 8647. We are happy to answer any questions and provide additional information about our cookie practices and privacy policies.'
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
                  <Cookie className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Cookie Policy
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Learn how Flair Lifestyle uses cookies to enhance your browsing experience and understand your cookie preferences.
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

      {/* Cookie Preferences */}
      <section className="px-4 py-16 bg-white/2 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Your Cookie Preferences</h2>
          
          <div className="space-y-4 mb-8">
            {/* Essential Cookies */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Essential Cookies</h3>
                  <p className="text-gray-400 text-sm">Required for website functionality and security. Cannot be disabled.</p>
                </div>
                <div className="ml-4">
                  <input
                    type="checkbox"
                    checked={cookiePreferences.essential}
                    disabled
                    className="w-6 h-6 accent-flair-neon cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Analytics Cookies */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Analytics Cookies</h3>
                  <p className="text-gray-400 text-sm">Help us understand how you use our website to improve performance.</p>
                </div>
                <div className="ml-4">
                  <button
                    onClick={() => handleCookieToggle('analytics')}
                    className="relative inline-flex h-8 w-14 items-center rounded-full transition-colors"
                    style={{
                      backgroundColor: cookiePreferences.analytics ? '#0ef04c' : '#ffffff1a'
                    }}
                  >
                    <span
                      className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform"
                      style={{
                        transform: cookiePreferences.analytics ? 'translateX(28px)' : 'translateX(2px)'
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Marketing Cookies */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Marketing Cookies</h3>
                  <p className="text-gray-400 text-sm">Used to track your preferences and show you relevant advertising.</p>
                </div>
                <div className="ml-4">
                  <button
                    onClick={() => handleCookieToggle('marketing')}
                    className="relative inline-flex h-8 w-14 items-center rounded-full transition-colors"
                    style={{
                      backgroundColor: cookiePreferences.marketing ? '#0ef04c' : '#ffffff1a'
                    }}
                  >
                    <span
                      className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform"
                      style={{
                        transform: cookiePreferences.marketing ? 'translateX(28px)' : 'translateX(2px)'
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Functional Cookies */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Functional Cookies</h3>
                  <p className="text-gray-400 text-sm">Remember your preferences to provide a personalized experience.</p>
                </div>
                <div className="ml-4">
                  <button
                    onClick={() => handleCookieToggle('functional')}
                    className="relative inline-flex h-8 w-14 items-center rounded-full transition-colors"
                    style={{
                      backgroundColor: cookiePreferences.functional ? '#0ef04c' : '#ffffff1a'
                    }}
                  >
                    <span
                      className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform"
                      style={{
                        transform: cookiePreferences.functional ? 'translateX(28px)' : 'translateX(2px)'
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={saveCookiePreferences}
            className="w-full bg-flair-neon text-black font-bold py-3 rounded-lg hover:bg-flair-neon/90 transition-all duration-300"
          >
            Save Cookie Preferences
          </button>
        </div>
      </section>

      {/* Policy Content */}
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
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CookiesPage;
