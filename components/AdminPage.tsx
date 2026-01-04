import React, { useState } from 'react';
import { LogOut, Plus, Edit, Trash2, Eye, EyeOff, Upload, X, Bold, Italic, List, Heading2 } from 'lucide-react';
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

const AdminPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  // Demo credentials
  const DEMO_EMAIL = 'admin email';
  const DEMO_PASSWORD = 'Password';

  // Form state for adding/editing blog post
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Music',
    excerpt: '',
    content: '',
    image: '',
    readTime: 5
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const stored = localStorage.getItem('flairBlogPosts');
    if (stored) {
      return JSON.parse(stored);
    }
    return [
      {
        id: 1,
        title: 'The Evolution of Afrobeats: From Local to Global',
        author: 'Tunde Okafor',
        date: 'December 10, 2025',
        category: 'Music',
        excerpt: 'Explore how Afrobeats has transformed from a regional sound to a global phenomenon, shaping music worldwide.',
        content: 'Afrobeats has become one of the most influential music genres globally...',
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
        content: 'Nigerian fashion has experienced a renaissance in recent years...',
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
        content: 'Event management is both an art and a science...',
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
        content: 'Music production is a complex craft that requires both technical knowledge...',
        image: 'https://images.unsplash.com/photo-1519671482677-e6a51edf495d?w=800&h=600&fit=crop',
        readTime: 8
      }
    ];
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginEmail === DEMO_EMAIL && loginPassword === DEMO_PASSWORD) {
      setIsLoggedIn(true);
      setLoginEmail('');
      setLoginPassword('');
    } else {
      setLoginError('Invalid email or password. Demo: admin@flairlifestyle.com / Flair@2025');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFormData({ ...formData, image: result });
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContentFormat = (type: string) => {
    const textarea = document.getElementById('contentEditor') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = formData.content.substring(start, end);

    let formatted = '';
    switch (type) {
      case 'bold':
        formatted = `**${selected}**`;
        break;
      case 'italic':
        formatted = `*${selected}*`;
        break;
      case 'heading':
        formatted = `## ${selected}`;
        break;
      case 'list':
        formatted = `• ${selected}`;
        break;
      default:
        formatted = selected;
    }

    const newContent = formData.content.substring(0, start) + formatted + formData.content.substring(end);
    setFormData({ ...formData, content: newContent });
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.author || !formData.excerpt || !formData.content || !formData.image) {
      alert('Please fill in all fields');
      return;
    }

    if (editingId) {
      const updatedPosts = posts.map(p =>
        p.id === editingId
          ? { ...p, ...formData }
          : p
      );
      setPosts(updatedPosts);
      localStorage.setItem('flairBlogPosts', JSON.stringify(updatedPosts));
      alert('Blog post updated successfully!');
      setEditingId(null);
    } else {
      const newPost: BlogPost = {
        id: Math.max(...posts.map(p => p.id), 0) + 1,
        ...formData,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      const updatedPosts = [newPost, ...posts];
      setPosts(updatedPosts);
      localStorage.setItem('flairBlogPosts', JSON.stringify(updatedPosts));
      alert('Blog post created successfully!');
    }

    // Reset form
    setFormData({
      title: '',
      author: '',
      category: 'Music',
      excerpt: '',
      content: '',
      image: '',
      readTime: 5
    });
    setImagePreview('');
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingId(post.id);
    setFormData(post);
    setImagePreview(post.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: '',
      author: '',
      category: 'Music',
      excerpt: '',
      content: '',
      image: '',
      readTime: 5
    });
    setImagePreview('');
  };



  const handleDeletePost = (id: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updatedPosts = posts.filter(p => p.id !== id);
      setPosts(updatedPosts);
      localStorage.setItem('flairBlogPosts', JSON.stringify(updatedPosts));
      setEditingId(null);
      alert('Post deleted successfully!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginEmail('');
    setLoginPassword('');
    setEditingId(null);
    setFormData({
      title: '',
      author: '',
      category: 'Music',
      excerpt: '',
      content: '',
      image: '',
      readTime: 5
    });
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      <section className="flex-1 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {!isLoggedIn ? (
            // Login Form
            <div className="max-w-md mx-auto">
              <div className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm">
                <h1 className="text-3xl font-black text-white mb-8 text-center">Admin Login</h1>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                      placeholder="admin@flairlifestyle.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors pr-10"
                        placeholder="Flair@2025"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-flair-neon text-black font-bold py-3 rounded-lg hover:bg-flair-neon/90 transition-all duration-300"
                  >
                    Login
                  </button>
                </form>
              </div>
            </div>
          ) : (
            // Admin Dashboard
            <div className="space-y-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-4xl font-black text-white mb-2">Admin Dashboard</h1>
                  <p className="text-gray-400">Manage blog posts for Flair Lifestyle</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </div>

              <div className="grid lg:grid-cols-4 gap-8">
                {/* Modern Editor Form */}
                <div className="lg:col-span-3">
                  <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-3xl font-black text-white flex items-center gap-2">
                        {editingId ? (
                          <>
                            <Edit className="w-7 h-7 text-flair-neon" />
                            Edit Post
                          </>
                        ) : (
                          <>
                            <Plus className="w-7 h-7 text-flair-neon" />
                            Create New Post
                          </>
                        )}
                      </h2>
                      {editingId && (
                        <button
                          onClick={handleCancelEdit}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          <X className="w-6 h-6" />
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleSavePost} className="space-y-6">
                      {/* Image Upload */}
                      <div>
                        <label className="block text-white font-bold mb-3">Featured Image</label>
                        <div className="relative">
                          {imagePreview ? (
                            <div className="relative w-full h-80 rounded-xl overflow-hidden border-2 border-flair-neon/50 bg-black">
                              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => {
                                  setImagePreview('');
                                  setFormData({ ...formData, image: '' });
                                }}
                                className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors"
                              >
                                <X className="w-5 h-5" />
                              </button>
                              <label className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md hover:bg-black/80 text-white font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2">
                                <Upload className="w-4 h-4" />
                                Change Image
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          ) : (
                            <label className="w-full h-64 border-2 border-dashed border-flair-neon/50 rounded-xl flex flex-col items-center justify-center bg-flair-neon/5 hover:bg-flair-neon/10 transition-colors cursor-pointer">
                              <Upload className="w-12 h-12 text-flair-neon mb-3" />
                              <span className="text-white font-semibold">Click to upload image</span>
                              <span className="text-gray-400 text-sm">PNG, JPG, GIF up to 10MB</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <div>
                        <label className="block text-white font-bold mb-2">Post Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors text-lg font-semibold"
                          placeholder="Enter post title..."
                        />
                      </div>

                      {/* Author & Category */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white font-bold mb-2">Author</label>
                          <input
                            type="text"
                            value={formData.author}
                            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                            placeholder="Author name"
                          />
                        </div>
                        <div>
                          <label className="block text-white font-bold mb-2">Category</label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-flair-neon transition-colors"
                          >
                            <option value="Music">Music</option>
                            <option value="Fashion">Fashion</option>
                            <option value="Events">Events</option>
                            <option value="Talent Management">Talent Management</option>
                            <option value="Entertainment">Entertainment</option>
                          </select>
                        </div>
                      </div>

                      {/* Read Time */}
                      <div>
                        <label className="block text-white font-bold mb-2">Read Time (minutes)</label>
                        <input
                          type="number"
                          value={formData.readTime}
                          onChange={(e) => setFormData({ ...formData, readTime: parseInt(e.target.value) || 5 })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-flair-neon transition-colors"
                          placeholder="5"
                          min="1"
                        />
                      </div>

                      {/* Excerpt */}
                      <div>
                        <label className="block text-white font-bold mb-2">Excerpt (Summary)</label>
                        <textarea
                          value={formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors"
                          placeholder="Brief summary of the post..."
                          rows={3}
                        />
                      </div>

                      {/* Content Editor */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="block text-white font-bold">Content</label>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleContentFormat('bold')}
                              className="p-2 bg-white/10 hover:bg-flair-neon/20 text-flair-neon rounded-lg transition-colors"
                              title="Bold"
                            >
                              <Bold className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleContentFormat('italic')}
                              className="p-2 bg-white/10 hover:bg-flair-neon/20 text-flair-neon rounded-lg transition-colors"
                              title="Italic"
                            >
                              <Italic className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleContentFormat('heading')}
                              className="p-2 bg-white/10 hover:bg-flair-neon/20 text-flair-neon rounded-lg transition-colors"
                              title="Heading"
                            >
                              <Heading2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleContentFormat('list')}
                              className="p-2 bg-white/10 hover:bg-flair-neon/20 text-flair-neon rounded-lg transition-colors"
                              title="List"
                            >
                              <List className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <textarea
                          id="contentEditor"
                          value={formData.content}
                          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-flair-neon transition-colors font-mono text-sm"
                          placeholder="Write your content here... Use formatting buttons above for styles"
                          rows={12}
                        />
                        <p className="text-xs text-gray-400 mt-2">Tip: Use **text** for bold, *text* for italic, ## for headings, • for lists</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-4 pt-4">
                        <button
                          type="submit"
                          className="flex-1 bg-flair-neon text-black font-bold py-3 rounded-xl hover:bg-flair-neon/90 transition-all duration-300"
                        >
                          {editingId ? 'Update Post' : 'Publish Post'}
                        </button>
                        {editingId && (
                          <button
                            type="button"
                            onClick={handleCancelEdit}
                            className="flex-1 bg-white/10 text-white font-bold py-3 rounded-xl hover:bg-white/20 transition-all duration-300"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                </div>

                {/* Posts List Sidebar */}
                <div className="lg:col-span-1">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm sticky top-20">
                    <h3 className="text-2xl font-black text-white mb-6">Posts ({posts.length})</h3>
                    <div className="space-y-3 max-h-[700px] overflow-y-auto">
                      {posts.map((post) => (
                        <div key={post.id} className={`bg-white/5 border rounded-xl p-4 cursor-pointer transition-all ${editingId === post.id ? 'border-flair-neon/50 bg-flair-neon/10' : 'border-white/10 hover:border-flair-neon/30'}`}>
                          <h4 className="font-bold text-white text-sm mb-2 line-clamp-2">{post.title}</h4>
                          <p className="text-xs text-gray-400 mb-3">{post.date}</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditPost(post)}
                              className="flex-1 flex items-center justify-center gap-1 bg-flair-neon/20 text-flair-neon px-3 py-2 rounded-lg hover:bg-flair-neon/30 transition-colors text-xs font-semibold"
                            >
                              <Edit size={14} />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeletePost(post.id)}
                              className="flex-1 flex items-center justify-center gap-1 bg-red-500/20 text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/30 transition-colors text-xs font-semibold"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdminPage;
