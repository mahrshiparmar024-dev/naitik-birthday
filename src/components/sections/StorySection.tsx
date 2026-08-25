"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { storyData } from "@/data/story";

export const StorySection: React.FC = () => {
  const bgPhotos = [
    "/assets/memories/photo4.jpeg",
    "/assets/memories/photo5.jpg",
    "/assets/memories/photo6.jpeg",
    "/assets/memories/photo7.jpeg",
  ];

  const [activeBgIndex, setActiveBgIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const storyEl = document.getElementById("chapter-story");
      if (!storyEl) return;

      const rect = storyEl.getBoundingClientRect();
      const totalHeight = storyEl.offsetHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / (totalHeight - window.innerHeight));

      if (progress < 0.25) setActiveBgIndex(0);
      else if (progress < 0.5) setActiveBgIndex(1);
      else if (progress < 0.75) setActiveBgIndex(2);
      else setActiveBgIndex(3);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="chapter-story" className="w-full bg-[#0A0A0A] text-[#F2F0EB] py-24 sm:py-36 relative overflow-hidden">
      {/* Dynamic Background Image Carousel Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="sticky top-0 w-full h-screen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={bgPhotos[activeBgIndex]}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.35, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img
                src={bgPhotos[activeBgIndex]}
                alt="Story Background"
                className="w-full h-full object-cover filter grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]" />
              <div className="absolute inset-0 bg-[#0A0A0A]/50 backdrop-blur-[2px]" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Chapter Title Banner */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 mb-24 sm:mb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <span className="text-[11px] tracking-[0.3em] text-[#C99A5B] font-mono uppercase">
            01 / OUR STORY
          </span>
          <h2 className="font-serif-custom text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#F2F0EB]">
            How two idiots accidentally became brothers.
          </h2>
          <p className="text-sm sm:text-base text-[#A6A29B] max-w-xl mx-auto font-light leading-relaxed">
            The letter. Four years of LJ University, canteen drops, 9 days in Himachal, Porbandar dam sunsets, and daily calls to Kitchener.
          </p>
        </motion.div>
      </div>

      {/* Story Timeline Text Scenes (Clean overlay, no inline images) */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-12 space-y-36 sm:space-y-48">
        {storyData.map((scene, idx) => (
          <div key={scene.id} className="text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-3 text-xs font-mono tracking-[0.2em] text-[#C99A5B] uppercase"
            >
              <span>{scene.year}</span>
              <span>•</span>
              <span>{scene.location}</span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif-custom text-3xl sm:text-5xl text-[#F2F0EB] font-normal leading-snug"
            >
              {scene.title}
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-4 text-base sm:text-xl text-[#F2F0EB]/90 font-light leading-relaxed max-w-2xl mx-auto"
            >
              {scene.lines.map((line, lIdx) => (
                <p key={lIdx} className={line.startsWith('"') || line.startsWith('“') ? "font-serif-custom text-2xl sm:text-3xl text-[#C99A5B] italic py-2" : ""}>
                  {line}
                </p>
              ))}
            </motion.div>

            {scene.accentText && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pt-4 text-[10px] tracking-[0.3em] font-mono text-[#68645F] uppercase"
              >
                {scene.accentText}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
