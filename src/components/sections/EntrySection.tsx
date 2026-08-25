"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAudio } from "../AudioContext";

interface EntrySectionProps {
  onEnter: () => void;
}

export const EntrySection: React.FC<EntrySectionProps> = ({ onEnter }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { togglePlay, isPlaying } = useAudio();

  const handleEnterClick = () => {
    if (!isPlaying) {
      togglePlay();
    }
    onEnter();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="min-h-screen w-full bg-[#0A0A0A] flex flex-col items-center justify-center relative px-6 z-20 text-[#F2F0EB]"
    >
      <div className="flex flex-col items-center text-center max-w-md mx-auto space-y-6">
        {/* Recipient Tag */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[11px] tracking-[0.22em] uppercase text-[#A6A29B] font-mono"
        >
          FOR NAITIK
        </motion.span>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs tracking-[0.18em] text-[#68645F] font-mono"
        >
          25.08.2026
        </motion.div>

        {/* Core Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-serif-custom text-3xl sm:text-4xl leading-relaxed text-[#F2F0EB] py-4"
        >
          A small archive of four years of bullshit.
        </motion.h1>

        {/* Enter Text Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pt-6"
        >
          <button
            onClick={handleEnterClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative flex flex-col items-center cursor-pointer focus:outline-none py-2"
          >
            <span className="text-[12px] tracking-[0.25em] uppercase font-mono font-medium text-[#F2F0EB] transition-colors duration-300 group-hover:text-[#C99A5B]">
              {isHovered ? "OPEN ARCHIVE" : "ENTER"}
            </span>
            <span
              className={`h-[1px] bg-[#C99A5B] transition-all duration-300 mt-2 ${
                isHovered ? "w-24" : "w-12"
              }`}
            />
          </button>
        </motion.div>
      </div>

      {/* Subtle Bottom Ambient Metadata */}
      <div className="absolute bottom-8 text-[10px] tracking-[0.2em] text-[#68645F] uppercase font-mono">
        FOUR YEARS PRESERVED • 2022–2026
      </div>
    </motion.section>
  );
};
