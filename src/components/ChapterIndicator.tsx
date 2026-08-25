"use client";

import React from "react";
import { useAudio } from "./AudioContext";
import { Music, Volume2, VolumeX } from "lucide-react";

interface ChapterIndicatorProps {
  currentChapterNum: number;
  currentChapterTitle: string;
}

export const ChapterIndicator: React.FC<ChapterIndicatorProps> = ({
  currentChapterNum,
  currentChapterTitle,
}) => {
  const { isPlaying, togglePlay, isMuted, toggleMute, currentTrack } = useAudio();

  // Format as 01 / 06
  const formattedNum = currentChapterNum.toString().padStart(2, "0");

  return (
    <div className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between pointer-events-none mix-blend-difference select-none text-[#F2F0EB]">
      {/* Top Left: Chapter Info */}
      <div className="pointer-events-auto flex flex-col gap-0.5">
        <div className="text-[10px] tracking-[0.22em] uppercase text-[#A6A29B] font-mono">
          {formattedNum} / 06
        </div>
        <div className="text-[11px] tracking-[0.2em] uppercase font-semibold font-sans">
          {currentChapterTitle}
        </div>
      </div>

      {/* Top Right: Soundtrack Status */}
      <div className="pointer-events-auto flex items-center gap-3 bg-[#121212]/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[11px] tracking-[0.15em] uppercase">
        <button
          onClick={togglePlay}
          className="flex items-center gap-2 hover:text-[#C99A5B] transition-colors cursor-pointer"
          title={isPlaying ? "Pause music" : "Play music"}
        >
          <Music className={`w-3.5 h-3.5 ${isPlaying ? "animate-pulse text-[#C99A5B]" : "text-neutral-400"}`} />
          <span className="hidden sm:inline text-[10px] font-mono">
            {isPlaying ? currentTrack?.title || "PLAYING" : "SOUNDTRACK"}
          </span>
        </button>

        <button
          onClick={toggleMute}
          className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
