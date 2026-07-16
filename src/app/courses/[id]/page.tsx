import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/portfolioData";
import { ArrowLeft, Clock, Layers, Calendar, Check, BookOpen, ShieldCheck, HelpCircle } from "lucide-react";

// For static parameters generation
export async function generateStaticParams() {
  return courses.map((c) => ({
    id: c.id,
  }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  if (!course) {
    notFound();
  }

  // Schedule placeholders
  const schedules = [
    { zone: "India Batch 🇮🇳", timing: "Saturdays & Sundays, 10:00 AM - 11:30 AM IST" },
    { zone: "United States Batch 🇺🇸", timing: "Fridays & Saturdays, 5:30 PM - 7:00 PM EST" }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link
        href="/courses"
        className="inline-flex items-center text-xs font-semibold text-brand-charcoal/60 dark:text-brand-charcoal-light/60 hover:text-brand-terracotta mb-8 transition-colors gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" /> Back to All Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Syllabus, Outcomes, Materials */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Header Description */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] bg-brand-terracotta text-white font-bold uppercase tracking-widest px-3 py-1 rounded-md">
                {course.level}
              </span>
              <span className="text-[10px] bg-brand-sage text-white font-bold uppercase tracking-widest px-3 py-1 rounded-md">
                {course.type}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white leading-tight">
              {course.title}
            </h1>
            <p className="text-sm md:text-base text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
              Below you will find the complete week-by-week syllabus breakout, class schedule details, required material lists, and learning objectives.
            </p>
          </div>

          {/* Outcomes Grid */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-sage rounded-full" /> What You Will Learn
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {course.outcomes.map((oc, index) => (
                <div key={index} className="flex items-start text-sm">
                  <Check className="w-5 h-5 text-brand-sage flex-shrink-0 mr-3 mt-0.5" />
                  <span className="text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
                    {oc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus Timeline */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-terracotta rounded-full" /> Week-by-Week Course Syllabus
            </h2>
            
            <div className="relative border-l border-brand-charcoal/10 dark:border-brand-charcoal-light/10 ml-3 space-y-8 pl-6">
              {course.syllabus.map((week, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline point */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand-terracotta border-4 border-brand-cream dark:border-brand-cream-dark" />
                  
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-brand-terracotta uppercase tracking-wider block">
                      Week {week.week}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">
                      {week.topic}
                    </h3>
                    <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
                      {week.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Materials checklist */}
          <div className="bg-brand-cream/40 dark:bg-brand-cream-dark/20 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-8">
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-gold rounded-full" /> Required Art Supplies
            </h2>
            <p className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/65 mb-6">
              Art requires the correct substrates and tools. Please acquire these supplies before your cohort's first scheduled class.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {course.materials.map((mat, index) => (
                <li key={index} className="flex items-center text-brand-charcoal/85 dark:text-brand-charcoal-light/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta mr-3 flex-shrink-0" />
                  {mat}
                </li>
              ))}
            </ul>
          </div>

          {/* Syllabus FAQ */}
          {course.faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-6 bg-brand-charcoal rounded-full" /> Course FAQs
              </h2>
              <div className="space-y-4 divide-y divide-brand-charcoal/10 dark:divide-brand-charcoal-light/10">
                {course.faqs.map((faq, idx) => (
                  <div key={idx} className={`pt-4 ${idx === 0 ? "pt-0" : ""}`}>
                    <h4 className="font-semibold text-sm text-brand-charcoal dark:text-white flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-brand-terracotta flex-shrink-0 mt-0.5" />
                      {faq.q}
                    </h4>
                    <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/70 pl-6 mt-1.5 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Sticky details, schedule, pricing CTA */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          
          {/* Card main */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 md:p-8 shadow-md space-y-6">
            
            {/* Meta values */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs py-2 border-b border-brand-charcoal/5 dark:border-brand-charcoal-light/5">
                <span className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-terracotta" /> Duration
                </span>
                <span className="font-bold text-brand-charcoal dark:text-white">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-2 border-b border-brand-charcoal/5 dark:border-brand-charcoal-light/5">
                <span className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-brand-terracotta" /> Skill Level
                </span>
                <span className="font-bold text-brand-charcoal dark:text-white">{course.level}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-2 border-b border-brand-charcoal/5 dark:border-brand-charcoal-light/5">
                <span className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-terracotta" /> Sessions
                </span>
                <span className="font-bold text-brand-charcoal dark:text-white">{course.sessions} Classes</span>
              </div>
              {course.certificate && (
                <div className="flex items-center justify-between text-xs py-2 border-b border-brand-charcoal/5 dark:border-brand-charcoal-light/5">
                  <span className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-brand-terracotta" /> Certificate
                  </span>
                  <span className="font-bold text-brand-sage">Authorized</span>
                </div>
              )}
            </div>

            {/* Direct CTA */}
            <div className="space-y-3 pt-2">
              <Link
                href={`/registration?course=${course.id}`}
                className="w-full py-4 bg-brand-terracotta hover:bg-brand-terracotta-hover text-white text-sm font-semibold rounded-full shadow-md text-center block transition-colors"
              >
                Register for this Course
              </Link>
              <span className="text-[10px] text-brand-charcoal/45 dark:text-brand-charcoal-light/45 text-center block">
                Country-specific pricing applied during registration billing.
              </span>
            </div>

          </div>

          {/* Schedule card */}
          <div className="bg-brand-cream/30 dark:bg-brand-cream-dark/30 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 space-y-4">
            <h3 className="font-serif text-base font-bold text-brand-charcoal dark:text-white flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-brand-sage" /> Class Schedules
            </h3>
            <div className="space-y-4">
              {schedules.map((sch, i) => (
                <div key={i} className="text-xs">
                  <span className="font-bold text-brand-charcoal dark:text-white block">
                    {sch.zone}
                  </span>
                  <span className="text-brand-charcoal/70 dark:text-brand-charcoal-light/75 block mt-0.5">
                    {sch.timing}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
