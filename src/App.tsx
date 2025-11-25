import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FeaturedProjectsCarousel from './components/FeaturedProjectsCarousel';
import ProjectsSection from './components/ProjectsSection';
import TrainingSection from './components/TrainingSection';
import PartnersSection from './components/PartnersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'projects') setCurrentPage('projects');
      else if (hash === 'gallery') setCurrentPage('gallery');
      else setCurrentPage('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {currentPage === 'home' && (
        <>
          <HeroSlider />
          <AboutSection />
          <ServicesSection />
          <FeaturedProjectsCarousel />
          <ProjectsSection />
          <TrainingSection />
          <PartnersSection />
          <ContactSection />
          <Footer />
        </>
      )}

      {currentPage === 'projects' && <ProjectsPage />}
      {currentPage === 'gallery' && <GalleryPage />}

      {currentPage !== 'home' && <Footer />}
      <WhatsAppButton />
    </div>
  );
}

export default App;
