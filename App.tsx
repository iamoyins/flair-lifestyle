import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import SubmitMusicPage from './components/SubmitMusicPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import FashionComingSoon from './components/FashionComingSoon';
import MusicPage from './components/MusicPage';
import TalentManagementPage from './components/TalentManagementPage';
import DJServicesPage from './components/DJServicesPage';
import TermsPage from './components/TermsPage';
import CookiesPage from './components/CookiesPage';
import EventManagementPage from './components/EventManagementPage';
import BlogPage from './components/BlogPage';
import BlogPostDetail from './components/BlogPostDetail';
import AdminPage from './components/AdminPage';
import StudioPage from './components/StudioPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/submit" element={<SubmitMusicPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/fashion" element={<FashionComingSoon />} />
        <Route path="/music" element={<MusicPage />} />
        <Route path="/talent-management" element={<TalentManagementPage />} />
        <Route path="/dj-services" element={<DJServicesPage />} />
        <Route path="/event-management" element={<EventManagementPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostDetail />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookies" element={<CookiesPage />} />
      </Routes>
    </Router>
  );
};

export default App;