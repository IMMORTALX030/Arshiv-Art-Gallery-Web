"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2, Globe } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
          Contact Us
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
          Connect with Our Studio
        </h1>
        <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed">
          Have questions about courses, schedules, or materials? Get in touch. Send us an email, drop a text on WhatsApp, or schedule a tour to visit our South Kolkata studio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Contact details & Map */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white">
              Studio Details
            </h3>

            <div className="space-y-4 text-xs">
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-brand-terracotta/10 text-brand-terracotta flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-brand-charcoal dark:text-white block">Studio Location</span>
                  <span className="text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed block mt-0.5">
                    Arshiv Art Gallery, Ballygunge Main Road, South Kolkata, West Bengal, India - 700019
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-brand-charcoal dark:text-white block">Email Enquiries</span>
                  <a href="mailto:info@arshivartgallery.com" className="text-brand-terracotta hover:underline block mt-0.5">
                    info@arshivartgallery.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-brand-charcoal dark:text-white block">WhatsApp Message</span>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-brand-terracotta hover:underline block mt-0.5">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-brand-charcoal dark:text-white block">Studio Hours</span>
                  <span className="text-brand-charcoal/70 dark:text-brand-charcoal-light/75 block mt-0.5">
                    Tues - Fri: 1:00 PM - 7:00 PM IST
                  </span>
                  <span className="text-brand-charcoal/70 dark:text-brand-charcoal-light/75 block">
                    Sat - Sun: 9:00 AM - 6:00 PM IST
                  </span>
                  <span className="text-brand-charcoal/50 dark:text-brand-charcoal-light/50 block font-semibold">
                    (Closed on Mondays)
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Embedded Google Maps Placeholder */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl overflow-hidden shadow-sm h-64 relative group">
            {/* Visual map placeholder */}
            <div className="absolute inset-0 bg-brand-cream/50 flex flex-col items-center justify-center p-6 text-center text-xs space-y-3">
              <Globe className="w-8 h-8 text-brand-charcoal/30" />
              <div>
                <span className="font-serif font-bold text-brand-charcoal block">Ballygunge, Kolkata Map View</span>
                <span className="text-brand-charcoal/60 leading-normal block mt-1">
                  Click below to open exact location driving directions on Google Maps.
                </span>
              </div>
              <a
                href="https://maps.google.com/?q=Ballygunge+Kolkata"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-charcoal hover:bg-brand-charcoal-dark text-white px-5 py-2.5 rounded-full font-semibold transition-colors"
              >
                Open Google Maps
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Contact form */}
        <div className="lg:col-span-7 bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white">
              Send a Message
            </h3>
            <p className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 mt-1">
              Have specific course timing preferences? Leave a note and we will write back promptly.
            </p>
          </div>

          {submitted ? (
            <div className="bg-brand-sage-light border border-brand-sage/30 text-brand-sage-dark dark:bg-brand-sage-dark/30 dark:text-brand-sage-light p-6 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-brand-sage mx-auto" />
              <h4 className="font-serif text-lg font-bold">Message Submitted!</h4>
              <p className="text-xs leading-relaxed">
                Thank you for contacting Arshiv Art Gallery. Rachna or one of our admissions advisors will email you back within 12 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kabir Sen"
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. name@email.com"
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Trial Batch Booking, Custom Commissions"
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Message Text</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Type your message here..."
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-terracotta hover:bg-brand-terracotta-hover text-white font-semibold py-3.5 rounded-full shadow-md transition-colors text-center block"
              >
                Send Message
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
