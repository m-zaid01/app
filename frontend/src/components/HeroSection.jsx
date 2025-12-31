import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { restaurantInfo, images } from '../data/mock';

const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Fine dining experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/60 via-transparent to-stone-950/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-amber-500/20 rotate-45 animate-pulse" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-amber-500/10 rotate-12" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Decorative Line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="w-12 h-px bg-amber-500/60" />
          <span className="text-amber-500 text-sm tracking-[0.4em] uppercase font-light">Est. Hell's Kitchen, NYC</span>
          <span className="w-12 h-px bg-amber-500/60" />
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-amber-50 mb-6 tracking-wide">
          {restaurantInfo.name}
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-amber-400 font-light tracking-wider mb-8">
          {restaurantInfo.tagline}
        </p>

        {/* Description */}
        <p className="text-amber-100/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          {restaurantInfo.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={scrollToContact}
            className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-6 text-lg rounded-none border border-amber-500 transition-all duration-500 hover:shadow-xl hover:shadow-amber-600/30 hover:-translate-y-1"
          >
            Reserve Your Table
          </Button>
          <Button
            onClick={scrollToMenu}
            variant="outline"
            className="bg-transparent border-2 border-amber-100/40 text-amber-100 hover:bg-amber-100/10 hover:border-amber-400 px-10 py-6 text-lg rounded-none transition-all duration-500 hover:-translate-y-1"
          >
            Explore Menu
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-amber-500/60" />
      </div>

      {/* Side Text */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
        <span className="text-amber-500/40 text-xs tracking-[0.5em] uppercase">Latin American Cuisine</span>
      </div>
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 rotate-90 origin-center">
        <span className="text-amber-500/40 text-xs tracking-[0.5em] uppercase">Fine Dining Experience</span>
      </div>
    </section>
  );
};

export default HeroSection;
