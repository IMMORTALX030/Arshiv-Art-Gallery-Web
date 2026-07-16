import React from "react";

export default function RefundPolicyPage() {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs leading-relaxed text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
      <h1 className="font-serif text-3xl font-bold text-brand-charcoal dark:text-white mb-6">
        Refund Policy
      </h1>
      <p className="text-sm font-semibold">Last Updated: July 16, 2026</p>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">1. Month-to-Month Subscriptions</h2>
        <p>
           Hobbist, Studio Member, and Portfolio Master memberships can be cancelled at any time before the next billing cycle. No partial refunds are issued for mid-cycle cancellations, but you will retain full access until the end of the paid month.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">2. Structured Courses (8-24 Weeks)</h2>
        <p>
          For our structured, non-subscription programs, we offer a 100% satisfaction guarantee. If you decide the course timing or content is not matching your expectations, you can request a full refund by emailing our support team before the start of your cohort's second scheduled session. No refunds are possible after the second class has commenced.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white">3. Materials Purchases</h2>
        <p>
          We do not sell physical materials directly; supplies are purchased from external art retail sites. As such, any returns or replacements of drawing boards, canvas pads, or paints must be handled directly with those retailers.
        </p>
      </section>
    </div>
  );
}
