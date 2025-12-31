import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { restaurantInfo } from '../data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Events', href: '#events' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-stone-950/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          className="flex flex-col"
        >
          <span className="text-2xl md:text-3xl font-serif text-amber-100 tracking-wider">
            {restaurantInfo.name}
          </span>
          <span className="text-[10px] md:text-xs text-amber-500/80 tracking-[0.3em] uppercase">
            Hell's Kitchen
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-amber-100/80 hover:text-amber-400 transition-colors duration-300 text-sm tracking-wide uppercase font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a href={`tel:${restaurantInfo.phone}`} className="flex items-center gap-2 text-amber-100/80 hover:text-amber-400 transition-colors">
            <Phone className="w-4 h-4" />
            <span className="text-sm">{restaurantInfo.phone}</span>
          </a>
          <Button
            onClick={() => scrollToSection('#contact')}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-none border border-amber-500 transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20"
          >
            Reserve a Table
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-amber-100 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-stone-950/98 backdrop-blur-lg transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] border-b border-amber-900/30' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-amber-100/80 hover:text-amber-400 transition-colors duration-300 text-lg tracking-wide py-2 border-b border-amber-900/20"
            >
              {link.name}
            </a>
          ))}
          <a href={`tel:${restaurantInfo.phone}`} className="flex items-center gap-2 text-amber-400 py-2">
            <Phone className="w-5 h-5" />
            <span>{restaurantInfo.phone}</span>
          </a>
          <Button
            onClick={() => scrollToSection('#contact')}
            className="bg-amber-600 hover:bg-amber-700 text-white w-full py-3 rounded-none mt-2"
          >
            Reserve a Table
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
