"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Mail, Phone, MapPin, Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribed(true);
    setEmail("");
    // In production, this would trigger an API call to a newsletter service like Mailchimp or ConvertKit
  };

  return (
    <footer className="bg-brand-charcoal text-brand-charcoal-light dark:bg-brand-charcoal-dark/95 border-t border-brand-charcoal-light/10 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Studio Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Aura
                </span>
                <span className="text-xs block tracking-widest text-brand-sage-light uppercase font-semibold -mt-1">
                  Art Studio
                </span>
              </div>
            </Link>
            <p className="text-sm text-brand-charcoal-light/80 leading-relaxed max-w-xs">
              A premium space dedicating to technical fine art training and creative self-discovery for kids, teens, and adults worldwide.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-terracotta hover:text-white flex items-center justify-center text-brand-charcoal-light/80 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-terracotta hover:text-white flex items-center justify-center text-brand-charcoal-light/80 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-terracotta hover:text-white flex items-center justify-center text-brand-charcoal-light/80 transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"></path>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4 tracking-wide relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-brand-terracotta pb-1">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-brand-charcoal-light/85">
              <li>
                <Link href="/gallery" className="hover:text-brand-terracotta transition-colors">
                  Art Gallery
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-brand-terracotta transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-terracotta transition-colors">
                  Artistic Journey
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-terracotta transition-colors">
                  Tips & Tutorials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-terracotta transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4 tracking-wide relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-brand-terracotta pb-1">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-brand-charcoal-light/85">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-terracotta flex-shrink-0 mt-0.5" />
                <span>South Kolkata Studio, Ballygunge, Kolkata, WB, India - 700019</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-terracotta flex-shrink-0" />
                <a href="mailto:info@auraartstudio.com" className="hover:text-brand-terracotta transition-colors">
                  info@auraartstudio.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-terracotta flex-shrink-0" />
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-brand-terracotta transition-colors">
                  +91 98765 43210 (WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4 tracking-wide relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-brand-terracotta pb-1">
              Art Tips Letter
            </h3>
            <p className="text-xs text-brand-charcoal-light/75 mb-4 leading-relaxed">
              Subscribe to get free art tutorials, class discounts, and invitations to virtual student exhibitions.
            </p>
            {subscribed ? (
              <div className="bg-brand-sage-dark/30 border border-brand-sage text-brand-sage-light text-xs rounded-lg p-3">
                🎉 Thank you! You have subscribed successfully.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email"
                    className="w-full text-xs bg-white/5 border border-white/10 text-white rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:border-brand-terracotta transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bg-brand-terracotta hover:bg-brand-terracotta-hover text-white rounded-full p-1.5 transition-colors"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                {error && <span className="text-red-400 text-xs block pl-1">{error}</span>}
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-brand-charcoal-light/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-brand-charcoal-light/60">
          <p>© {new Date().getFullYear()} Aura Art Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-brand-terracotta transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand-terracotta transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/refund" className="hover:text-brand-terracotta transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
