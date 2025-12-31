import React from 'react';
import { Award, Star, ChefHat } from 'lucide-react';
import { chefInfo, images } from '../data/mock';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-stone-950 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23d97706" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm tracking-[0.3em] uppercase font-light">Culinary Excellence</span>
          <h2 className="text-4xl md:text-5xl font-serif text-amber-50 mt-4 mb-6">Meet Our Chef</h2>
          <div className="w-24 h-px bg-amber-600 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Chef Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-600/20 to-transparent rounded-sm" />
            <div className="relative overflow-hidden">
              <img
                src={chefInfo.image}
                alt={chefInfo.name}
                className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <ChefHat className="w-6 h-6 text-amber-500" />
                  <span className="text-amber-100 font-serif text-xl">{chefInfo.name}</span>
                </div>
                <p className="text-amber-500/80 text-sm mt-1">{chefInfo.title}</p>
              </div>
            </div>
          </div>

          {/* Chef Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-serif text-amber-100 mb-4">
                A Legacy of Excellence
              </h3>
              <p className="text-amber-100/70 text-lg leading-relaxed">
                {chefInfo.bio}
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-4">
              <h4 className="text-amber-500 text-sm tracking-[0.2em] uppercase flex items-center gap-2">
                <Award className="w-4 h-4" />
                Awards & Recognition
              </h4>
              <ul className="space-y-3">
                {chefInfo.credentials.map((credential, index) => (
                  <li key={index} className="flex items-start gap-3 text-amber-100/80">
                    <Star className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote */}
            <blockquote className="border-l-2 border-amber-600 pl-6 py-4">
              <p className="text-amber-100/60 italic text-lg font-light">
                "Every dish tells a story of Latin America's rich culinary heritage, reimagined for the modern palate."
              </p>
              <cite className="text-amber-500 text-sm mt-2 block">— Chef Rene Hernandez</cite>
            </blockquote>
          </div>
        </div>

        {/* Ambiance Gallery */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative overflow-hidden group">
            <img
              src={images.interior}
              alt="Restaurant interior"
              className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />
            <span className="absolute bottom-4 left-4 text-amber-100 text-sm tracking-wider uppercase">Elegant Ambiance</span>
          </div>
          <div className="relative overflow-hidden group">
            <img
              src={images.wine}
              alt="Wine selection"
              className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />
            <span className="absolute bottom-4 left-4 text-amber-100 text-sm tracking-wider uppercase">Curated Wines</span>
          </div>
          <div className="relative overflow-hidden group">
            <img
              src={images.ambiance}
              alt="Dining atmosphere"
              className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />
            <span className="absolute bottom-4 left-4 text-amber-100 text-sm tracking-wider uppercase">Warm Atmosphere</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
