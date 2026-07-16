"use client";

import React, { useState } from "react";
import Link from "next/link";
import { faqList, courses, galleryItems } from "@/data/portfolioData";
import TestimonialSlider from "@/components/TestimonialSlider";
import PricingPlans from "@/components/PricingPlans";
import ConsultationScheduler from "@/components/ConsultationScheduler";
import { Sparkles, ArrowRight, Award, Video, CheckCircle2, ChevronDown, BookOpen, Layers, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const whyChooseUs = [
    {
      title: "Classical Foundations",
      desc: "We teach observational drawing, light physics, and color chemistry before shifting to subjective style creation.",
      icon: Award
    },
    {
      title: "Dual-Cam Interactive Streams",
      desc: "Our online setup features one camera on the educator's face and a high-definition stream directly over the drafting board.",
      icon: Video
    },
    {
      title: "Structured Curriculum",
      desc: "No random painting sessions. Every cohort has a clear, written, week-by-week syllabus to track skills graduation.",
      icon: CheckCircle2
    },
    {
      title: "Individual Mentorship Panels",
      desc: "Weekly reviews, 1-on-1 critiques, and mock admission boards to ensure you reach your target skill sets.",
      icon: Sparkles
    }
  ];

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative pt-12 md:pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Watercolor blotches backgrounds */}
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-brand-terracotta/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-brand-sage/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-terracotta/10 text-brand-terracotta text-xs font-bold uppercase tracking-widest rounded-full">
              <Sparkles className="w-4 h-4 fill-current" /> Arshiv Art Gallery
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-brand-charcoal dark:text-white leading-tight tracking-tight">
              Unlocking the <span className="brushstroke-underline text-brand-terracotta">Artist</span> Inside Every Student.
            </h1>
            
            <p className="text-sm sm:text-base text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed max-w-xl">
              Discover classical drawing principles, master fluid washes in watercolors, and design an admission portfolio under the guidance of fine art educator <strong>Rachna Rathi</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/registration"
                className="bg-brand-terracotta hover:bg-brand-terracotta-hover text-white text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full text-center shadow-md hover:shadow-lg transition-all"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/courses"
                className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light hover:bg-brand-cream dark:hover:bg-brand-cream-dark text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full text-center shadow-sm transition-all flex items-center justify-center gap-2"
              >
                Explore Courses <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mini Stats counters */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10 max-w-md">
              <div>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-brand-terracotta block">2,500+</span>
                <span className="text-[10px] text-brand-charcoal/50 dark:text-brand-charcoal-light/50 font-bold uppercase tracking-wider block">Students Taught</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-brand-sage block">15+</span>
                <span className="text-[10px] text-brand-charcoal/50 dark:text-brand-charcoal-light/50 font-bold uppercase tracking-wider block">Years Teaching</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-brand-gold block">92%</span>
                <span className="text-[10px] text-brand-charcoal/50 dark:text-brand-charcoal-light/50 font-bold uppercase tracking-wider block">College Admits</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image Stack */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="absolute inset-0 bg-brand-sage/5 rounded-3xl transform -rotate-3 pointer-events-none" />
            <div className="relative border-8 border-white dark:border-brand-paper-dark rounded-3xl overflow-hidden aspect-[4/5] w-full max-w-sm shadow-2xl bg-brand-paper">
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800"
                alt="Arshiv Art Gallery"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-brand-charcoal/80 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold" /> Monsoon Reflections
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Why Choose My Classes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            A Rigorous & Inspiring Art Academics
          </h2>
          <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed">
            We reject the idea of simple unstructured hobby classes. Our curriculum is tailored to bridge the gap between initial sketches and professional canvases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-brand-terracotta/10 text-brand-terracotta flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Artwork Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
              Featured Work
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white">
              Glimpses from the Studio
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs font-bold text-brand-terracotta uppercase tracking-widest flex items-center gap-1.5 hover:underline"
          >
            Explore Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 border border-brand-charcoal/5 bg-brand-paper cursor-pointer aspect-square"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-brand-charcoal/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] bg-brand-terracotta uppercase tracking-widest px-2.5 py-0.5 rounded-md w-max font-bold mb-2">
                  {item.category}
                </span>
                <h4 className="font-serif text-base font-bold">{item.title}</h4>
                <p className="text-[11px] text-white/80 italic">{item.medium}</p>
                <p className="text-[10px] text-brand-gold font-semibold">By {item.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Popular Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
              Popular Cohorts
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white">
              Enrollments Open for Autumn Batches
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-xs font-bold text-brand-terracotta uppercase tracking-widest flex items-center gap-1.5 hover:underline"
          >
            Browse All Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative h-44 bg-brand-cream overflow-hidden">
                <img
                  src={course.heroImage}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-brand-charcoal/80 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md font-bold">
                  {course.type}
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white leading-snug">
                    {course.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 my-3 text-[11px] text-brand-charcoal/60 dark:text-brand-charcoal-light/60">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                    <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5" /> {course.level}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10 flex items-center justify-between mt-4">
                  <span className="text-xs text-brand-charcoal/50 dark:text-brand-charcoal-light/50 font-bold uppercase">
                    Level: {course.level}
                  </span>
                  <Link
                    href={`/courses/${course.id}`}
                    className="text-xs font-bold text-brand-terracotta hover:underline flex items-center gap-1"
                  >
                    View Syllabus <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Testimonials Mounting */}
      <TestimonialSlider />

      {/* 6. Pricing Plans Mounting */}
      <PricingPlans />

      {/* 7. Book Consultation Mounting */}
      <ConsultationScheduler />

      {/* 8. Expandable FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            FAQ
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqList.map((faq, index) => {
            const isOpen = openFaqIdx === index;
            return (
              <div
                key={index}
                className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 flex items-center justify-between text-left font-serif font-bold text-sm sm:text-base text-brand-charcoal dark:text-white cursor-pointer hover:bg-brand-cream/20"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-terracotta transition-transform duration-300 ${
                      isOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 pt-0 text-xs sm:text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed border-t border-brand-charcoal/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Pre-Footer Banner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-terracotta text-white rounded-3xl py-16 px-8 md:px-16 text-center space-y-6 shadow-xl relative overflow-hidden">
          {/* Subtle canvas background */}
          <div className="absolute inset-0 bg-repeat bg-center opacity-[0.04] canvas-texture pointer-events-none" />
          
          <span className="text-xs uppercase tracking-widest text-brand-gold-light font-bold block relative z-10">
            Admissions Open
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight max-w-2xl mx-auto relative z-10">
            Ready to Begin Your Creative Chapter?
          </h2>
          <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto relative z-10 leading-relaxed">
            Register now to lock in batch schedules. We limit cohorts to 8 students to preserve direct 1-on-1 critique times.
          </p>
          <div className="pt-4 relative z-10">
            <Link
              href="/registration"
              className="inline-block bg-white text-brand-terracotta hover:bg-brand-gold-light text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full shadow-md transition-colors"
            >
              Secure Your Seat Today
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
