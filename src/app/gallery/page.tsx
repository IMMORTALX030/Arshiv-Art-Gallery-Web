import React from "react";
import ArtworkGallery from "@/components/ArtworkGallery";
import { Sparkles } from "lucide-react";

export default function GalleryPage() {
  return (
    <div className="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-brand-terracotta" /> Art Gallery
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
          A Canvas of Expression & Technical Control
        </h1>
        <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed">
          Welcome to the exhibition gallery. Here we present a curated collection of fine art charcoal sketches, landscapes, watercolor washes, classical oils, and award-winning student submissions.
        </p>
      </div>

      {/* Mounting the Main Gallery */}
      <ArtworkGallery />
      
    </div>
  );
}
