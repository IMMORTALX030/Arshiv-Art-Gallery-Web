"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { courses, Course } from "@/data/portfolioData";
import { useCountry } from "@/context/CountryContext";
import { Clock, Layers, Calendar, ChevronRight, Check } from "lucide-react";

export default function CourseCatalog() {
  const { country } = useCountry();
  const [levelFilter, setLevelFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];
  const formats = ["All", "Live Online", "Recorded Session", "In-Studio"];

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchLevel = levelFilter === "All" || course.level === levelFilter;
      const matchType = typeFilter === "All" || course.type.includes(typeFilter) || (typeFilter === "Recorded Session" && course.type.includes("Recorded"));
      return matchLevel && matchType;
    });
  }, [levelFilter, typeFilter]);

  const formatPrice = (course: Course) => {
    const price = country === "IN" ? course.basePriceINR : course.basePriceUSD;
    if (country === "IN") {
      return `₹${price.toLocaleString("en-IN")}`;
    }
    return `$${price}`;
  };

  return (
    <div className="space-y-8">
      {/* Filtering Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
        
        {/* Skill Level Filters */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-brand-charcoal/60 dark:text-brand-charcoal-light/60 font-semibold block">
            Filter by Skill Level
          </span>
          <div className="flex flex-wrap gap-2">
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  levelFilter === lvl
                    ? "bg-brand-terracotta text-white shadow-sm"
                    : "bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal/70 dark:text-brand-charcoal-light/75 hover:bg-brand-cream"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Class Format Filters */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-brand-charcoal/60 dark:text-brand-charcoal-light/60 font-semibold block">
            Filter by Format
          </span>
          <div className="flex flex-wrap gap-2">
            {formats.map((fmt) => (
              <button
                key={fmt}
                onClick={() => setTypeFilter(fmt)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  typeFilter === fmt
                    ? "bg-brand-terracotta text-white shadow-sm"
                    : "bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal/70 dark:text-brand-charcoal-light/75 hover:bg-brand-cream"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-brand-paper-dark rounded-3xl border border-brand-charcoal/5">
          <p className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60">
            No courses found matching your criteria. Try adjusting filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Header Image */}
              <div className="relative h-48 bg-brand-cream overflow-hidden">
                <img
                  src={course.heroImage}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-brand-charcoal/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md font-bold">
                  {course.type}
                </span>
                {course.certificate && (
                  <span className="absolute top-4 right-4 bg-brand-sage text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md font-bold shadow-sm">
                    Cert. Included
                  </span>
                )}
              </div>

              {/* Course Info */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white leading-snug">
                    {course.title}
                  </h3>

                  {/* Badges details */}
                  <div className="flex flex-wrap gap-y-2 gap-x-4 my-4 text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60">
                    <div className="flex items-center">
                      <Clock className="w-3.5 h-3.5 text-brand-terracotta mr-1.5" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Layers className="w-3.5 h-3.5 text-brand-terracotta mr-1.5" />
                      <span>{course.level}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 text-brand-terracotta mr-1.5" />
                      <span>{course.sessions} Sessions</span>
                    </div>
                  </div>

                  {/* Outcomes Preview */}
                  <div className="space-y-1.5 my-4">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-charcoal/40 dark:text-brand-charcoal-light/45">
                      Key Outcomes
                    </span>
                    <ul className="space-y-1">
                      {course.outcomes.slice(0, 2).map((oc, idx) => (
                        <li key={idx} className="flex items-start text-xs text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
                          <Check className="w-3.5 h-3.5 text-brand-sage flex-shrink-0 mr-1.5 mt-0.5" />
                          <span className="truncate">{oc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="pt-4 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10 flex items-center justify-between mt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-brand-charcoal/40 dark:text-brand-charcoal-light/45 font-bold">
                      Full Course Fee
                    </span>
                    <span className="text-xl font-serif font-bold text-brand-terracotta">
                      {formatPrice(course)}
                    </span>
                  </div>
                  <Link
                    href={`/courses/${course.id}`}
                    className="p-2.5 rounded-full bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 text-brand-charcoal dark:text-brand-charcoal-light hover:bg-brand-terracotta hover:text-white transition-colors"
                    title="View syllabus details"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
