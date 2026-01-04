import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, ChevronDown, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';
import logoImage from './src/Logo 1.png';

interface NavItem {
  name: string;
  href: string;
  children?: NavItem[];
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);

  // Load blog posts from localStorage
  useEffect(() => {
    const storedPosts = localStorage.getItem('flairBlogPosts');
    if (storedPosts) {
      const posts = JSON.parse(storedPosts);
      setBlogPosts(posts);
    }
  }, []);

  // Rotate through blog posts every 5 seconds
  useEffect(() => {
    if (blogPosts.length === 0) return;
    const timer = setInterval(() => {
      setCurrentPostIndex((prev) => (prev + 1) % blogPosts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [blogPosts]);

  const navLinks: NavItem[] = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { 
      name: 'Services', 
      href: '#',
      children: [
        { name: 'Talent Management', href: '/talent-management' },
        { name: 'Music', href: '/music' },
        { name: 'DJ Services', href: '/dj-services' },
        { name: 'Event & Project Management', href: '/event-management' },
        { name: 'Studio', href: '/studio' },
        { name: 'Music and Culture Consultancy', href: '/contact' },
        { name: 'Fashion (Coming Soon)', href: '/fashion' },
      ]
    },
    { name: 'Submit Music', href: '/submit' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Search logic...
    const query = searchQuery.toLowerCase();
    let targetId = '';
    if (query.includes('music') || query.includes('song') || query.includes('artist')) {
      targetId = 'music';
    } else if (query.includes('fashion') || query.includes('shop') || query.includes('cloth') || query.includes('wear')) {
      targetId = 'fashion';
    } else if (query.includes('video') || query.includes('watch') || query.includes('visual') || query.includes('clip')) {
      targetId = 'videos';
    } else if (query.includes('about') || query.includes('who')) {
      targetId = 'about';
    } else if (query.includes('submit') || query.includes('demo') || query.includes('upload')) {
      targetId = 'submit-music';
    } else if (query.includes('faq') || query.includes('help') || query.includes('question')) {
      targetId = 'faq';
    } else if (query.includes('contact')) {
      targetId = 'footer';
    }

    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
        setSearchQuery('');
        return;
      }
    }
    alert(`No specific section found for "${searchQuery}".`);
    setSearchQuery('');
  };

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 font-sans">
      {/* PC View: Top Bar */}
      <div className="hidden lg:flex w-full h-10 bg-black dark:bg-flair-neon text-white dark:text-black items-center justify-between px-4 sm:px-6 lg:px-8 text-xs font-bold uppercase tracking-widest transition-colors duration-300">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-flair-neon dark:bg-black animate-pulse"></span>
            {blogPosts.length > 0 ? (
              <Link to={`/blog/${blogPosts[currentPostIndex].title.toLowerCase().replace(/\s+/g, '-')}`} className="hover:underline transition-all">
                Latest: {blogPosts[currentPostIndex].title}
              </Link>
            ) : (
              <span>Welcome to Flair Lifestyle</span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="opacity-70">Follow Us:</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-100 opacity-70 transition-opacity"><Instagram size={14} /></a>
            <a href="#" className="hover:opacity-100 opacity-70 transition-opacity"><Twitter size={14} /></a>
            <a href="#" className="hover:opacity-100 opacity-70 transition-opacity"><Youtube size={14} /></a>
          </div>
          <div className="w-px h-4 bg-white/20 dark:bg-black/20 mx-2"></div>
          <Link to="/submit" className="flex items-center gap-1 hover:underline">
            Submit Demo <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Main Navbar (PC & Mobile) */}
      <div className="bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border-b border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <img src={logoImage} alt="Flair Lifestyle" className="h-16 w-auto" />
            </Link>

            {/* PC View: Nav Links */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-6">
                {navLinks.map((link) => (
                  <div key={link.name} className="relative group">
                    {link.children ? (
                      <div className="relative">
                        <button className="flex items-center gap-1 font-sans text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-flair-neon transition-colors duration-300 uppercase tracking-widest outline-none py-2">
                          {link.name}
                          <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                        </button>
                        <div className="absolute left-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                          <div className="bg-white dark:bg-dark-900 border border-black/10 dark:border-white/10 rounded-md shadow-xl overflow-hidden ring-1 ring-black ring-opacity-5">
                            {link.children.map((child) => (
                              <a
                                key={child.name}
                                href={child.href}
                                className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-flair-neon transition-colors border-l-2 border-transparent hover:border-flair-neon"
                              >
                                {child.name}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        className="font-sans text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-flair-neon transition-colors duration-300 uppercase tracking-widest py-2"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="font-sans text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-flair-neon transition-colors duration-300 uppercase tracking-widest py-2"
                      >
                        {link.name}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 md:gap-6">
              
              {/* PC View: Search */}
              <form onSubmit={handleSearch} className="hidden lg:block relative group">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full py-2 px-4 pl-10 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-flair-neon focus:bg-white dark:focus:bg-black w-32 xl:w-48 transition-all duration-300 placeholder:text-gray-500"
                />
                <button 
                  type="submit" 
                  className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-flair-neon hover:text-black dark:hover:text-flair-neon transition-colors"
                  aria-label="Search"
                >
                  <Search size={16} />
                </button>
              </form>

              {/* Mobile View: Menu Button */}
              <div className="flex lg:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-gray-100 dark:bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Menu Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white dark:bg-black border-t border-black/5 dark:border-white/10 h-[calc(100vh-80px)] overflow-y-auto">
            {/* Mobile Search */}
            <div className="px-4 pt-6 pb-2">
              <form onSubmit={handleSearch} className="relative">
                <input 
                  type="text" 
                  placeholder="Search content..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-lg py-3 px-4 pl-10 text-sm text-black dark:text-white focus:outline-none focus:border-flair-neon placeholder:text-gray-500"
                />
                <button 
                  type="submit" 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  aria-label="Search"
                >
                  <Search size={18} />
                </button>
              </form>
            </div>
            
            <div className="px-2 pt-2 pb-8 space-y-1 sm:px-3">
              {/* Mobile Socials (Since Top Bar is hidden) */}
               <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 dark:border-white/10 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Follow Us</span>
                  <div className="flex items-center gap-6">
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-flair-neon"><Instagram size={20} /></a>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-flair-neon"><Twitter size={20} /></a>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-flair-neon"><Youtube size={20} /></a>
                  </div>
               </div>

              {navLinks.map((link) => (
                <React.Fragment key={link.name}>
                  {link.children ? (
                    <div className="space-y-1 pt-2">
                       <div className="px-3 py-1 text-xs font-bold text-gray-500 uppercase tracking-widest">
                          {link.name}
                       </div>
                       {link.children.map(child => (
                          <a
                            key={child.name}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-3 pl-6 rounded-md text-base font-medium text-gray-900 dark:text-white hover:text-black dark:hover:text-black hover:bg-flair-neon transition-all"
                          >
                            {child.name}
                          </a>
                       ))}
                    </div>
                  ) : link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-3 rounded-md text-base font-medium text-gray-900 dark:text-white hover:text-black dark:hover:text-black hover:bg-flair-neon transition-all"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-3 rounded-md text-base font-medium text-gray-900 dark:text-white hover:text-black dark:hover:text-black hover:bg-flair-neon transition-all"
                    >
                      {link.name}
                    </a>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;