import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { restaurantInfo, hours } from '../data/mock';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Reservation request submitted! We\'ll contact you shortly.');
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        guests: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-stone-900 relative">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm tracking-[0.3em] uppercase font-light">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif text-amber-50 mt-4 mb-6">Contact & Reservations</h2>
          <div className="w-24 h-px bg-amber-600 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-10">
            {/* Location */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-amber-100 font-medium text-lg mb-2">Location</h3>
                <p className="text-amber-100/70">{restaurantInfo.address}</p>
                <p className="text-amber-500 text-sm mt-2">Steps from Times Square, Broadway & Hudson Yards</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-amber-100 font-medium text-lg mb-2">Reservations</h3>
                <a href={`tel:${restaurantInfo.phone}`} className="text-amber-100/70 hover:text-amber-400 transition-colors text-lg">
                  {restaurantInfo.phone}
                </a>
                <p className="text-amber-500 text-sm mt-2">Call for same-day reservations</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-amber-100 font-medium text-lg mb-2">Email</h3>
                <a href={`mailto:${restaurantInfo.email}`} className="text-amber-100/70 hover:text-amber-400 transition-colors">
                  {restaurantInfo.email}
                </a>
                <p className="text-amber-500 text-sm mt-2">For events & catering inquiries</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-600/20 border border-amber-600/40 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-amber-100 font-medium text-lg mb-4">Hours of Operation</h3>
                <div className="space-y-2">
                  {hours.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm max-w-xs">
                      <span className="text-amber-100/70">{item.day}</span>
                      <span className="text-amber-100">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="bg-stone-950/50 border border-amber-900/30 p-8 md:p-10">
            <h3 className="text-2xl font-serif text-amber-100 mb-2">Request a Reservation</h3>
            <p className="text-amber-100/60 text-sm mb-8">Fill out the form and we'll confirm your booking</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-amber-100/80 text-sm mb-2 block">Name *</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="bg-stone-900 border-amber-900/40 text-amber-100 placeholder:text-amber-100/40 focus:border-amber-600 rounded-none h-12"
                  />
                </div>
                <div>
                  <label className="text-amber-100/80 text-sm mb-2 block">Email *</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="bg-stone-900 border-amber-900/40 text-amber-100 placeholder:text-amber-100/40 focus:border-amber-600 rounded-none h-12"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-amber-100/80 text-sm mb-2 block">Phone</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 555-5555"
                    className="bg-stone-900 border-amber-900/40 text-amber-100 placeholder:text-amber-100/40 focus:border-amber-600 rounded-none h-12"
                  />
                </div>
                <div>
                  <label className="text-amber-100/80 text-sm mb-2 block">Preferred Date</label>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="bg-stone-900 border-amber-900/40 text-amber-100 focus:border-amber-600 rounded-none h-12"
                  />
                </div>
              </div>

              <div>
                <label className="text-amber-100/80 text-sm mb-2 block">Number of Guests</label>
                <Input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  max="50"
                  placeholder="2"
                  className="bg-stone-900 border-amber-900/40 text-amber-100 placeholder:text-amber-100/40 focus:border-amber-600 rounded-none h-12"
                />
              </div>

              <div>
                <label className="text-amber-100/80 text-sm mb-2 block">Special Requests</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any dietary requirements, special occasions, or preferences..."
                  rows={4}
                  className="bg-stone-900 border-amber-900/40 text-amber-100 placeholder:text-amber-100/40 focus:border-amber-600 rounded-none resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`w-full py-6 rounded-none border transition-all duration-500 text-lg flex items-center justify-center gap-2 ${
                  isSubmitted
                    ? 'bg-green-600 border-green-500 text-white'
                    : 'bg-amber-600 hover:bg-amber-700 border-amber-500 text-white hover:shadow-xl hover:shadow-amber-600/30'
                }`}
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Submitting...</span>
                ) : isSubmitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Request Submitted!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Request Reservation</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
