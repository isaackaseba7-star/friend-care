import { motion } from 'motion/react';
import { Calendar, Phone, Star, Clock, CheckCircle } from 'lucide-react';
import React, { useState } from 'react';

export default function HeroSection() {
  const [formValid, setFormValid] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormValid(true);
    setTimeout(() => setFormValid(false), 3000);
  };

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=2000"
          alt="Modern friendcare hospital building exterior"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
        {/* Mobile secondary gradient for readability */}
        <div className="absolute inset-0 bg-white/60 md:hidden"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light text-primary font-medium text-sm">
              <span className="flex h-2 w-2 shrink-0 rounded-full bg-primary opacity-75 animate-pulse"></span>
              24/7 Premium Care in Lusaka
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Quality Healthcare You Can <span className="text-primary">Trust</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed">
              Compassionate medical services with a professional team dedicated to your wellbeing. Experience the highest standard of care in a modern, welcoming environment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#booking"
                className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-hover shadow-lg shadow-primary/30 transition-all hover:-translate-y-1"
              >
                Book Appointment
              </a>
              <a
                href="tel:+260975198888"
                className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all flex items-center gap-2"
              >
                <Phone size={20} className="text-primary" />
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-gray-200/60">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-yellow-400" : ""} />
                  ))}
                </div>
                <span className="font-semibold text-gray-900">4.5/5 <span className="text-gray-500 font-normal">(13 reviews)</span></span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 font-medium whitespace-nowrap">
                <Clock size={18} className="text-primary" />
                Open 24 Hours
              </div>
              <div className="flex items-center gap-2 text-gray-700 font-medium whitespace-nowrap">
                <CheckCircle size={18} className="text-primary" />
                Expert Medical Team
              </div>
            </div>
          </motion.div>

          {/* Booking Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
            id="booking"
          >
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 p-6 md:p-8 border border-gray-100">
              <div className="mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="text-primary" size={24} />
                  Request Appointment
                </h3>
                <p className="text-sm text-gray-500 mt-1">Fill out the form and we'll confirm shortly.</p>
              </div>

              {formValid ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 text-green-700 p-6 rounded-xl text-center space-y-3"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="text-green-600" size={28} />
                  </div>
                  <h4 className="font-bold text-lg">Request Sent!</h4>
                  <p className="text-sm">Our team will call you back on the provided number shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50"
                    />
                  </div>
                  <div>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 text-gray-700">
                      <option value="">Select Service Needed</option>
                      <option value="general">General Consultation</option>
                      <option value="maternity">Maternity Care</option>
                      <option value="lab">Laboratory Services</option>
                      <option value="emergency">Emergency Care</option>
                      <option value="other">Other Service</option>
                    </select>
                  </div>
                  <div>
                    <input 
                      type="date" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 text-gray-700"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Message or Symptoms (Optional)" 
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 resize-none"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-hover shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
