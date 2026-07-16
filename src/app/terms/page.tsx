import React from "react";

export default function TermsAndConditionsPage() {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs leading-relaxed text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
      <h1 className="font-serif text-3xl font-bold text-brand-charcoal dark:text-white mb-6">
        Terms & Conditions
      </h1>
      <p className="text-sm font-semibold">Last Updated: July 16, 2026</p>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">1. Course Registration & Payments</h2>
        <p>
          By enrolling in our courses or membership subscriptions, you agree to pay the indicated course fees in your selected currency (INR or USD). Monthly memberships renew automatically until cancelled in the student dashboard.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">2. Class Attendance & Conduct</h2>
        <p>
          Students are expected to attend scheduled live classes on time. Appropriate, respectful conduct is required at all times during video feeds and community chat channels. Disruptive behavior may lead to removal from the cohort without refunds.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">3. Intellectual Property</h2>
        <p>
          All tutorial slides, video recordings, drawing guides, templates, and syllabi provided during classes remain the copyright of Aura Art Studio and Ananya Sen. They are for your personal study only and may not be distributed or sold.
        </p>
      </section>
    </div>
  );
}
