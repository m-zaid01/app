import React from 'react';
import { Toaster } from 'sonner';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import EventsSection from '../components/EventsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-stone-950">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#1c1917',
            border: '1px solid #78350f',
            color: '#fef3c7'
          }
        }} 
      />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <EventsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
