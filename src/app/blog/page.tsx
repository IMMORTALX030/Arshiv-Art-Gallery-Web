"use client";

import React, { useState } from "react";
import { Sparkles, Calendar, Clock, BookOpen, Search, Send } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Sketching" | "Watercolor" | "Oil Painting" | "Art Theory";
  date: string;
  readTime: string;
  image: string;
}

export default function BlogPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const categories = ["All", "Sketching", "Watercolor", "Oil Painting", "Art Theory"];

  const posts: BlogPost[] = [
    {
      id: "p1",
      title: "Mastering the Loomis Method: Head Drawing Demystified",
      excerpt: "Learn how to use simple spheres and plane division lines to construct accurate heads in any profile or angle.",
      content: "The Loomis Method, developed by illustrator Andrew Loomis, is the gold standard for drawing heads. It begins with a simple sphere representing the cranium...",
      category: "Sketching",
      date: "July 12, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600"
    },
    {
      id: "p2",
      title: "Demystifying Water-to-Pigment Ratios in Watercolor washes",
      excerpt: "Are your watercolor washes turning muddy or buckling paper? Master the tea, coffee, milk, and butter mixtures.",
      content: "Watercolor is a dance of moisture. Learning the four classic paint mixtures (Tea, Coffee, Milk, and Butter consistency) is the secret to controlling transparency...",
      category: "Watercolor",
      date: "June 28, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=600"
    },
    {
      id: "p3",
      title: "Fat-Over-Lean Guidelines: Why Oil Paintings Crack",
      excerpt: "Understand the basic chemical timeline of linseed oil and mineral solvent evaporation to ensure your paintings remain archival.",
      content: "The first rule of oil painting is 'Fat over Lean'. This means that each successive layer of paint must contain slightly more oil ('fat') than the layer beneath it...",
      category: "Oil Painting",
      date: "May 15, 2026",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600"
    },
    {
      id: "p4",
      title: "The Chiaroscuro Effect: Drama through Light & Shadow",
      excerpt: "Explore how Renaissance painters like Caravaggio and Rembrandt used extreme value contrasts to guide focus and emotion.",
      content: "Chiaroscuro, meaning 'light-dark' in Italian, is a technique utilizing strong contrasts between light and dark values, usually bold contrasts affecting a whole composition...",
      category: "Art Theory",
      date: "April 02, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600"
    }
  ];

  const filteredPosts = posts.filter((post) => selectedCat === "All" || post.category === selectedCat);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-2 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-brand-terracotta" /> Art Tips & Tutorials
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-charcoal dark:text-white mb-4">
          The Studio Journal
        </h1>
        <p className="text-sm text-brand-charcoal/70 dark:text-brand-charcoal-light/70 leading-relaxed">
          Deepen your technical knowledge with free essays on color chemistry, observational drawing methods, anatomy grids, and canvas preparation guidelines.
        </p>
      </div>

      {/* Main Dual Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Blog Grid */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Tabs Filter */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none max-w-full border-b border-brand-charcoal/5 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                  selectedCat === cat
                    ? "bg-brand-terracotta text-white shadow-sm"
                    : "bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 text-brand-charcoal/70 dark:text-brand-charcoal-light/80 hover:bg-brand-cream"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative h-44 bg-brand-cream">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-brand-charcoal/80 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md font-bold">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center text-[10px] text-brand-charcoal/50 dark:text-brand-charcoal-light/50 gap-4">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal dark:text-white leading-snug hover:text-brand-terracotta transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-brand-charcoal/70 dark:text-brand-charcoal-light/75 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <button className="text-xs font-semibold text-brand-terracotta hover:text-brand-terracotta-hover flex items-center mt-6 gap-1 group">
                    Read Full Article <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Right: Sidebar widgets */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
          
          {/* Newsletter Box */}
          <div className="bg-white dark:bg-brand-paper-dark border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 md:p-8 shadow-sm text-xs space-y-4">
            <div className="w-9 h-9 rounded-xl bg-brand-terracotta/10 text-brand-terracotta flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-base font-bold text-brand-charcoal dark:text-white leading-tight">
              Get Art Guides in Your Inbox
            </h3>
            <p className="text-brand-charcoal/60 dark:text-brand-charcoal-light/65 leading-relaxed">
              We send out a free bi-weekly PDF containing drawing grids, brush charts, and step-by-step landscape tutorials.
            </p>

            {subscribed ? (
              <div className="bg-brand-sage-light border border-brand-sage/30 text-brand-sage-dark dark:bg-brand-sage-dark/30 dark:text-brand-sage-light p-4 rounded-xl font-semibold text-center">
                🎉 Welcome to the Journal cohort!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="w-full bg-brand-cream/35 dark:bg-brand-cream-dark/50 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-xl p-3 focus:outline-none focus:border-brand-terracotta"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="w-full bg-brand-terracotta hover:bg-brand-terracotta-hover text-white font-semibold py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  Subscribe to Guides <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Social feed simulation */}
          <div className="bg-brand-cream/30 dark:bg-brand-cream-dark/30 border border-brand-charcoal/10 dark:border-brand-charcoal-light/10 rounded-3xl p-6 space-y-4">
            <h3 className="font-serif text-sm font-bold text-brand-charcoal dark:text-white">
              Instagram Showcase
            </h3>
            <p className="text-[11px] text-brand-charcoal/60 dark:text-brand-charcoal-light/65">
              Follow <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-brand-terracotta hover:underline font-bold">@auraartstudio</a> on Instagram for daily drawing breakdowns and reel tutorials.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-brand-cream dark:bg-brand-cream-dark border border-brand-charcoal/5 rounded-xl overflow-hidden">
                  <img
                    src={`/images/gallery/charcoal_portrait.jpg`}
                    alt="Instagram Post"
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-103 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
