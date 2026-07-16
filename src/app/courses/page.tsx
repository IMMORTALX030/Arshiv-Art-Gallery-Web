"use client";

import React, { useState } from "react";
import CourseCatalog from "@/components/CourseCatalog";
import { ageGroups } from "@/data/portfolioData";
import { CheckCircle2, Star, Sparkles, BookOpen } from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const activeGroup = ageGroups[activeGroupIdx];

  return (
    <div className="py-12 space-y-24">
      {/* Intro Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-brand-charcoal dark:bg-brand-paper-dark overflow-hidden py-16 px-8 md:px-16 text-white shadow-xl">
          {/* Background overlay textures */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(162,78,61,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-repeat bg-center opacity-[0.03] canvas-texture" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-brand-gold font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 fill-current" /> Structured Art Curriculum
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight">
              Master the Rules of Fine Art, So You Can Break Them Beautifully.
            </h1>
            <p className="text-sm md:text-base text-brand-charcoal-light/80 leading-relaxed">
              We offer structured, year-round curriculum batches in oil, watercolors, acrylics, and sketching. Whether you are an absolute beginner or drawing school aspirant, we have a cohort designed for you.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Age Group Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Target Cohorts
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            Curriculum Tailored to Every Age Group
          </h2>
          <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            Art education is not one-size-fits-all. We adapt our terminology, pacing, objectives, and mediums to suit the developmental stages of each student.
          </p>
        </div>

        {/* Cohort Tabs Toggle */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 mb-10">
          {ageGroups.map((group, idx) => (
            <button
              key={group.id}
              onClick={() => setActiveGroupIdx(idx)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold cursor-pointer transition-all flex items-center gap-2 ${
                activeGroupIdx === idx
                  ? "bg-brand-terracotta text-white shadow-md"
                  : "bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal/70 dark:text-brand-charcoal-light/80 hover:bg-brand-cream"
              }`}
            >
              <BookOpen className="w-4 h-4 opacity-75" />
              {group.title.split(" (")[0]}
            </button>
          ))}
        </div>

        {/* Active Cohort Showcase Card */}
        <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Info Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[10px] bg-brand-sage text-white font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {activeGroup.range}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-charcoal dark:text-white mt-3">
                {activeGroup.title}
              </h3>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-terracotta uppercase tracking-wider block">
                Teaching Approach
              </span>
              <p className="text-sm text-brand-charcoal/80 dark:text-brand-charcoal-light/85 leading-relaxed">
                {activeGroup.approach}
              </p>
            </div>

            {/* Checklists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-brand-charcoal/60 dark:text-brand-charcoal-light/60 uppercase tracking-wider block">
                  Curriculum Highlights
                </span>
                <ul className="space-y-2 text-xs">
                  {activeGroup.curriculum.map((item, idx) => (
                    <li key={idx} className="flex items-start text-brand-charcoal/85 dark:text-brand-charcoal-light/90">
                      <CheckCircle2 className="w-4 h-4 text-brand-sage flex-shrink-0 mr-2 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-brand-charcoal/60 dark:text-brand-charcoal-light/60 uppercase tracking-wider block">
                  Learning Objectives
                </span>
                <ul className="space-y-2 text-xs">
                  {activeGroup.objectives.map((item, idx) => (
                    <li key={idx} className="flex items-start text-brand-charcoal/85 dark:text-brand-charcoal-light/90">
                      <CheckCircle2 className="w-4 h-4 text-brand-terracotta flex-shrink-0 mr-2 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA to filter recommendations */}
            <div className="pt-4 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
              <span className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 block">Recommended Courses:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {activeGroup.recommendedCourses.map((rcId) => (
                  <Link
                    key={rcId}
                    href={`/courses/${rcId}`}
                    className="text-xs bg-brand-cream/50 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 hover:border-brand-terracotta px-3.5 py-1.5 rounded-lg text-brand-charcoal dark:text-brand-charcoal-light font-semibold hover:text-brand-terracotta"
                  >
                    View Recommended Syllabus →
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Cohort Image frame */}
          <div className="lg:col-span-5 h-[340px] rounded-2xl overflow-hidden shadow-md border border-brand-charcoal/5">
            <img
              src={activeGroup.exampleImage}
              alt={activeGroup.title}
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* Catalog Search & Grid Listing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Course Catalog
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            Explore Active Cohorts & Programs
          </h2>
          <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            Browse our course listings below. Filter by skill level or class format to locate your perfect cohort.
          </p>
        </div>

        <CourseCatalog />
      </section>
    </div>
  );
}
