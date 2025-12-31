import React, { useState } from 'react';
import { UtensilsCrossed, Coffee, Wine, Martini, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { menuHighlights, menuCategories, wineHighlights } from '../data/mock';

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('Dinner Menu');

  const iconMap = {
    UtensilsCrossed: UtensilsCrossed,
    Coffee: Coffee,
    Wine: Wine,
    Martini: Martini
  };

  return (
    <section id="menu" className="py-24 bg-stone-900 relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm tracking-[0.3em] uppercase font-light">Culinary Journey</span>
          <h2 className="text-4xl md:text-5xl font-serif text-amber-50 mt-4 mb-6">Our Menu</h2>
          <p className="text-amber-100/60 max-w-2xl mx-auto">
            Discover the bold, fresh flavors of Latin America through our carefully crafted dishes
          </p>
          <div className="w-24 h-px bg-amber-600 mx-auto mt-6" />
        </div>

        {/* Menu Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {menuCategories.map((category) => {
            const IconComponent = iconMap[category.icon];
            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex items-center gap-2 px-6 py-3 border transition-all duration-300 ${
                  activeCategory === category.name
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-transparent border-amber-600/40 text-amber-100/80 hover:border-amber-600 hover:text-amber-100'
                }`}
              >
                {IconComponent && <IconComponent className="w-4 h-4" />}
                <span className="text-sm tracking-wide uppercase">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Dishes Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {menuHighlights.map((dish) => (
            <div
              key={dish.id}
              className="group relative bg-stone-950/50 border border-amber-900/30 overflow-hidden hover:border-amber-600/50 transition-all duration-500"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Dish Image */}
                <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-stone-950/60" />
                </div>

                {/* Dish Info */}
                <div className="p-6 flex flex-col justify-center">
                  <span className="text-amber-500 text-xs tracking-[0.2em] uppercase mb-2">
                    {dish.category}
                  </span>
                  <h3 className="text-xl font-serif text-amber-100 mb-3 group-hover:text-amber-400 transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-amber-100/60 text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>

              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-600 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Wine Highlights */}
        <div className="bg-stone-950/50 border border-amber-900/30 p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Wine className="w-6 h-6 text-amber-500" />
                <h3 className="text-2xl font-serif text-amber-100">Curated Wine Selection</h3>
              </div>
              <p className="text-amber-100/60 mb-4">Exceptional bottles from around the world, including:</p>
              <div className="flex flex-wrap gap-4">
                {wineHighlights.map((wine, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-amber-100">
                      <strong>{wine.name}</strong>
                      <span className="text-amber-100/60"> ({wine.region})</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <Button
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-none border border-amber-500 transition-all duration-300 whitespace-nowrap flex items-center gap-2"
            >
              <span>View Full Menu</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Delivery Note */}
        <div className="text-center mt-12">
          <p className="text-amber-100/50 text-sm">
            Delivery available via Grubhub • <span className="text-amber-500">Order your favorites from home</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
