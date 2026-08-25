"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { destinationsData, Destination } from "@/data/destinations";
import { CircleDashed, Lock, ShieldAlert, X } from "lucide-react";

export const FutureSection: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <section id="chapter-future" className="w-full bg-[#0A0A0A] text-[#F2F0EB] py-24 sm:py-32">
      {/* Chapter Header */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-3"
        >
          <span className="text-[11px] tracking-[0.25em] text-[#7F9489] font-mono uppercase">
            04 / PLACES WE STILL HAVE TO GO
          </span>
          <h2 className="font-serif-custom text-4xl sm:text-6xl font-normal text-[#F2F0EB]">
            Dharamshala was only the beginning.
          </h2>
          <p className="text-sm text-[#A6A29B] font-light max-w-lg">
            An unfinished expedition log. The achievements we haven't unlocked yet.
          </p>

          {/* Progress Bar Metaphor */}
          <div className="pt-6 max-w-md space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-neutral-400 uppercase">
              <span>EXPEDITION PROGRESS</span>
              <span>01 / 05 COMPLETED</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden flex border border-white/5">
              <div className="h-full bg-[#7F9489] w-1/5" />
              <div className="h-full bg-neutral-800 w-4/5" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievement Cards Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinationsData.map((dest, idx) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            onClick={() => setSelectedDestination(dest)}
            className="group relative bg-[#121212] border border-white/10 hover:border-[#7F9489]/50 rounded-lg overflow-hidden flex flex-col justify-between cursor-pointer p-6 space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-lg min-h-[260px]"
          >
            {/* Background Image Accent */}
            <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent" />
            </div>

            {/* Top Badge */}
            <div className="relative z-10 flex justify-between items-center text-[10px] font-mono tracking-wider">
              <span className="text-[#7F9489] uppercase font-bold">{dest.achievementNum}</span>
              <span className="text-neutral-500">{dest.altitude}</span>
            </div>

            {/* Title & Status */}
            <div className="relative z-10 space-y-3">
              <h3 className="font-serif-custom text-2xl text-white font-normal group-hover:text-[#7F9489] transition-colors">
                {dest.name}
              </h3>
              <p className="text-xs text-[#A6A29B] line-clamp-2 font-light leading-relaxed">
                {dest.reason}
              </p>
            </div>

            {/* Status Pill */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono">
                {dest.status === "PENDING" && (
                  <>
                    <CircleDashed className="w-4 h-4 text-amber-400 animate-spin-slow" />
                    <span className="text-amber-400 font-semibold">○ PENDING</span>
                  </>
                )}
                {dest.status === "LOCKED" && (
                  <>
                    <Lock className="w-4 h-4 text-rose-400" />
                    <span className="text-rose-400 font-semibold">🔒 LOCKED</span>
                  </>
                )}
                {dest.status === "ABSURDLY PENDING" && (
                  <>
                    <ShieldAlert className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400 font-semibold">⚡ ABSURDLY PENDING</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Destination Detail Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-[#121212] border border-white/10 rounded-xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 text-[#F2F0EB]"
            >
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-full bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video w-full rounded-lg overflow-hidden border border-white/10">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-[#7F9489]">
                  <span>{selectedDestination.achievementNum}</span>
                  <span>•</span>
                  <span>{selectedDestination.location}</span>
                </div>
                <h3 className="font-serif-custom text-3xl sm:text-4xl text-white">
                  {selectedDestination.name}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
                  {selectedDestination.reason}
                </p>
                <blockquote className="font-serif-custom text-xl text-[#7F9489] italic border-l-2 border-[#7F9489] pl-4 py-1">
                  "{selectedDestination.quote}"
                </blockquote>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono">
                <div>
                  <span className="text-neutral-500">ALTITUDE: </span>
                  <span className="text-white font-bold">{selectedDestination.altitude}</span>
                </div>
                <div>
                  <span className="text-neutral-500">STATUS: </span>
                  <span className="text-[#7F9489] font-bold">{selectedDestination.status}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
