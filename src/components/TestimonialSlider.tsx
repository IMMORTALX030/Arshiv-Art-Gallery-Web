"use client";

import React, { useState } from "react";
import { testimonials } from "@/data/portfolioData";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // 0 to 100 for before/after slider

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setSliderPos(50); // Reset slider positioning
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setSliderPos(50); // Reset slider positioning
  };

  const current = testimonials[activeIndex];

  // Helper for tracking before/after slider movement
  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    if ("targetTouches" in e) {
      clientX = e.targetTouches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    const position = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="py-20 bg-brand-cream/40 dark:bg-brand-cream-dark/20 transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            What Our Students & Parents Say
          </h2>
          <p className="text-base text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            Read inspiring feedback from artists of all age categories and check their progress.
          </p>
        </div>

        {/* Testimonial Container */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8 md:p-12 shadow-md relative">
            
            {/* Left Column: Review Text & Details */}
            <div className="lg:col-span-7 flex flex-col justify-between min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="space-y-6 flex flex-col justify-between h-full flex-grow"
                >
                  <div>
                    <Quote className="w-12 h-12 text-brand-terracotta/20 dark:text-brand-terracotta/35 mb-4" />
                    
                    {/* Star Ratings */}
                    <div className="flex space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < current.rating
                              ? "text-brand-gold fill-brand-gold"
                              : "text-brand-charcoal/10 dark:text-brand-charcoal-light/10"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-base md:text-lg font-serif italic text-brand-charcoal/90 dark:text-brand-charcoal-light/95 leading-relaxed">
                      &ldquo;{current.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-6 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
                    <h4 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
                      {current.name}
                    </h4>
                    <div className="flex items-center text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 mt-1 gap-2">
                      <span>{current.role}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta/50" />
                      <span>{current.country}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Interactive Before/After Visual Slider */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              {current.beforeAfter ? (
                <div className="space-y-4 w-full">
                  <span className="text-xs uppercase tracking-widest text-brand-charcoal/60 dark:text-brand-charcoal-light/60 font-semibold block text-center">
                    Drag Slider to Compare Progress
                  </span>
                  
                  <div
                    className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md select-none cursor-ew-resize border border-brand-charcoal/10"
                    onMouseMove={handleSliderMove}
                    onTouchMove={handleSliderMove}
                  >
                    {/* After Image (Full width background) */}
                    <img
                      src={current.beforeAfter.after}
                      alt="Student Artwork After"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />

                    {/* Before Image (Positioned absolutely, clipped horizontally) */}
                    <div
                      className="absolute inset-0 h-full overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      {/* Maintain aspect ratio by settings absolute width matching container */}
                      <img
                        src={current.beforeAfter.before}
                        alt="Student Artwork Before"
                        className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
                        style={{ width: "100%", height: "100%" }}
                      />
                    </div>

                    {/* Divider Line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-md flex items-center justify-center z-10"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-brand-terracotta border-2 border-white flex items-center justify-center shadow-lg text-white text-[10px] font-bold">
                        ↔
                      </div>
                    </div>

                    {/* Annotations */}
                    <span className="absolute bottom-3 left-3 bg-brand-charcoal/70 text-white text-[10px] font-bold px-2 py-1 rounded-md z-20">
                      Before
                    </span>
                    <span className="absolute bottom-3 right-3 bg-brand-terracotta/90 text-white text-[10px] font-bold px-2 py-1 rounded-md z-20">
                      After
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-brand-cream-dark/10 shadow-lg bg-brand-cream/80 dark:bg-brand-cream-dark/50 flex items-center justify-center text-brand-charcoal/20">
                  <Quote className="w-16 h-16 opacity-30" />
                </div>
              )}
            </div>

          </div>

          {/* Slider Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3.5 rounded-full bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light hover:bg-brand-terracotta hover:text-white transition-all shadow-sm cursor-pointer"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3.5 rounded-full bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light hover:bg-brand-terracotta hover:text-white transition-all shadow-sm cursor-pointer"
              aria-label="Next story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
