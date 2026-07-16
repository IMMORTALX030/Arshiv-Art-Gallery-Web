"use client";

import React, { useState } from "react";
import { courses, pricingPlans } from "@/data/portfolioData";
import { FileText, CheckCircle2, AlertTriangle, ExternalLink, HelpCircle } from "lucide-react";

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",
    parentName: "",
    email: "",
    phone: "",
    country: "IN",
    age: "",
    course: "",
    plan: "",
    skillLevel: "Beginner",
    timing: "Weekend Morning",
    preference: "Online",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, this can submit either to a local API route or serialize to trigger Google Forms submit
  };

  const googleFormPlaceholderUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfD7qjA11d1kH6Gj7qA2C9U21K1A1b2c3d4e5f6g7h8i9j0kQ/viewform?embedded=true";

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
          Registration
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
          Enroll in Aura Art Cohorts
        </h1>
        <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
          Complete the Google Form below to register. If the form does not load, you can fill out our backup quick registration sheet or launch the form in a new browser tab.
        </p>
      </div>

      {/* Guide Card (GitHub-style Alert for the Developer/User) */}
      <div className="bg-brand-gold-light dark:bg-brand-paper-dark border-l-4 border-brand-gold rounded-r-2xl p-6 max-w-4xl mx-auto shadow-sm">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-brand-terracotta flex-shrink-0 mt-1" />
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-brand-charcoal dark:text-white text-base">
              Instructions: Connecting Your Google Form
            </h3>
            <p className="text-xs text-brand-charcoal/75 dark:text-brand-charcoal-light/75 leading-relaxed">
              To collect student registrations directly in your personal Google Sheets:
            </p>
            <ol className="list-decimal pl-4 text-xs text-brand-charcoal/80 dark:text-brand-charcoal-light/80 space-y-1.5">
              <li>Create a form on <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-terracotta hover:underline font-semibold">Google Forms</a> containing the matching fields: Name, Parent Name, Email, Phone, Country, Age, Course, Skill Level, Timing, and Preference.</li>
              <li>Click the <strong>Send</strong> button, select the link tab, copy the URL (or select the embed option `iframe src="..."` URL).</li>
              <li>Open [registration/page.tsx](file:///C:/Users/Shamit/.gemini/antigravity/scratch/art-studio-portfolio/src/app/registration/page.tsx#L25) and update the `googleFormPlaceholderUrl` constant string with your custom URL link.</li>
              <li>Inside your Google Form, click the <strong>Responses</strong> tab and click "Link to Sheets" to automatically push registrations to a live spreadsheet.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Main Dual Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Google Form Embed */}
        <div className="lg:col-span-7 bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-brand-charcoal/10 dark:border-brand-charcoal-light/10 pb-4">
            <h2 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-terracotta" /> Embedded Google Form
            </h2>
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-terracotta font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              Open in New Tab <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Iframe Frame container */}
          <div className="w-full aspect-[4/5] sm:h-[800px] border border-brand-charcoal/15 dark:border-brand-charcoal-light/15 rounded-2xl overflow-hidden bg-brand-cream/10">
            <iframe
              src={googleFormPlaceholderUrl}
              className="w-full h-full"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
            >
              Loading Google Form...
            </iframe>
          </div>
        </div>

        {/* Right: Direct Quick Registration (Alternative Option) */}
        <div className="lg:col-span-5 bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-brand-charcoal dark:text-white">
              Alternative Quick Register
            </h2>
            <p className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 mt-1">
              Prefer register directly via our site? Fill out this short request and we will contact you.
            </p>
          </div>

          {submitted ? (
            <div className="bg-brand-sage-light border border-brand-sage/30 text-brand-sage-dark dark:bg-brand-sage-dark/30 dark:text-brand-sage-light p-6 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-brand-sage mx-auto" />
              <h3 className="font-serif text-lg font-bold">Registration Sent!</h3>
              <p className="text-xs leading-relaxed">
                Thank you for applying. We will reach out to you via email and WhatsApp within 24 hours to finalize your cohort scheduling.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Student's name"
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Parent Name (if minor)</label>
                <input
                  type="text"
                  placeholder="Guardian's name (optional)"
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="With country code"
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Country</label>
                  <select
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  >
                    <option value="IN">India (🇮🇳)</option>
                    <option value="US">United States (🇺🇸)</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Student Age</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 14"
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Select Course</label>
                <select
                  required
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                >
                  <option value="">-- Choose Course --</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Current Skill level</label>
                  <select
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.skillLevel}
                    onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                  >
                    <option value="Beginner">Beginner (No prior work)</option>
                    <option value="Intermediate">Intermediate (Basic line work)</option>
                    <option value="Advanced">Advanced (Observational work)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Online or Offline</label>
                  <select
                    className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                    value={formData.preference}
                    onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                  >
                    <option value="Online">Live Online (Global)</option>
                    <option value="Offline">Offline Studio (Kolkata)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brand-charcoal dark:text-brand-charcoal-light">Additional Message</label>
                <textarea
                  rows={3}
                  placeholder="List any prior painting experience or schedule requirements..."
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-terracotta hover:bg-brand-terracotta-hover text-white font-semibold py-3.5 rounded-full shadow-md transition-colors text-center block"
              >
                Submit Backup Registration
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
