import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs leading-relaxed text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
      <h1 className="font-serif text-3xl font-bold text-brand-charcoal dark:text-white mb-6">
        Privacy Policy
      </h1>
      <p className="text-sm font-semibold">Last Updated: July 16, 2026</p>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">1. Information We Collect</h2>
        <p>
          We collect information directly from you when you register for classes, subscribe to our newsletter, or submit contact requests. This includes your name, parent or guardian name (if applicable), email address, phone number, age, country, and information about your current art skills.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">2. How We Use Your Information</h2>
        <p>
          We use this data to process course enrollments, send class reminders, schedule consultation requests, deliver bi-weekly art tips emails, and customize class pricing packages for your country of residence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">3. Information Security</h2>
        <p>
          Your registration responses are processed securely via Google Forms and Google Sheets, and email subscriptions are stored in secure mailing system servers. We do not sell, rent, or trade your personal information with external marketers.
        </p>
      </section>
    </div>
  );
}
