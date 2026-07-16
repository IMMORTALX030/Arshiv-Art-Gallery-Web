"use client";

import React, { useState } from "react";
import { MessageSquare, Video, Calendar, CheckCircle2, ExternalLink } from "lucide-react";

export default function ConsultationScheduler() {
  const [successMessage, setSuccessMessage] = useState("");

  const handleBooking = (channel: string) => {
    setSuccessMessage(`Redirecting to our scheduled ${channel} booking portal...`);
    setTimeout(() => {
      setSuccessMessage("");
    }, 4000);
  };

  const bookingOptions = [
    {
      id: "whatsapp",
      title: "Chat via WhatsApp",
      description: "Instantly chat with Rachna to ask quick questions or coordinate timings.",
      icon: MessageSquare,
      ctaText: "Chat on WhatsApp",
      href: "https://wa.me/919876543210?text=Hi%20Rachna!%20I%20would%20like%20to%20book%20a%20free%20art%20consultation%20for%20my%20child/myself.",
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/15",
    },
    {
      id: "calendly",
      title: "Schedule via Calendly",
      description: "Pick a date and 15-minute slot directly from our booking calendar.",
      icon: Calendar,
      ctaText: "Open Calendar Bookings",
      href: "https://calendly.com/arshivartgallery",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 hover:bg-blue-500/15",
    },
    {
      id: "meet",
      title: "Google Meet Consultation",
      description: "Arrange a live face-to-face video consultation to discuss drawing goals.",
      icon: Video,
      ctaText: "Request Meet Invite",
      href: "mailto:info@arshivartgallery.com?subject=Request%20Google%20Meet%20Art%20Consultation&body=Hi%20Arshiv%20Gallery%20team,%20I'd%20like%20to%20request%20a%2015-minute%20Google%20Meet%20session%20to%20select%20the%20right%20art%20course.%20My%20name%20is...",
      color: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20 hover:bg-red-500/15",
    },
  ];

  return (
    <section className="py-20 bg-brand-paper dark:bg-brand-paper-dark transition-colors duration-300 relative overflow-hidden">
      {/* Decorative watercolor blotch background */}
      <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2 w-96 h-96 bg-brand-terracotta/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 transform -translate-y-1/2 w-96 h-96 bg-brand-sage/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Book a consultation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            Unsure Where to Start?
          </h2>
          <p className="text-base text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            Book a complimentary 15-minute consultation. We will discuss your current skill level, explore art mediums, and help you select the ideal course batch.
          </p>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="max-w-md mx-auto mb-8 bg-brand-sage-light border border-brand-sage/30 text-brand-sage-dark dark:bg-brand-sage-dark/30 dark:text-brand-sage-light p-4 rounded-full flex items-center justify-center gap-2 shadow-sm animate-bounce text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-brand-sage" />
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bookingOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.id}
                className="bg-brand-cream/30 dark:bg-brand-cream-dark/30 rounded-3xl p-8 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-6 ${opt.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white mb-2">
                    {opt.title}
                  </h3>
                  <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed mb-6">
                    {opt.description}
                  </p>
                </div>

                <a
                  href={opt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleBooking(opt.title)}
                  className={`w-full py-3.5 px-6 rounded-full font-semibold text-center flex items-center justify-center gap-2 transition-all border border-brand-charcoal/10 hover:border-brand-terracotta bg-white dark:bg-brand-paper-dark dark:border-brand-charcoal-light/10 hover:bg-brand-terracotta hover:text-white text-brand-charcoal dark:text-brand-charcoal-light`}
                >
                  {opt.ctaText}
                  <ExternalLink className="w-4 h-4 opacity-70" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Studio Walk-in */}
        <div className="mt-16 bg-brand-cream/50 dark:bg-brand-cream-dark/20 border border-brand-charcoal/5 dark:border-brand-charcoal-light/5 rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2">
            <h4 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
              Visiting Kolkata? Drop by our Studio!
            </h4>
            <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/70 max-w-xl">
              We conduct offline weekend classes and exhibitions at our physical art gallery. Schedule a studio tour to see students painting live and explore our physical works.
            </p>
          </div>
          <a
            href="/contact"
            className="flex-shrink-0 bg-brand-charcoal hover:bg-brand-charcoal-dark text-white dark:bg-brand-charcoal-light dark:text-brand-charcoal dark:hover:bg-white px-6 py-3.5 rounded-full text-xs font-bold tracking-wide transition-all shadow-sm"
          >
            Find Studio Location
          </a>
        </div>
      </div>
    </section>
  );
}
