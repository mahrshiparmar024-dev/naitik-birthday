"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface EndingSectionProps {
  onReplay: () => void;
}

export const EndingSection: React.FC<EndingSectionProps> = ({ onReplay }) => {
  const [showBirthdayCard, setShowBirthdayCard] = useState(false);

  return (
    <section id="chapter-ending" className="w-full bg-[#0A0A0A] text-[#F2F0EB] min-h-screen flex flex-col justify-between py-24 sm:py-32 relative">
      {/* Chapter 05: TO BE CONTINUED Sequence */}
      {!showBirthdayCard ? (
        <div className="max-w-4xl mx-auto px-6 sm:px-12 my-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="space-y-6"
          >
            <span className="text-[11px] tracking-[0.3em] text-[#C99A5B] font-mono uppercase">
              05 / TO BE CONTINUED
            </span>

            {/* Year Fades */}
            <div className="flex items-center justify-center gap-6 sm:gap-12 text-2xl sm:text-4xl font-mono text-neutral-500">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                2022
              </motion.span>
              <span>→</span>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                2025
              </motion.span>
              <span>→</span>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 1 }}
                className="text-white font-bold"
              >
                2026
              </motion.span>
            </div>

            {/* Location Route */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-sm sm:text-base font-mono tracking-[0.2em] text-[#A6A29B] uppercase"
            >
              AHMEDABAD &nbsp; → &nbsp; CANADA
            </motion.div>

            {/* Emotional Climax Text */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1.6 }}
              className="font-serif-custom text-4xl sm:text-6xl text-[#F2F0EB] pt-8"
            >
              TO BE CONTINUED...
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 2.2 }}
              className="text-base sm:text-xl text-[#A6A29B] font-light max-w-lg mx-auto italic"
            >
              Because we've got a lot more stupid shit to do.
            </motion.p>
          </motion.div>

          {/* Reveal Final Birthday Card Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.8 }}
            className="pt-12"
          >
            <button
              onClick={() => setShowBirthdayCard(true)}
              className="group text-xs font-mono tracking-[0.25em] uppercase text-[#F2F0EB] hover:text-[#C99A5B] transition-colors cursor-pointer py-2 border-b border-[#C99A5B]/40 hover:border-[#C99A5B]"
            >
              FINAL CHAPTER (25.08.2026) →
            </button>
          </motion.div>
        </div>
      ) : (
        /* Chapter 06: FINAL BIRTHDAY SCREEN */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="max-w-4xl mx-auto px-6 sm:px-12 my-auto text-center space-y-10"
        >
          {/* Main Hero Photo Container */}
          <div className="relative max-w-lg mx-auto aspect-[4/3] rounded-lg overflow-hidden border border-white/10 shadow-2xl group">
            <img
              src="/assets/memories/photo10.jpeg"
              alt="Naitik Birthday"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <span className="text-[10px] font-mono text-[#C99A5B] tracking-[0.25em] uppercase">
                25 AUGUST 2026
              </span>
            </div>
          </div>

          <div className="space-y-4 max-w-xl mx-auto">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#68645F] uppercase">
              06 / 06
            </span>
            <h1 className="font-serif-custom text-4xl sm:text-6xl text-[#F2F0EB] font-normal tracking-tight">
              HAPPY BIRTHDAY, BHAI
            </h1>
            <p className="text-sm sm:text-base text-[#A6A29B] font-light leading-relaxed">
              Same idiots. Different countries.<br />
              See you in the next chapter.
            </p>
          </div>

          {/* Replay Button */}
          <div className="pt-6">
            <button
              onClick={onReplay}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181818] border border-white/10 hover:border-white/30 text-xs font-mono tracking-[0.2em] text-[#F2F0EB] hover:text-[#C99A5B] transition-all cursor-pointer shadow-lg hover:scale-105"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              REPLAY FROM 2022
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
};
