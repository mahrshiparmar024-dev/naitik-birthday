"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { soundtrackData, Track } from "@/data/soundtrack";

interface AudioContextType {
  isPlaying: boolean;
  currentTrack: Track | null;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  togglePlay: () => void;
  playTrack: (track: Track) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (timeSeconds: number) => void;
  changeVolume: (vol: number) => void;
  toggleMute: () => void;
  formatTime: (sec: number) => string;
  switchToMusic2: () => void;
  switchToMusic1: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentAudioSrcRef = useRef<string>("/assets/audio/music1.mp3");

  const currentTrack = soundtrackData[currentTrackIndex] || soundtrackData[0];

  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || currentTrack.durationSeconds);
    };

    const handleEnded = () => {
      // When a track finishes, automatically move to the next one and start playback
      nextTrack();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioRef.current, volume, currentTrack]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = audioRef.current;
    if (!audio) return;
    // Attach error listener for debugging
    const handleError = (e: any) => {
      console.error("Audio error event:", e);
    };
    audio.addEventListener("error", handleError);
    // Cleanup listener on unmount
    return () => {
      audio.removeEventListener("error", handleError);
    };
  }, [audioRef.current]);
  const togglePlay = () => {
    console.log("togglePlay called, isPlaying:", isPlaying);
    if (!audioRef.current || typeof window === "undefined") return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch((err) => {
        console.error("Audio playback failed:", err);
        setIsPlaying(false);
      });
    }
  };

  const switchToMusic1 = () => {
    if (!audioRef.current || typeof window === "undefined") return;
    if (currentAudioSrcRef.current !== "/assets/audio/music1.mp3") {
      currentAudioSrcRef.current = "/assets/audio/music1.mp3";
      audioRef.current.src = "/assets/audio/music1.mp3";
      audioRef.current.currentTime = 0;
      setCurrentTrackIndex(0);
    }
    // Ensure playback starts and state reflects it
    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const switchToMusic2 = () => {
    if (!audioRef.current || typeof window === "undefined") return;
    if (currentAudioSrcRef.current !== "/assets/audio/music2.mp3") {
      currentAudioSrcRef.current = "/assets/audio/music2.mp3";
      audioRef.current.src = "/assets/audio/music2.mp3";
      audioRef.current.currentTime = 113; // 1:53 timestamp
      setCurrentTrackIndex(1);
    }
    // Ensure playback starts and state reflects it
    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const playTrack = (track: Track) => {
    const idx = soundtrackData.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      setIsPlaying(true);
      if (audioRef.current && typeof window !== "undefined") {
        currentAudioSrcRef.current = track.audioSrc;
        audioRef.current.src = track.audioSrc;
        audioRef.current.currentTime = idx === 1 ? 113 : 0;
        audioRef.current.play().catch(() => {});
      }
    }
  };

  const nextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % soundtrackData.length;
    playTrack(soundtrackData[nextIdx]);
  };

  const prevTrack = () => {
    const prevIdx = (currentTrackIndex - 1 + soundtrackData.length) % soundtrackData.length;
    playTrack(soundtrackData[prevIdx]);
  };

  const seek = (timeSeconds: number) => {
    if (audioRef.current && typeof window !== "undefined") {
      audioRef.current.currentTime = timeSeconds;
      setCurrentTime(timeSeconds);
    }
  };

  const changeVolume = (vol: number) => {
    setVolume(vol);
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : vol;
    if (vol > 0 && isMuted) setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const nextMute = !prev;
      if (audioRef.current) audioRef.current.volume = nextMute ? 0 : volume;
      return nextMute;
    });
  };

  const formatTime = (sec: number) => {
    if (isNaN(sec)) return "00:00";
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        currentTrack,
        currentTime,
        duration: duration || currentTrack.durationSeconds,
        volume,
        isMuted,
        togglePlay,
        playTrack,
        nextTrack,
        prevTrack,
        seek,
        changeVolume,
        toggleMute,
        formatTime,
        switchToMusic1,
        switchToMusic2,
      }}
    >
      {children}
      {/* Hidden audio element for playback control */}
      <audio ref={audioRef} src={currentAudioSrcRef.current} preload="metadata" />
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};
