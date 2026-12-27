"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Image from "next/image";
import { CATEGORIES, GALLERY_IMAGES, type Category } from "../data/images";

export default function ImageGallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isDark, setIsDark] = useState(true);
  const touchStartX = useRef<number | null>(null);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // Filter images by category and search term
  const filteredImages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GALLERY_IMAGES.filter((img) => {
      const matchesCategory =
        activeCategory === "All" || img.category === activeCategory;
      const matchesSearch =
        !q ||
        img.title.toLowerCase().includes(q) ||
        img.photographer.toLowerCase().includes(q) ||
        img.location.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showNext, showPrev]);

  // Touch swipe handlers for mobile lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const activeImage =
    selectedIndex !== null ? filteredImages[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Glassmorphic Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-950/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Lumina <span className="text-indigo-500">Gallery</span>
            </h1>

            {/* Mobile Theme Toggle */}
            <button
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle dark mode"
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 sm:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </div>

          <div className="flex flex-1 items-center gap-3 sm:max-w-md sm:justify-end">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, photographer..."
              className="w-full rounded-full border border-slate-200 bg-slate-100/80 px-4 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900"
            />
            <button
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle dark mode"
              className="hidden rounded-full border border-slate-200 bg-white px-3 py-2 text-sm transition hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25"
                      : "bg-slate-200/70 text-slate-700 hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {filteredImages.length}{" "}
            {filteredImages.length === 1 ? "photo" : "photos"}
          </span>
        </div>

        {/* Responsive Gallery Grid */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredImages.map((img, index) => (
              <div
                key={img.id}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-\[4/3\] cursor-pointer overflow-hidden rounded-2xl bg-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900"
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  unoptimized
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-slate-950/85 via-slate-950/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                    <span className="mb-1 inline-block rounded-full bg-indigo-500/80 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                      {img.category}
                    </span>
                    <h2 className="text-lg font-semibold text-white">
                      {img.title}
                    </h2>
                    <p className="text-xs text-slate-300">
                      by {img.photographer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-slate-500 dark:text-slate-400">
            No images match your current filter or search.
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {activeImage && selectedIndex !== null && (
        <div
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-sm"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
          >
            ✕
          </button>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-xl text-white transition hover:bg-white/25 sm:left-6"
          >
            ‹
          </button>

          {/* Active Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] max-w-5xl flex-col items-center"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.title}
              width={1600}
              height={1200}
              unoptimized
              className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <h3 className="text-lg font-semibold">{activeImage.title}</h3>
              <p className="text-sm text-slate-300">
                {activeImage.photographer} · {activeImage.location} (
                {selectedIndex + 1} / {filteredImages.length})
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-xl text-white transition hover:bg-white/25 sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}