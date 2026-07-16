"use client";

import React from "react";
import { useCountry } from "@/context/CountryContext";
import { pricingPlans } from "@/data/portfolioData";
import { Check, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PricingPlans() {
  const { country, setCountry } = useCountry();

  const formatPrice = (price: number) => {
    if (country === "IN") {
      return `₹${price.toLocaleString("en-IN")}`;
    }
    return `$${price}`;
  };

  const comparisonFeatures = [
    { name: "Live Online Classes", hobbyist: "1 per week", studio: "2 per week", portfolio: "3 + Unlimited Studios" },
    { name: "Video Library Access", hobbyist: "Standard", studio: "Advanced & Recordings", portfolio: "Full Vault + Lifetime" },
    { name: "1-on-1 Mentor Critiques", hobbyist: "No", studio: "Monthly (15 mins)", portfolio: "Weekly (30 mins)" },
    { name: "Certificates", hobbyist: "Digital only", studio: "Printed & Framed", portfolio: "Printed & Letter of Rec" },
    { name: "Exhibitions & Shows", hobbyist: "No", studio: "Annual Student Show", portfolio: "Solo Showcase Assistance" },
    { name: "Portfolio Website Setup", hobbyist: "No", studio: "No", portfolio: "Included (Next.js/Vercel)" },
    { name: "Admission Guidance", hobbyist: "No", studio: "No", portfolio: "NID/NIFT/RISD Mock Jury Panels" },
    { name: "Community Access", hobbyist: "Yes", studio: "Yes", portfolio: "Yes (Alumni Network)" }
  ];

  return (
    <section className="py-20 bg-brand-cream/50 dark:bg-brand-cream-dark/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
            Invest in Your Creative Journey
          </h2>
          <p className="text-base text-brand-charcoal/70 dark:text-brand-charcoal-light/70">
            Choose a plan that fits your schedule and artistic goals. All plans feature structured technical instruction and personalized reviews.
          </p>

          {/* Pricing Toggle Override */}
          <div className="mt-8 inline-flex items-center bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 p-1.5 rounded-full shadow-sm">
            <button
              onClick={() => setCountry("IN")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center ${
                country === "IN"
                  ? "bg-brand-terracotta text-white shadow-md"
                  : "text-brand-charcoal/70 dark:text-brand-charcoal-light/70 hover:text-brand-charcoal dark:hover:text-white"
              }`}
            >
              🇮🇳 India (INR Pricing)
            </button>
            <button
              onClick={() => setCountry("US")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center ${
                country === "US"
                  ? "bg-brand-terracotta text-white shadow-md"
                  : "text-brand-charcoal/70 dark:text-brand-charcoal-light/70 hover:text-brand-charcoal dark:hover:text-white"
              }`}
            >
              🇺🇸 United States (USD Pricing)
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
          {pricingPlans.map((plan) => {
            const price = country === "IN" ? plan.priceINR : plan.priceUSD;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 border transition-all duration-300 hover:shadow-xl ${
                  plan.recommended
                    ? "bg-white dark:bg-brand-paper-dark border-brand-terracotta shadow-md scale-102 lg:-translate-y-2 z-10"
                    : "bg-brand-paper dark:bg-brand-paper-dark/60 border-brand-charcoal/10 dark:border-brand-charcoal-light/10"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-brand-terracotta text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" /> Recommended
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 mt-1">
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-brand-terracotta">
                      {formatPrice(price)}
                    </span>
                    <span className="text-sm text-brand-charcoal/60 dark:text-brand-charcoal-light/60 ml-2">
                      /{plan.period}
                    </span>
                  </div>

                  <div className="h-[1px] bg-brand-charcoal/10 dark:bg-brand-charcoal-light/10" />

                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-brand-sage flex-shrink-0 mt-1 mr-2.5" />
                        <span className="text-brand-charcoal/80 dark:text-brand-charcoal-light/80">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={`/registration?plan=${plan.id}`}
                    className={`w-full py-3.5 px-6 rounded-full font-semibold text-center flex items-center justify-center gap-2 transition-all ${
                      plan.recommended
                        ? "bg-brand-terracotta hover:bg-brand-terracotta-hover text-white shadow-md hover:shadow-lg"
                        : "bg-brand-charcoal/5 dark:bg-brand-charcoal-light/10 hover:bg-brand-charcoal/10 dark:hover:bg-brand-charcoal-light/20 text-brand-charcoal dark:text-brand-charcoal-light"
                    }`}
                  >
                    {plan.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 shadow-sm glass">
          <div className="p-6 bg-brand-charcoal/[0.02] dark:bg-white/[0.02] border-b border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
            <h3 className="font-serif text-xl font-semibold text-brand-charcoal dark:text-white">
              Plan Comparison Table
            </h3>
            <p className="text-xs text-brand-charcoal/60 dark:text-brand-charcoal-light/60 mt-1">
              Analyze structural differences across subscription models.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-charcoal/[0.04] dark:bg-white/[0.04] text-xs uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-charcoal-light/70 border-b border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
                  <th className="py-4 px-6 font-semibold">Features</th>
                  <th className="py-4 px-6 font-semibold">Creative Hobbyist</th>
                  <th className="py-4 px-6 font-semibold">Studio Member</th>
                  <th className="py-4 px-6 font-semibold">Portfolio Master</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 dark:divide-brand-charcoal-light/10 text-sm text-brand-charcoal dark:text-brand-charcoal-light">
                {comparisonFeatures.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-brand-charcoal/[0.01] dark:hover:bg-white/[0.01] transition-colors"
                  >
                    <td className="py-4.5 px-6 font-medium text-brand-charcoal/90 dark:text-white">
                      {row.name}
                    </td>
                    <td className="py-4.5 px-6 text-brand-charcoal/75 dark:text-brand-charcoal-light/75">
                      {row.hobbyist}
                    </td>
                    <td className="py-4.5 px-6 text-brand-charcoal/90 dark:text-white font-medium">
                      {row.studio}
                    </td>
                    <td className="py-4.5 px-6 text-brand-charcoal/75 dark:text-brand-charcoal-light/75">
                      {row.portfolio}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
