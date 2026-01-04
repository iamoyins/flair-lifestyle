import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Tag, Share2, Heart, MessageCircle, Bookmark, ChevronRight } from 'lucide-react';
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

const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [shareExpanded, setShareExpanded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('flairBlogPosts');
    const posts: BlogPost[] = stored ? JSON.parse(stored) : [];

    const foundPost = posts.find(
      p => p.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') === slug
    );

    if (foundPost) {
      setPost(foundPost);
      const related = posts
        .filter(p => p.category === foundPost.category && p.id !== foundPost.id)
        .slice(0, 3);
      setRelatedPosts(related);
    }

    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <div className="w-12 h-12 bg-flair-neon/30 rounded-full"></div>
            <p className="text-gray-400">Loading post...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-black flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl font-black text-white mb-4">Post Not Found</h1>
          <p className="text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 bg-flair-neon text-black font-bold px-6 py-3 rounded-lg hover:bg-flair-neon/90 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const shareOnSocial = (platform: string) => {
    const url = window.location.href;
    const title = post.title;
    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Breadcrumb Navigation */}
      <div className="px-4 py-4 border-b border-white/10 sticky top-20 bg-black/80 backdrop-blur-md z-40">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-gray-400">
          <button onClick={() => navigate('/blog')} className="hover:text-white transition-colors">Blog</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-flair-neon">{post.category}</span>
        </div>
      </div>

      {/* Hero Image Section */}
      <section className="relative w-full h-[500px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        {/* Floating Back Button */}
        <button
          onClick={() => navigate('/blog')}
          className="absolute top-6 left-6 bg-black/60 backdrop-blur-md hover:bg-black/80 text-white p-3 rounded-full transition-all z-10"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Hero Content */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-12">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block bg-gradient-to-r from-flair-neon to-flair-neon/80 text-black px-4 py-1.5 rounded-full text-sm font-bold">
                {post.category}
              </span>
              <span className="inline-block bg-white/10 text-gray-300 px-4 py-1.5 rounded-full text-xs font-semibold">
                Featured
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-gray-300 border-t border-white/20 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-flair-neon/20 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-flair-neon" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">By</p>
                  <p className="font-semibold">{post.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-flair-neon/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-flair-neon" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Published</p>
                  <p className="font-semibold">{post.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-flair-neon/20 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-flair-neon" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Read Time</p>
                  <p className="font-semibold">{post.readTime} minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Content with Sidebar */}
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Main Article */}
            <article className="lg:col-span-3">
              {/* Article Meta Summary */}
              <div className="bg-gradient-to-r from-flair-neon/15 to-flair-neon/5 border border-flair-neon/30 rounded-2xl p-8 mb-16 backdrop-blur-sm">
                <p className="text-xl text-gray-100 leading-relaxed italic font-light">
                  "{post.excerpt}"
                </p>
              </div>

              {/* Article Content */}
              <div className="prose prose-invert max-w-none mb-16">
                <div className="space-y-8">
                  {post.content.split('\n').filter(p => p.trim().length > 0).map((paragraph, index) => (
                    <p 
                      key={index} 
                      className="text-lg text-gray-300 leading-relaxed font-light first-letter:text-2xl first-letter:font-black first-letter:text-flair-neon"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-16">
                <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-flair-neon rounded-full"></span>
                  Key Takeaways
                </h3>
                <ul className="space-y-4">
                  {[
                    `Understanding ${post.category.toLowerCase()} trends is crucial for success`,
                    'Industry insights and expert perspectives matter',
                    'Continuous learning keeps you ahead of the curve',
                    `Applying these insights can transform your approach to ${post.category.toLowerCase()}`
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <span className="w-6 h-6 rounded-full bg-flair-neon/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="w-2 h-2 bg-flair-neon rounded-full"></span>
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engagement Section */}
              <div className="border-t border-white/10 pt-12 mb-16">
                <h3 className="text-xl font-black text-white mb-6">Share Your Thoughts</h3>
                <div className="flex flex-wrap gap-4 mb-8">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all border ${
                      isLiked
                        ? 'bg-red-500/20 border-red-500/50 text-red-400'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:border-red-500/50 hover:bg-red-500/10'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{isLiked ? 'Loved' : 'Love This'}</span>
                  </button>
                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all border ${
                      isBookmarked
                        ? 'bg-flair-neon/20 border-flair-neon/50 text-flair-neon'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:border-flair-neon/50 hover:bg-flair-neon/10'
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                    <span>{isBookmarked ? 'Saved' : 'Save Article'}</span>
                  </button>
                  <button
                    onClick={() => setShareExpanded(!shareExpanded)}
                    className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all border bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                  </button>
                </div>

                {shareExpanded && (
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
                    <button
                      onClick={() => shareOnSocial('twitter')}
                      className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      𝕏 Twitter
                    </button>
                    <button
                      onClick={() => shareOnSocial('facebook')}
                      className="bg-blue-700/20 hover:bg-blue-700/30 text-blue-300 font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      f Facebook
                    </button>
                    <button
                      onClick={() => shareOnSocial('linkedin')}
                      className="bg-blue-900/20 hover:bg-blue-900/30 text-blue-200 font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      in LinkedIn
                    </button>
                  </div>
                )}
              </div>

              {/* Author Bio */}
              <div className="bg-gradient-to-r from-flair-neon/10 to-transparent border border-flair-neon/20 rounded-xl p-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-flair-neon/40 to-flair-neon/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-10 h-10 text-flair-neon" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">About {post.author}</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {post.author} is a contributor to the Flair Lifestyle blog, sharing insights and perspectives on {post.category.toLowerCase()}. With years of experience in the industry, they bring valuable knowledge and unique viewpoints to every article.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-8">
              {/* Table of Contents */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 sticky top-40">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-flair-neon" />
                  Key Points
                </h3>
                <ul className="space-y-3">
                  {['Introduction', 'Main Content', 'Analysis', 'Conclusion'].map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-400 hover:text-flair-neon transition-colors cursor-pointer flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-flair-neon rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reading Stats */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Reading Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Words</span>
                    <span className="font-semibold text-white">{Math.round(post.content.split(' ').length)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Est. Read</span>
                    <span className="font-semibold text-white">{post.readTime} min</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-flair-neon to-flair-neon/60 rounded-full" style={{width: '65%'}}></div>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-20 pt-16 border-t border-white/10">
              <h2 className="text-4xl font-black text-white mb-4">Related Articles</h2>
              <p className="text-gray-400 mb-12">Explore more content from the {post.category} category</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => {
                  const relatedSlug = relatedPost.title
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[^\w-]/g, '');

                  return (
                    <div
                      key={relatedPost.id}
                      onClick={() => navigate(`/blog/${relatedSlug}`)}
                      className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl overflow-hidden hover:border-flair-neon/50 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-flair-neon/10"
                    >
                      <div className="relative overflow-hidden h-48 bg-gray-900">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      </div>
                      <div className="p-6">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="bg-flair-neon/20 text-flair-neon px-2 py-1 rounded text-xs font-bold">
                            {relatedPost.category}
                          </span>
                          <span className="text-xs text-gray-400">{relatedPost.readTime} min</span>
                        </div>
                        <h3 className="font-bold text-white mb-2 group-hover:text-flair-neon transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-4 line-clamp-2">{relatedPost.excerpt}</p>
                        <div className="text-xs text-gray-500">
                          {relatedPost.date}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-20 bg-gradient-to-r from-flair-neon/20 via-flair-neon/10 to-transparent border border-flair-neon/30 rounded-xl p-12 text-center">
            <h3 className="text-3xl font-black text-white mb-4">Want to stay updated?</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to get the latest articles on music, fashion, events, and entertainment delivered to your inbox.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
              />
              <button className="bg-flair-neon text-black font-bold px-6 py-3 rounded-lg hover:bg-flair-neon/90 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostDetail;
