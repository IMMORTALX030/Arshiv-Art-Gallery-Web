"use client";

import React, { useState, useMemo } from "react";
import { galleryItems, GalleryItem } from "@/data/portfolioData";
import { Search, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ArtworkGallery({ limit }: { limit?: number }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "All",
    "Pencil Sketch",
    "Watercolor",
    "Acrylic",
    "Oil Painting",
    "Charcoal",
    "Pastels",
    "Mandala",
    "Portrait",
    "Landscape",
    "Mixed Media",
    "Student Work"
  ];

  // Filter and search logic
  const filteredItems = useMemo(() => {
    let items = galleryItems;

    if (selectedCategory !== "All") {
      items = items.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.medium.toLowerCase().includes(query) ||
          item.artist.toLowerCase().includes(query)
      );
    }

    return limit ? items.slice(0, limit) : items;
  }, [selectedCategory, searchQuery, limit]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  // Divide items into 3 columns for Masonry layout
  const masonryColumns = useMemo(() => {
    const cols: GalleryItem[][] = [[], [], []];
    filteredItems.forEach((item, index) => {
      cols[index % 3].push(item);
    });
    return cols;
  }, [filteredItems]);

  const activeArtwork = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Filters and Search Bar (Skip on limited previews if needed) */}
      {!limit && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
          {/* Scrollable Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-terracotta text-white shadow-sm"
                    : "bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal/70 dark:text-brand-charcoal-light/75 hover:bg-brand-cream dark:hover:bg-brand-cream-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gallery..."
              className="w-full text-xs bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:border-brand-terracotta transition-all"
            />
            <Search className="absolute right-3.5 top-3 w-4 h-4 text-brand-charcoal/40 dark:text-brand-charcoal-light/40" />
          </div>
        </div>
      )}

      {/* Masonry Layout */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-brand-paper-dark rounded-3xl border border-brand-charcoal/5">
          <p className="text-brand-charcoal/60 dark:text-brand-charcoal-light/60">
            No artworks found matching your selection. Try clearing filters or search term.
          </p>
        </div>
      ) : (
        <div className="masonry-grid flex gap-4">
          {/* 3 Column layouts mapped from memoized split */}
          {masonryColumns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex-1 flex flex-col gap-4">
              {colItems.map((item) => {
                // Find global index in filtered list for lightbox reference
                const globalIdx = filteredItems.findIndex((fi) => fi.id === item.id);
                return (
                  <motion.div
                    layoutId={`gallery-item-${item.id}`}
                    key={item.id}
                    className="relative rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 bg-brand-paper dark:bg-brand-paper-dark border border-brand-charcoal/5 cursor-pointer"
                    onClick={() => openLightbox(globalIdx)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto object-cover transform group-hover:scale-103 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-brand-charcoal/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 text-white">
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 duration-500 delay-75">
                        <Maximize2 className="w-4 h-4 text-white" />
                      </div>
                      
                      <span className="text-[10px] bg-brand-terracotta uppercase tracking-widest px-2 py-0.5 rounded-md w-max font-bold mb-2">
                        {item.category}
                      </span>
                      <h4 className="font-serif text-base font-bold tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-white/80 italic mt-0.5">
                        {item.medium}
                      </p>
                      <p className="text-[10px] text-brand-gold font-semibold mt-1">
                        By {item.artist}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 select-none"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
              title="Close gallery"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Button */}
            {filteredItems.length > 1 && (
              <button
                onClick={prevImage}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer transition-all"
                title="Previous artwork"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Content Container */}
            <div
              className="max-w-4xl w-full flex flex-col md:flex-row bg-brand-paper dark:bg-brand-paper-dark rounded-3xl overflow-hidden shadow-2xl relative border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Frame */}
              <div className="md:flex-1 bg-black flex items-center justify-center relative aspect-square md:aspect-auto md:h-[600px]">
                <img
                  src={activeArtwork.image}
                  alt={activeArtwork.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Information Panel */}
              <div className="md:w-80 p-8 flex flex-col justify-between bg-white dark:bg-brand-paper-dark border-t md:border-t-0 md:border-l border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] bg-brand-terracotta text-white font-bold uppercase tracking-widest px-2.5 py-1 rounded-md inline-block">
                      {activeArtwork.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-brand-charcoal dark:text-white mt-2 leading-snug">
                      {activeArtwork.title}
                    </h3>
                    <p className="text-xs text-brand-charcoal/50 dark:text-brand-charcoal-light/50 italic mt-0.5">
                      {activeArtwork.medium}
                    </p>
                  </div>

                  <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed">
                    {activeArtwork.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-brand-charcoal/10 dark:border-brand-charcoal-light/10">
                  <span className="text-xs text-brand-charcoal/50 dark:text-brand-charcoal-light/50 block">Artist</span>
                  <span className="font-serif text-base font-bold text-brand-charcoal dark:text-white">
                    {activeArtwork.artist}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Button */}
            {filteredItems.length > 1 && (
              <button
                onClick={nextImage}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer transition-all"
                title="Next artwork"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
