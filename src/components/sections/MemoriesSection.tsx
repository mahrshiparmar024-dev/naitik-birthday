"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { memoriesData, MemoryItem } from "@/data/memories";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export const MemoriesSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeLightboxMemory, setActiveLightboxMemory] = useState<MemoryItem | null>(null);

  const currentMemory = memoriesData[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % memoriesData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + memoriesData.length) % memoriesData.length);
  };

  // Keyboard navigation for Lightbox & Slider
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxMemory) {
        if (e.key === "Escape") setActiveLightboxMemory(null);
        if (e.key === "ArrowRight") {
          const nextIdx = (memoriesData.findIndex((m) => m.id === activeLightboxMemory.id) + 1) % memoriesData.length;
          setActiveLightboxMemory(memoriesData[nextIdx]);
        }
        if (e.key === "ArrowLeft") {
          const prevIdx = (memoriesData.findIndex((m) => m.id === activeLightboxMemory.id) - 1 + memoriesData.length) % memoriesData.length;
          setActiveLightboxMemory(memoriesData[prevIdx]);
        }
      } else {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxMemory, currentIndex]);

  return (
    <section id="chapter-memories" className="w-full bg-[#0A0A0A] text-[#F2F0EB] py-24 sm:py-36">
      {/* Chapter Title Header */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-3"
        >
          <span className="text-[11px] tracking-[0.25em] text-[#C99A5B] font-mono uppercase">
            02 / MEMORIES
          </span>
          <h2 className="font-serif-custom text-4xl sm:text-6xl font-normal text-[#F2F0EB]">
            Some things are easier to remember when you can still see them.
          </h2>
          <p className="text-sm text-[#A6A29B] font-light max-w-lg mx-auto">
            An unpolished visual archive of four years. Use arrows or swipe to navigate through the timeline.
          </p>
        </motion.div>
      </div>

      {/* Main Interactive Memory Slider */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12">
        <div className="relative bg-[#121212] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
          {/* Main Slide Image */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-black flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentMemory.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5 }}
                src={currentMemory.src}
                alt={currentMemory.title}
                className="w-full h-full object-contain cursor-pointer"
                onClick={() => setActiveLightboxMemory(currentMemory)}
              />
            </AnimatePresence>

            {/* Slider Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
              title="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
              title="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Expand Lightbox Button */}
            <button
              onClick={() => setActiveLightboxMemory(currentMemory)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
              title="Expand Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Slide Caption Info Bar */}
          <div className="p-6 bg-[#121212] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3 text-xs font-mono text-[#C99A5B] uppercase">
                <span>{currentMemory.category}</span>
                <span>•</span>
                <span>{currentMemory.year}</span>
              </div>
              <h3 className="font-serif-custom text-2xl text-white font-normal">
                {currentMemory.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A6A29B] font-light">
                {currentMemory.caption}
              </p>
            </div>

            <div className="text-xs font-mono text-neutral-500 shrink-0">
              {(currentIndex + 1).toString().padStart(2, "0")} / {memoriesData.length.toString().padStart(2, "0")}
            </div>
          </div>
        </div>

        {/* Thumbnail Navigation Strip */}
        <div className="flex items-center gap-3 overflow-x-auto py-6 no-scrollbar">
          {memoriesData.map((mem, idx) => (
            <button
              key={mem.id}
              onClick={() => setCurrentIndex(idx)}
              className={`relative w-20 sm:w-24 aspect-[4/3] rounded overflow-hidden border shrink-0 transition-all cursor-pointer ${
                currentIndex === idx
                  ? "border-[#C99A5B] scale-105 opacity-100 shadow-lg"
                  : "border-white/10 opacity-50 hover:opacity-80"
              }`}
            >
              <img src={mem.src} alt={mem.title} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 text-[#F2F0EB]"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center z-10">
              <div className="text-xs font-mono text-[#A6A29B] tracking-wider uppercase">
                {activeLightboxMemory.category} ({activeLightboxMemory.year})
              </div>
              <button
                onClick={() => setActiveLightboxMemory(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Content View */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <button
                onClick={() => {
                  const prevIdx = (memoriesData.findIndex((m) => m.id === activeLightboxMemory.id) - 1 + memoriesData.length) % memoriesData.length;
                  setActiveLightboxMemory(memoriesData[prevIdx]);
                }}
                className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-black/50 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={activeLightboxMemory.id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={activeLightboxMemory.src}
                alt={activeLightboxMemory.title}
                className="max-h-[80vh] max-w-full object-contain rounded shadow-2xl"
              />

              <button
                onClick={() => {
                  const nextIdx = (memoriesData.findIndex((m) => m.id === activeLightboxMemory.id) + 1) % memoriesData.length;
                  setActiveLightboxMemory(memoriesData[nextIdx]);
                }}
                className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-black/50 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            <div className="max-w-2xl mx-auto text-center space-y-1 z-10 pb-4">
              <h3 className="font-serif-custom text-2xl text-white font-normal">
                {activeLightboxMemory.title}
              </h3>
              <p className="text-sm text-[#A6A29B] font-light leading-relaxed">
                {activeLightboxMemory.caption}
              </p>
              <div className="text-[10px] font-mono text-[#68645F] pt-2">
                Use ← → keys or click arrows to navigate • ESC to close
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
