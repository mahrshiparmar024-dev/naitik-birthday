"use client";

import React, { useState } from "react";
import { useAudio } from "./AudioContext";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ChevronUp, ChevronDown } from "lucide-react";

export const GlobalMusicPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    changeVolume,
    toggleMute,
    formatTime,
  } = useAudio();

  const [isExpanded, setIsExpanded] = useState(false);

  if (!currentTrack) return null;

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {/* Mobile Expanded Drawer */}
      {isExpanded && (
        <div className="fixed inset-0 bg-[#0A0A0A]/95 backdrop-blur-xl z-40 flex flex-col justify-between p-8 md:hidden text-[#F2F0EB]">
          <div className="flex justify-between items-center pt-12">
            <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-400">NOW PLAYING</span>
            <button onClick={() => setIsExpanded(false)} className="p-2 text-neutral-400 hover:text-white">
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-6 my-auto">
            <div className="w-64 h-64 rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              <img src={currentTrack.artwork} alt={currentTrack.title} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
              <h3 className="font-serif-custom text-2xl text-white">{currentTrack.title}</h3>
              <p className="text-sm text-neutral-400 mt-1">{currentTrack.artist}</p>
            </div>

            {/* Scrubber */}
            <div className="w-full max-w-xs flex flex-col gap-2">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#C99A5B]"
              />
              <div className="flex justify-between text-xs text-neutral-400 font-mono">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Transport Controls */}
            <div className="flex items-center gap-8">
              <button onClick={prevTrack} className="p-3 text-neutral-400 hover:text-white">
                <SkipBack className="w-6 h-6" />
              </button>
              <button
                onClick={togglePlay}
                className="p-4 bg-[#C99A5B] text-black rounded-full shadow-lg hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>
              <button onClick={nextTrack} className="p-3 text-neutral-400 hover:text-white">
                <SkipForward className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar (Desktop & Mobile Mini Bar) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#121212]/95 backdrop-blur-md border-t border-white/10 h-16 md:h-18 px-4 md:px-8 flex items-center justify-between text-[#F2F0EB]">
        {/* Track Info */}
        <div
          className="flex items-center gap-3 cursor-pointer md:cursor-default"
          onClick={() => setIsExpanded(true)}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded overflow-hidden border border-white/10 shrink-0 bg-neutral-900">
            <img src={currentTrack.artwork} alt={currentTrack.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col min-w-0 max-w-[140px] sm:max-w-[200px] md:max-w-xs">
            <span className="text-xs md:text-sm font-medium truncate text-white">{currentTrack.title}</span>
            <span className="text-[10px] md:text-xs text-neutral-400 truncate">{currentTrack.artist}</span>
          </div>
          <button className="md:hidden text-neutral-400 p-1">
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        {/* Center Transport Controls & Progress (Desktop) */}
        <div className="hidden md:flex flex-col items-center gap-1.5 flex-1 max-w-lg mx-8">
          <div className="flex items-center gap-6">
            <button onClick={prevTrack} className="text-neutral-400 hover:text-white transition-colors">
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button onClick={nextTrack} className="text-neutral-400 hover:text-white transition-colors">
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full flex items-center gap-3">
            <span className="text-[10px] font-mono text-neutral-500 min-w-[32px] text-right">
              {formatTime(currentTime)}
            </span>
            <div className="relative flex-1 h-1 bg-neutral-800 rounded-full overflow-hidden cursor-pointer"
                 onClick={(e) => {
                   const rect = e.currentTarget.getBoundingClientRect();
                   const clickX = e.clientX - rect.left;
                   const pct = clickX / rect.width;
                   seek(pct * duration);
                 }}>
              <div
                className="h-full bg-[#C99A5B] transition-all ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-neutral-500 min-w-[32px]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Right Controls: Play trigger on mobile, volume on desktop */}
        <div className="flex items-center gap-4">
          <button
            onClick={togglePlay}
            className="md:hidden w-9 h-9 rounded-full bg-white text-black flex items-center justify-center"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            <button onClick={toggleMute} className="text-neutral-400 hover:text-white">
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              className="w-20 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#C99A5B]"
            />
          </div>
        </div>
      </div>
    </>
  );
};
