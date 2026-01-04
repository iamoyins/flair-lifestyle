import React, { useState } from 'react';
import { Music, User, Link as LinkIcon, Calendar, Send, Loader, Check, AlertCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const SubmitMusicPage: React.FC = () => {
  const [formData, setFormData] = useState({
    artistName: '',
    featuredArtists: '',
    albumTitle: '',
    trackNumber: '',
    duration: '',
    releaseDate: '',
    songUrl: '',
    songwriters: '',
    composers: '',
    producers: '',
    publishers: '',
    isrcCode: '',
    genre: '',
    bpm: '',
    mood: '',
    recordLabel: '',
    copyrightHolder: '',
    publisherInfo: '',
    lyrics: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Format message for WhatsApp
      const message = `🎵 *NEW MUSIC SUBMISSION* 🎵

*TRACK INFORMATION*
Artist Name: ${formData.artistName}
Featured Artists: ${formData.featuredArtists || 'N/A'}
Album/Release Title: ${formData.albumTitle}
Track Number: ${formData.trackNumber}
Duration: ${formData.duration}
Release Date: ${formData.releaseDate}
Song URL: ${formData.songUrl}

*CREDITS*
Songwriters: ${formData.songwriters}
Composers: ${formData.composers}
Producers: ${formData.producers}
Publishers: ${formData.publishers || 'N/A'}

*IDENTIFIERS*
ISRC Code: ${formData.isrcCode || 'N/A'}

*CREATIVE*
Genre: ${formData.genre}
BPM: ${formData.bpm}
Mood/Vibe: ${formData.mood}

*RIGHTS & OWNERSHIP*
Record Label: ${formData.recordLabel}
Copyright Holder: ${formData.copyrightHolder}
Publisher Info: ${formData.publisherInfo || 'N/A'}

*CONTENT*
Lyrics Available: ${formData.lyrics ? 'Yes' : 'No'}

Submitted via Flair Lifestyle Website`;

      // WhatsApp API URL
      const whatsappNumber = '234708644867'; // International format without +
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      setFormData({
        artistName: '',
        featuredArtists: '',
        albumTitle: '',
        trackNumber: '',
        duration: '',
        releaseDate: '',
        songUrl: '',
        songwriters: '',
        composers: '',
        producers: '',
        publishers: '',
        isrcCode: '',
        genre: '',
        bpm: '',
        mood: '',
        recordLabel: '',
        copyrightHolder: '',
        publisherInfo: '',
        lyrics: ''
      });

      setTimeout(() => setSubmitStatus('idle'), 4000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

const requirements = [
  {
    icon: <User size={32} />,
    title: "Artist Name",
    description: "Main artist and featured artists"
  },
  {
    icon: <Music size={32} />,
    title: "Album/Release Title",
    description: "Name of album, EP, or single"
  },
  {
    icon: <Music size={32} />,
    title: "Track Information",
    description: "Track numbers, duration, release date"
  },
  {
    icon: <LinkIcon size={32} />,
    title: "Credits",
    description: "Songwriters, composers, producers, publishers"
  },
  {
    icon: <Calendar size={32} />,
    title: "Creative Details",
    description: "Genre, BPM, mood, and vibe"
  }
];  return (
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
                <Music size={48} className="text-flair-neon" />
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-display font-black text-white mb-6 leading-tight">
              Submit Your Music
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Let's discover your talent. Submit your track and join the Flair Lifestyle family.
            </p>
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                What We Need
              </h2>
              <p className="text-gray-400 text-lg">Simple information to get started</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {requirements.map((req, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-flair-neon/50 transition-all duration-300 text-center">
                  <div className="w-14 h-14 bg-flair-neon/10 rounded-lg flex items-center justify-center text-flair-neon mx-auto mb-4">
                    {req.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{req.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{req.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Submission Form Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-2xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Submit Your Track
              </h2>
              <p className="text-gray-400 text-lg">
                Fill out the form below and we'll receive your submission directly on WhatsApp. Our team will review and get back to you soon.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12">
              {/* TRACK INFORMATION */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Track Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Artist Name *</label>
                      <input type="text" name="artistName" value={formData.artistName} onChange={handleChange} required placeholder="Main artist name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Featured Artists</label>
                      <input type="text" name="featuredArtists" value={formData.featuredArtists} onChange={handleChange} placeholder="e.g., Artist A, Artist B" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Album/Release Title *</label>
                    <input type="text" name="albumTitle" value={formData.albumTitle} onChange={handleChange} required placeholder="Name of album, EP, or single" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Song URL (Link) *</label>
                    <input type="url" name="songUrl" value={formData.songUrl} onChange={handleChange} required placeholder="e.g., https://spotify.com/... or https://soundcloud.com/..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Track Number</label>
                      <input type="text" name="trackNumber" value={formData.trackNumber} onChange={handleChange} placeholder="e.g., 1, 2, 3" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Duration *</label>
                      <input type="text" name="duration" value={formData.duration} onChange={handleChange} required placeholder="e.g., 3:45" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Release Date *</label>
                      <input type="date" name="releaseDate" value={formData.releaseDate} onChange={handleChange} required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                </div>
              </div>

              {/* CREDITS */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Credits</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Songwriters *</label>
                      <input type="text" name="songwriters" value={formData.songwriters} onChange={handleChange} required placeholder="e.g., Name 1, Name 2" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Composers *</label>
                      <input type="text" name="composers" value={formData.composers} onChange={handleChange} required placeholder="e.g., Name 1, Name 2" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Producers *</label>
                      <input type="text" name="producers" value={formData.producers} onChange={handleChange} required placeholder="e.g., Producer A, Producer B" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Publishers</label>
                      <input type="text" name="publishers" value={formData.publishers} onChange={handleChange} placeholder="If any" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                </div>
              </div>

              {/* IDENTIFIERS */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Identifiers</h3>
                <div>
                  <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">ISRC Code</label>
                  <input type="text" name="isrcCode" value={formData.isrcCode} onChange={handleChange} placeholder="International Standard Recording Code" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                </div>
              </div>

              {/* CREATIVE */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Creative Details</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Genre *</label>
                      <input type="text" name="genre" value={formData.genre} onChange={handleChange} required placeholder="e.g., Afrobeats, Hip-Hop" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">BPM *</label>
                      <input type="number" name="bpm" value={formData.bpm} onChange={handleChange} required placeholder="e.g., 120" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Mood/Vibe *</label>
                      <input type="text" name="mood" value={formData.mood} onChange={handleChange} required placeholder="e.g., Energetic, Chill" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHTS & OWNERSHIP */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Rights & Ownership</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Record Label *</label>
                      <input type="text" name="recordLabel" value={formData.recordLabel} onChange={handleChange} required placeholder="Your record label or Independent" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Copyright Holder *</label>
                      <input type="text" name="copyrightHolder" value={formData.copyrightHolder} onChange={handleChange} required placeholder="Copyright owner name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white mb-2 uppercase tracking-widest">Publisher Info</label>
                    <input type="text" name="publisherInfo" value={formData.publisherInfo} onChange={handleChange} placeholder="Publisher details if any" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-flair-neon focus:bg-white/10 transition-all" />
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div>
                <h3 className="text-xl font-bold text-flair-neon mb-6 uppercase tracking-widest">Content</h3>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="lyrics"
                    checked={formData.lyrics === 'true'}
                    onChange={(e) => setFormData(prev => ({ ...prev, lyrics: e.target.checked ? 'true' : '' }))}
                    className="w-5 h-5 accent-flair-neon cursor-pointer"
                  />
                  <span className="text-white font-semibold">Lyrics Available</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-flair-neon text-black font-bold py-4 rounded-lg hover:bg-flair-neon/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg mt-8"
              >
                {isSubmitting ? (
                  <>
                    <Loader size={24} className="animate-spin" />
                    Submitting...
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <Check size={24} />
                    Submitted!
                  </>
                ) : (
                  <>
                    <Send size={24} />
                    Submit Now
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4 flex items-start gap-3">
                  <Check size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-green-400 font-bold mb-1">Submission Sent!</h4>
                    <p className="text-green-300 text-sm">Your music submission has been sent to our WhatsApp. Our team will review it and get back to you soon.</p>
                  </div>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-red-400 font-bold mb-1">Error Submitting</h4>
                    <p className="text-red-300 text-sm">There was an issue sending your submission. Please try again or contact us directly.</p>
                  </div>
                </div>
              )}
            </form>

            {/* Alternative Contact */}
            <div className="mt-12 p-8 bg-white/5 border border-white/10 rounded-xl text-center">
              <h3 className="text-xl font-bold text-white mb-3">Prefer Direct Contact?</h3>
              <p className="text-gray-400 mb-4">
                You can also reach out to us directly on WhatsApp
              </p>
              <a
                href="https://wa.me/234708644867"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors"
              >
                <Music size={20} />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              What Happens Next?
            </h2>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "We Receive Your Submission",
                  description: "Your music details are sent directly to our WhatsApp, where our team monitors submissions 24/7."
                },
                {
                  step: "2",
                  title: "Initial Review",
                  description: "Our A&R team listens to your track and reviews the submission. This typically takes 3-7 business days."
                },
                {
                  step: "3",
                  title: "Feedback & Next Steps",
                  description: "We'll respond via WhatsApp with feedback. If we're interested, we'll discuss collaboration opportunities."
                },
                {
                  step: "4",
                  title: "Partnership Discussion",
                  description: "If your music aligns with Flair's vision, we'll move forward with contract discussions and planning."
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-flair-neon text-black font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Ready to Share Your Sound?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Don't miss this opportunity to get your music heard by the right people. Submit now and let's create magic together.
            </p>
            <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 px-8 py-3 bg-flair-neon text-black font-bold rounded-lg hover:bg-flair-neon/90 transition-colors">
              <Music size={20} />
              Submit Your Music Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SubmitMusicPage;
