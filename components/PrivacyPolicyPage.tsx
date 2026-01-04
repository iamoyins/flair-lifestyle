import React from 'react';
import { Shield, Lock, Eye, FileText, Mail } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const PrivacyPolicyPage: React.FC = () => {
  const lastUpdated = "December 15, 2025";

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
            <div className="mb-6 inline-block">
              <div className="w-20 h-20 bg-flair-neon/20 rounded-full flex items-center justify-center">
                <Shield size={48} className="text-flair-neon" />
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-display font-black text-white mb-6 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-4">
              Your privacy is important to us. Learn how we protect your data.
            </p>
            <p className="text-sm text-gray-400">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-dark-900 sticky top-20 z-40">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { label: 'Overview', id: 'overview' },
                { label: 'Information We Collect', id: 'information' },
                { label: 'How We Use Data', id: 'usage' },
                { label: 'Data Security', id: 'security' },
                { label: 'Contact', id: 'contact' }
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-flair-neon hover:bg-white/5 rounded-lg transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Overview */}
            <div id="overview" className="scroll-mt-24">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon flex-shrink-0">
                  <FileText size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">1. Overview</h2>
                </div>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  Welcome to Flair Lifestyle Limited ("we," "us," "our," or "Company"). Flair Lifestyle Limited is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <span className="text-flair-neon font-semibold">www.flairlifestyle.com</span>, including any other media form, media channel, mobile website, or mobile application related or connected to it (collectively, the "Site").
                </p>
                <p>
                  Please read this privacy policy carefully. If you do not agree with our policies and practices, please do not use our Site. By accessing and using the Site, you signify that you have read, understood, and agree to be bound by all the terms of this Privacy Policy.
                </p>
              </div>
            </div>

            {/* Information We Collect */}
            <div id="information" className="scroll-mt-24">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon flex-shrink-0">
                  <Eye size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">2. Information We Collect</h2>
                </div>
              </div>
              <div className="space-y-6 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Information You Voluntarily Provide</h3>
                  <p>
                    When you submit the music submission form, contact us, or interact with our Site, we collect information you voluntarily provide, including:
                  </p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li>Artist name and legal name</li>
                    <li>Song name and song URL</li>
                    <li>Date released</li>
                    <li>Email address and phone number</li>
                    <li>Any messages or inquiries you send</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Automatically Collected Information</h3>
                  <p>
                    When you access our Site, we automatically collect certain information about your device and how you interact with the Site:
                  </p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li>IP address and browser type</li>
                    <li>Operating system and device information</li>
                    <li>Pages visited and time spent on each page</li>
                    <li>Referring/exit pages</li>
                    <li>Click data and engagement metrics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Cookies and Tracking Technologies</h3>
                  <p>
                    We may use cookies, web beacons, and similar tracking technologies to enhance your experience, remember preferences, and analyze Site usage patterns.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Data */}
            <div id="usage" className="scroll-mt-24">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon flex-shrink-0">
                  <Lock size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">3. How We Use Your Information</h2>
                </div>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>We use the information we collect for the following purposes:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><span className="font-semibold">To Process Submissions:</span> To review music submissions and contact you regarding your submission</li>
                  <li><span className="font-semibold">To Communicate:</span> To respond to inquiries, provide customer support, and send updates</li>
                  <li><span className="font-semibold">To Improve Services:</span> To enhance our Site, analyze usage patterns, and improve user experience</li>
                  <li><span className="font-semibold">To Send Marketing:</span> To send promotional content, newsletters, and updates (with your consent)</li>
                  <li><span className="font-semibold">To Comply with Law:</span> To comply with legal obligations and protect our rights</li>
                  <li><span className="font-semibold">For Analytics:</span> To understand how visitors interact with our Site</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div id="security" className="scroll-mt-24">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon flex-shrink-0">
                  <Shield size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">4. Data Security</h2>
                </div>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  We implement appropriate technical, administrative, and physical security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure. Therefore, while we strive to protect your information, we cannot guarantee absolute security.
                </p>
                <p>
                  All music submissions and contact information are transmitted securely to WhatsApp, where they are stored according to WhatsApp's privacy policies.
                </p>
              </div>
            </div>

            {/* Third-Party Services */}
            <div className="scroll-mt-24">
              <h2 className="text-3xl font-display font-bold text-white mb-4">5. Third-Party Services</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  Our Site may contain links to third-party websites and services that are not operated by us. This Privacy Policy does not apply to third-party websites, and we are not responsible for their privacy practices. We encourage you to review the privacy policies of any third-party services before providing your information.
                </p>
                <p>
                  <span className="font-semibold">WhatsApp Integration:</span> When you submit music through our form, your information is transmitted to WhatsApp. Please review WhatsApp's Privacy Policy at <span className="text-flair-neon">www.whatsapp.com/privacy</span> for information on how they handle your data.
                </p>
              </div>
            </div>

            {/* User Rights */}
            <div className="scroll-mt-24">
              <h2 className="text-3xl font-display font-bold text-white mb-4">6. Your Privacy Rights</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  Depending on your location, you may have the following rights regarding your personal information:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><span className="font-semibold">Access:</span> The right to access your personal information</li>
                  <li><span className="font-semibold">Correction:</span> The right to correct inaccurate information</li>
                  <li><span className="font-semibold">Deletion:</span> The right to request deletion of your information</li>
                  <li><span className="font-semibold">Opt-Out:</span> The right to opt out of marketing communications</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us using the information provided in the Contact section below.
                </p>
              </div>
            </div>

            {/* Retention */}
            <div className="scroll-mt-24">
              <h2 className="text-3xl font-display font-bold text-white mb-4">7. Data Retention</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, comply with legal obligations, and resolve disputes. Music submissions are retained in our WhatsApp records for review and potential collaboration purposes.
                </p>
              </div>
            </div>

            {/* Children's Privacy */}
            <div className="scroll-mt-24">
              <h2 className="text-3xl font-display font-bold text-white mb-4">8. Children's Privacy</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  Our Site is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will take steps to delete such information and terminate the child's account.
                </p>
              </div>
            </div>

            {/* Changes to Policy */}
            <div className="scroll-mt-24">
              <h2 className="text-3xl font-display font-bold text-white mb-4">9. Changes to This Privacy Policy</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed border-l-4 border-flair-neon pl-6">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, and other factors. We will notify you of material changes by posting the updated policy on our Site and updating the "Last Updated" date. Your continued use of our Site following such changes constitutes your acceptance of the updated Privacy Policy.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div id="contact" className="scroll-mt-24 bg-white/5 border border-white/10 rounded-2xl p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">10. Contact Us</h2>
                </div>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>
                  If you have questions about this Privacy Policy, concerns about your privacy, or wish to exercise your privacy rights, please contact us:
                </p>
                <div className="space-y-3 mt-6">
                  <div>
                    <p className="text-white font-semibold mb-1">Email</p>
                    <a href="mailto:hello@flairlifestyle.com" className="text-flair-neon hover:underline">
                      hello@flairlifestyle.com
                    </a>
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">WhatsApp</p>
                    <a href="https://wa.me/234708644867" target="_blank" rel="noopener noreferrer" className="text-flair-neon hover:underline">
                      +234 708 644 8647
                    </a>
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Location</p>
                    <p>Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Final Note */}
            <div className="text-center pt-8 border-t border-white/10">
              <p className="text-gray-400 text-sm">
                By using Flair Lifestyle's website, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
