"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { useCountry } from "@/context/CountryContext";
import { Sun, Moon, Menu, X, Globe, Sparkles } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { country, setCountry } = useCountry();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track page scroll to toggle sticky styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [pathname, mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
    { name: "Courses", href: "/courses" },
    { name: "About Me", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full bg-brand-terracotta flex items-center justify-center text-white shadow-md transform group-hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-charcoal dark:text-brand-charcoal-light">
                Aura
              </span>
              <span className="text-xs block tracking-widest text-brand-sage uppercase font-semibold -mt-1">
                Art Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-brand-terracotta font-semibold"
                      : "text-brand-charcoal/80 dark:text-brand-charcoal-light/80 hover:text-brand-terracotta dark:hover:text-brand-terracotta"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-terracotta rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Settings & CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Country Selector */}
            <div className="flex items-center bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 rounded-full p-1 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
              <button
                onClick={() => setCountry("IN")}
                className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center transition-all ${
                  country === "IN"
                    ? "bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-white shadow-sm"
                    : "text-brand-charcoal/60 dark:text-brand-charcoal-light/60 hover:text-brand-charcoal dark:hover:text-brand-charcoal-light"
                }`}
                title="Switch to INR Pricing"
              >
                <span className="mr-1">🇮🇳</span> IN
              </button>
              <button
                onClick={() => setCountry("US")}
                className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center transition-all ${
                  country === "US"
                    ? "bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-white shadow-sm"
                    : "text-brand-charcoal/60 dark:text-brand-charcoal-light/60 hover:text-brand-charcoal dark:hover:text-brand-charcoal-light"
                }`}
                title="Switch to USD Pricing"
              >
                <span className="mr-1">🇺🇸</span> US
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-brand-charcoal/5 dark:hover:bg-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5 text-brand-charcoal" />
              ) : (
                <Sun className="w-5 h-5 text-brand-gold" />
              )}
            </button>

            {/* Book Consultation Button */}
            <Link
              href="/registration"
              className="bg-brand-terracotta hover:bg-brand-terracotta-hover text-white px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Register Now
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Quick Country Switcher for Mobile */}
            <button
              onClick={() => setCountry(country === "IN" ? "US" : "IN")}
              className="p-2 rounded-full bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light text-sm"
              title="Toggle country"
            >
              {country === "IN" ? "🇮🇳 IN" : "🇺🇸 US"}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-brand-gold" />}
            </button>

            {/* Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10 py-4 px-6 absolute top-full left-0 w-full animate-in slide-in-from-top-5 duration-200">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium py-1 transition-colors ${
                    isActive
                      ? "text-brand-terracotta font-semibold"
                      : "text-brand-charcoal dark:text-brand-charcoal-light"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <div className="h-[1px] bg-brand-charcoal/10 dark:bg-brand-charcoal-light/10 my-2" />
            
            {/* CTA */}
            <Link
              href="/registration"
              className="bg-brand-terracotta hover:bg-brand-terracotta-hover text-white text-center py-3 rounded-full text-base font-semibold transition-colors"
            >
              Register Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
