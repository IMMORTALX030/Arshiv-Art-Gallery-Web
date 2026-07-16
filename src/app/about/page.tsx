import React from "react";
import { biography } from "@/data/portfolioData";
import { Award, GraduationCap, MapPin, Sparkles, ShieldCheck, Compass, Eye } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-12 space-y-24">
      {/* Bio Summary Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Biography Portrait Image Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-brand-terracotta/5 rounded-3xl transform rotate-2 group-hover:rotate-0 transition-transform duration-300 pointer-events-none" />
            <div className="relative border border-brand-charcoal/10 rounded-3xl overflow-hidden aspect-[4/5] shadow-md bg-brand-cream">
              <img
                src={biography.portrait}
                alt={biography.name}
                className="w-full h-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-brand-charcoal/80 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-brand-terracotta" /> South Kolkata Studio
              </div>
            </div>
          </div>

          {/* Right: Bio details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-terracotta" /> Meet the Educator
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white leading-tight">
                {biography.name}
              </h1>
              <p className="text-sm font-semibold text-brand-sage uppercase tracking-wider">
                {biography.role}
              </p>
            </div>
            
            <p className="text-sm md:text-base text-brand-charcoal/80 dark:text-brand-charcoal-light/80 leading-relaxed font-serif italic border-l-2 border-brand-terracotta/40 pl-4">
              "{biography.tagline}"
            </p>

            <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
              {biography.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
              {/* Mission */}
              <div className="space-y-2 bg-white dark:bg-brand-paper-dark border border-brand-charcoal/5 dark:border-brand-charcoal-light/5 p-5 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-brand-terracotta/10 text-brand-terracotta flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-sm text-brand-charcoal dark:text-white">Our Mission</h3>
                <p className="text-xs text-brand-charcoal/75 dark:text-brand-charcoal-light/75 leading-relaxed">
                  {biography.mission}
                </p>
              </div>

              {/* Vision */}
              <div className="space-y-2 bg-white dark:bg-brand-paper-dark border border-brand-charcoal/5 dark:border-brand-charcoal-light/5 p-5 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-sm text-brand-charcoal dark:text-white">Our Vision</h3>
                <p className="text-xs text-brand-charcoal/75 dark:text-brand-charcoal-light/75 leading-relaxed">
                  {biography.vision}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="bg-brand-cream/50 dark:bg-brand-cream-dark/30 py-20 border-y border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
              Timeline
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
              My Artistic Journey & Milestones
            </h2>
            <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
              A chronology of academic degrees, solo debuts, studio operations, and global cohort expansions.
            </p>
          </div>

          <div className="relative border-l border-brand-charcoal/10 dark:border-brand-charcoal-light/10 max-w-3xl mx-auto pl-6 space-y-10">
            {biography.timeline.map((event, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand-terracotta border-4 border-brand-cream dark:border-brand-cream-dark" />
                
                <div className="space-y-1">
                  <span className="text-xs font-bold text-brand-terracotta uppercase tracking-wider block">
                    {event.year}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
                    {event.title}
                  </h3>
                  <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications, Exhibitions, and Awards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Qualifications */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 p-8 rounded-3xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-brand-terracotta/10 text-brand-terracotta flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
              Qualifications & Credentials
            </h3>
            <ul className="space-y-3 text-xs">
              {biography.qualifications.map((q, idx) => (
                <li key={idx} className="flex items-start text-brand-charcoal/80 dark:text-brand-charcoal-light/80 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta mr-2.5 mt-1.5 flex-shrink-0" />
                  {q}
                </li>
              ))}
            </ul>
          </div>

          {/* Awards */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 p-8 rounded-3xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-brand-sage/10 text-brand-sage flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
              Awards & Recognition
            </h3>
            <ul className="space-y-3 text-xs">
              {biography.awards.map((a, idx) => (
                <li key={idx} className="flex items-start text-brand-charcoal/80 dark:text-brand-charcoal-light/80 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-sage mr-2.5 mt-1.5 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Exhibitions */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 p-8 rounded-3xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
              Exhibitions & Features
            </h3>
            <ul className="space-y-3 text-xs">
              {biography.exhibitions.map((e, idx) => (
                <li key={idx} className="flex items-start text-brand-charcoal/80 dark:text-brand-charcoal-light/80 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-2.5 mt-1.5 flex-shrink-0" />
                  {e}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Creative Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Methodology
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            Our 4-Step Creative Process
          </h2>
          <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            We follow a structured framework to build visual seeing, drawing shapes, medium mastery, and supportive critiques.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {biography.creativeProcess.map((step, idx) => (
            <div
              key={idx}
              className="bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 shadow-sm flex flex-col items-start gap-4 relative overflow-hidden"
            >
              <span className="absolute right-4 top-2 text-6xl font-bold font-serif text-brand-terracotta/5 dark:text-brand-terracotta/10 select-none">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white relative z-10">
                {step.step.split(". ")[1]}
              </h3>
              <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed relative z-10">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
