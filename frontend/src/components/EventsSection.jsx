import React from 'react';
import { Calendar, Users, PartyPopper, Building2, Cake, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { privateEvents } from '../data/mock';

const EventsSection = () => {
  const eventTypes = [
    { icon: Users, name: 'Private Dining Room' },
    { icon: Calendar, name: 'Custom Menus' },
    { icon: Building2, name: 'Corporate Events' },
    { icon: Cake, name: 'Birthday Celebrations' },
    { icon: PartyPopper, name: 'Holiday Parties' },
    { icon: Gift, name: 'Full-Service Catering' }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="events" className="py-24 bg-stone-950 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={privateEvents.image}
          alt="Private dining"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/95 to-stone-950" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase font-light">
              Special Occasions
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-amber-50 mt-4 mb-6">
              {privateEvents.title}
            </h2>
            <div className="w-24 h-px bg-amber-600 mb-8" />
            <p className="text-amber-100/70 text-lg leading-relaxed mb-10">
              {privateEvents.description}
            </p>

            <Button
              onClick={scrollToContact}
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-5 rounded-none border border-amber-500 transition-all duration-500 hover:shadow-xl hover:shadow-amber-600/30 text-lg"
            >
              Plan Your Event
            </Button>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {eventTypes.map((event, index) => {
              const IconComponent = event.icon;
              return (
                <div
                  key={index}
                  className="group bg-stone-900/50 border border-amber-900/30 p-6 text-center hover:border-amber-600/50 hover:bg-stone-900/80 transition-all duration-500"
                >
                  <IconComponent className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-amber-100/80 text-sm tracking-wide">{event.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
