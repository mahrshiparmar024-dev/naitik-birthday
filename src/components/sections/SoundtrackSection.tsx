"use client";

import React from "react";
import { motion } from "framer-motion";
import { soundtrackData, Track } from "@/data/soundtrack";
import { useAudio } from "../AudioContext";
import { Play, Pause, Music } from "lucide-react";

export const SoundtrackSection: React.FC = () => {
  const eras: Track["era"][] = ["2022", "2023 — 2024", "DHARAMSHALA", "2025 / BEFORE CANADA", "2026"];

  return (
    <section id="chapter-soundtrack" className="w-full bg-[#0A0A0A] text-[#F2F0EB] py-24 sm:py-32">
      {/* Chapter Title Header */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-3"
        >
          <span className="text-[11px] tracking-[0.25em] text-[#C99A5B] font-mono uppercase">
            03 / SOUNDTRACK OF US
          </span>
          <h2 className="font-serif-custom text-4xl sm:text-6xl font-normal text-[#F2F0EB]">
            Some people give you memories. Some people give you music. You did both.
          </h2>
          <p className="text-sm text-[#A6A29B] font-light max-w-lg">
            The songs tied to specific eras of our four years. Tap any track to play across the site.
          </p>
        </motion.div>
      </div>

      {/* Eras & Tracks */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12 space-y-16">
        {eras.map((era) => {
          const eraTracks = soundtrackData.filter((t) => t.era === era);
          if (eraTracks.length === 0) return null;

          return (
            <div key={era} className="space-y-4">
              <div className="flex items-center gap-4 text-xs font-mono text-[#C99A5B] tracking-[0.2em] uppercase border-b border-white/10 pb-2">
                <span>{era}</span>
                <div className="flex-1 h-[1px] bg-white/5" />
              </div>

              <div className="space-y-2">
                {eraTracks.map((track) => (
                  <TrackRow key={track.id} track={track} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const TrackRow: React.FC<{ track: Track }> = ({ track }) => {
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudio();

  const isCurrent = currentTrack?.id === track.id;

  const handleRowClick = () => {
    if (isCurrent) {
      togglePlay();
    } else {
      playTrack(track);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={handleRowClick}
      className={`group relative flex items-center justify-between p-3 sm:p-4 rounded border transition-all cursor-pointer ${
        isCurrent
          ? "bg-[#181818] border-[#C99A5B]/40"
          : "bg-[#121212]/50 border-white/5 hover:bg-[#181818] hover:border-white/20"
      }`}
    >
      <div className="flex items-center gap-4 min-w-0">
        {/* Play / Playing Indicator */}
        <button className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#C99A5B] group-hover:text-black text-white flex items-center justify-center transition-colors shrink-0">
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        {/* Artwork */}
        <div className="w-12 h-12 rounded overflow-hidden border border-white/10 shrink-0 bg-neutral-900">
          <img src={track.artwork} alt={track.title} className="w-full h-full object-cover" />
        </div>

        {/* Track Title & Artist */}
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-sm sm:text-base font-medium truncate ${
                isCurrent ? "text-[#C99A5B]" : "text-white"
              }`}
            >
              {track.title}
            </span>
            {isCurrent && isPlaying && (
              <Music className="w-3.5 h-3.5 text-[#C99A5B] animate-pulse shrink-0" />
            )}
          </div>
          <span className="text-xs text-neutral-400 truncate font-light">{track.artist} • {track.album}</span>
        </div>
      </div>

      {/* Right Side: Memory Note & Duration */}
      <div className="flex items-center gap-6 text-right shrink-0">
        {track.memoryNote && (
          <span className="hidden md:inline text-xs text-neutral-500 font-handwriting-custom text-base italic max-w-xs truncate">
            {track.memoryNote}
          </span>
        )}
        <span className="text-xs font-mono text-neutral-400">{track.duration}</span>
      </div>
    </motion.div>
  );
};
