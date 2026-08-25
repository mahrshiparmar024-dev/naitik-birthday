"use client";

import React, { useState, useEffect } from "react";
import { EntrySection } from "@/components/sections/EntrySection";
import { StorySection } from "@/components/sections/StorySection";
import { MemoriesSection } from "@/components/sections/MemoriesSection";
import { SoundtrackSection } from "@/components/sections/SoundtrackSection";
import { FutureSection } from "@/components/sections/FutureSection";
import { EndingSection } from "@/components/sections/EndingSection";
import { ChapterIndicator } from "@/components/ChapterIndicator";
import { GlobalMusicPlayer } from "@/components/GlobalMusicPlayer";
import { useAudio } from "@/components/AudioContext";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [currentChapter, setCurrentChapter] = useState<{ num: number; title: string }>({
    num: 1,
    title: "OUR STORY",
  });

  const { switchToMusic1, switchToMusic2 } = useAudio();

  // Track scroll position to update floating chapter indicator & switch audio dynamically
  useEffect(() => {
    if (!hasEntered) return;

    const handleScroll = () => {
      const storyEl = document.getElementById("chapter-story");
      const memoriesEl = document.getElementById("chapter-memories");
      const soundtrackEl = document.getElementById("chapter-soundtrack");
      const futureEl = document.getElementById("chapter-future");
      const endingEl = document.getElementById("chapter-ending");

      const scrollY = window.scrollY + window.innerHeight * 0.4;

      if (endingEl && scrollY >= endingEl.offsetTop) {
        setCurrentChapter({ num: 5, title: "TO BE CONTINUED" });
      } else if (futureEl && scrollY >= futureEl.offsetTop) {
        setCurrentChapter({ num: 4, title: "PLACES WE STILL HAVE TO GO" });
      } else if (soundtrackEl && scrollY >= soundtrackEl.offsetTop) {
        setCurrentChapter({ num: 3, title: "SOUNDTRACK OF US" });
      } else if (memoriesEl && scrollY >= memoriesEl.offsetTop) {
        setCurrentChapter({ num: 2, title: "MEMORIES" });
        // Switch to music2 starting from 1:53 when entering memories/soundtrack section
        switchToMusic2();
      } else if (storyEl) {
        setCurrentChapter({ num: 1, title: "OUR STORY" });
        // Use music1 for the story reading section
        switchToMusic1();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasEntered, switchToMusic1, switchToMusic2]);

  const handleEnter = () => {
    setHasEntered(true);
    switchToMusic1();
    setTimeout(() => {
      const storyEl = document.getElementById("chapter-story");
      if (storyEl) {
        storyEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setHasEntered(false);
    switchToMusic1();
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F2F0EB] relative selection:bg-[#C99A5B]/30 pb-20">
      {/* Chapter Indicator Header (Shows after Entry) */}
      {hasEntered && (
        <ChapterIndicator
          currentChapterNum={currentChapter.num}
          currentChapterTitle={currentChapter.title}
        />
      )}

      {/* Main Experience Flow */}
      {!hasEntered ? (
        <EntrySection onEnter={handleEnter} />
      ) : (
        <div className="space-y-0">
          <StorySection />
          <MemoriesSection />
          <SoundtrackSection />
          <FutureSection />
          <EndingSection onReplay={handleReplay} />
        </div>
      )}

      {/* Persistent Audio Player */}
      {hasEntered && <GlobalMusicPlayer />}
    </main>
  );
}
