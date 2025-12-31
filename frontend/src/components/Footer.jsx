import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';
import { restaurantInfo, hours, socialLinks } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Private Events', href: '#events' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-stone-950 border-t border-amber-900/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-serif text-amber-100 tracking-wider">
                {restaurantInfo.name}
              </h3>
              <p className="text-amber-500/80 text-sm tracking-[0.2em] uppercase mt-1">
                Hell's Kitchen
              </p>
            </div>
            <p className="text-amber-100/60 text-sm leading-relaxed mb-6">
              {restaurantInfo.tagline}. Experience the bold flavors of Latin America in the heart of New York City.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300 group"
              >
                <Facebook className="w-4 h-4 text-amber-500 group-hover:text-white" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300 group"
              >
                <Instagram className="w-4 h-4 text-amber-500 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-amber-100 font-medium mb-6 text-sm tracking-[0.2em] uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-amber-100/60 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-amber-100 font-medium mb-6 text-sm tracking-[0.2em] uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-amber-100/60 text-sm">{restaurantInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <a href={`tel:${restaurantInfo.phone}`} className="text-amber-100/60 hover:text-amber-400 transition-colors text-sm">
                  {restaurantInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <a href={`mailto:${restaurantInfo.email}`} className="text-amber-100/60 hover:text-amber-400 transition-colors text-sm">
                  {restaurantInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-amber-100 font-medium mb-6 text-sm tracking-[0.2em] uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              Hours
            </h4>
            <ul className="space-y-2">
              {hours.map((item, index) => (
                <li key={index} className="flex justify-between text-sm">
                  <span className="text-amber-100/60">{item.day}</span>
                  <span className="text-amber-100/80">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-amber-900/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-amber-100/40 text-sm">
              © {currentYear} {restaurantInfo.name} Restaurant & Bar. All rights reserved.
            </p>
            <p className="text-amber-100/40 text-sm">
              Delivery available via{' '}
              <a href="#" className="text-amber-500 hover:text-amber-400 transition-colors">Grubhub</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
