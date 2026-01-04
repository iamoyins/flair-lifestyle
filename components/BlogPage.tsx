import React, { useState } from 'react';
import { BookOpen, Search, Calendar, User, ArrowRight, Tag, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  readTime: number;
}

const BlogPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get blog posts from localStorage
  const getStoredPosts = (): BlogPost[] => {
    const stored = localStorage.getItem('flairBlogPosts');
    if (stored) {
      return JSON.parse(stored);
    }
    return defaultPosts;
  };

  const defaultPosts: BlogPost[] = [
    {
      id: 1,
      title: 'The Evolution of Afrobeats: From Local to Global',
      author: 'Tunde Okafor',
      date: 'December 10, 2025',
      category: 'Music',
      excerpt: 'Explore how Afrobeats has transformed from a regional sound to a global phenomenon, shaping music worldwide.',
      content: 'Afrobeats has become one of the most influential music genres globally. This journey started in Lagos and has evolved to dominate international charts. Artists like Wizkid, Burna Boy, and Rema have paved the way for a new generation of African musicians...',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      readTime: 5
    },
    {
      id: 2,
      title: 'Fashion Forward: Nigerian Designers on the World Stage',
      author: 'Chioma Adeyemi',
      date: 'December 8, 2025',
      category: 'Fashion',
      excerpt: 'Discover how Nigerian fashion designers are making waves in the international fashion industry.',
      content: 'Nigerian fashion has experienced a renaissance in recent years. Designers like Deola Sagoe, Lanre Adeboye, and Lisa Folawiyo are bringing African aesthetics to global runways. Their innovative designs and commitment to quality have earned them recognition...',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      readTime: 6
    },
    {
      id: 3,
      title: 'Event Management: Creating Memorable Experiences',
      author: 'Adekunle Obi',
      date: 'December 5, 2025',
      category: 'Events',
      excerpt: 'Learn the key elements of successful event management and how to create unforgettable experiences.',
      content: 'Event management is both an art and a science. From conceptualization to execution, every detail matters. Successful events require meticulous planning, creative vision, and flawless coordination. Whether it\'s a concert, fashion show, or corporate gathering...',
      image: 'https://images.unsplash.com/photo-1540575467063-178f50002711?w=800&h=600&fit=crop',
      readTime: 7
    },
    {
      id: 4,
      title: 'The Art of Music Production: Behind the Beats',
      author: 'Oluwaseun Adebayo',
      date: 'December 1, 2025',
      category: 'Music',
      excerpt: 'Discover the intricate process of music production and what makes great producers stand out.',
      content: 'Music production is a complex craft that requires both technical knowledge and creative intuition. A great producer not only understands audio engineering but also has a keen ear for melodies, rhythms, and harmonies. In the age of digital production...',
      image: 'https://images.unsplash.com/photo-1519671482677-e6a51edf495d?w=800&h=600&fit=crop',
      readTime: 8
    }
  ];

  const [posts, setPosts] = useState<BlogPost[]>(getStoredPosts());

  const categories = ['Music', 'Fashion', 'Events', 'Talent Management', 'Entertainment'];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
                  <BookOpen className="w-16 h-16 text-flair-neon" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Flair Blog
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Stories, insights, and trends from the entertainment and lifestyle industry. Stay updated with the latest in music, fashion, and events.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                !selectedCategory
                  ? 'bg-flair-neon text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              All Posts
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-flair-neon text-black'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Admin Link */}
          <div className="text-center">
            <a href="/admin" className="text-flair-neon font-semibold text-sm hover:underline">
              Admin Dashboard
            </a>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="flex-1 px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => {
                const postSlug = post.title
                  .toLowerCase()
                  .replace(/\s+/g, '-')
                  .replace(/[^\w-]/g, '');

                return (
                <article
                  key={post.id}
                  onClick={() => navigate(`/blog/${postSlug}`)}
                  className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-flair-neon/50 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  <div className="relative overflow-hidden h-48 bg-gray-900">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute top-4 right-4 bg-flair-neon text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-flair-neon transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-gray-400 text-sm mb-4 flex-1">{post.excerpt}</p>

                    <div className="space-y-3 mb-6 text-xs text-gray-400">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-flair-neon" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-flair-neon" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-flair-neon" />
                          <span>{post.readTime} min read</span>
                        </div>
                      </div>
                    </div>

                    <button className="text-flair-neon font-bold text-sm flex items-center gap-2 group/btn hover:gap-3 transition-all">
                      Read More <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No posts found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
