export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: string;
  era: "2022" | "2023 — 2024" | "DHARAMSHALA" | "2025 / BEFORE CANADA" | "2026";
  duration: string;
  durationSeconds: number;
  artwork: string;
  audioSrc: string;
  memoryNote?: string;
}

export const soundtrackData: Track[] = [
  {
    id: "track-01",
    title: "See You Again",
    artist: "Wiz Khalifa ft. Charlie Puth",
    album: "Furious 7 Soundtrack",
    year: "2022",
    era: "2022",
    duration: "03:49",
    durationSeconds: 229,
    artwork: "/assets/tracks/juicewrld.jpg",
    audioSrc: "/assets/audio/music1.mp3",
    memoryNote: "Main theme song of four years of friendship."
  },
  {
    id: "track-02",
    title: "Lucid Dreams",
    artist: "Juice WRLD",
    album: "Goodbye & Good Riddance",
    year: "2023",
    era: "2023 — 2024",
    duration: "03:59",
    durationSeconds: 239,
    artwork: "/assets/tracks/juicewrld.jpg",
    audioSrc: "/assets/audio/music2.mp3",
    memoryNote: "On repeat during late night drives & canteen breaks."
  },
  {
    id: "track-03",
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    year: "2024",
    era: "DHARAMSHALA",
    duration: "03:50",
    durationSeconds: 230,
    artwork: "/assets/memories/photo6.jpeg",
    audioSrc: "/assets/audio/music1.mp3",
    memoryNote: "9 days in Dharamshala mountain drives."
  },
  {
    id: "track-04",
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    album: "Easy On My Eyes",
    year: "2025",
    era: "2025 / BEFORE CANADA",
    duration: "02:57",
    durationSeconds: 177,
    artwork: "/assets/memories/photo7.jpeg",
    audioSrc: "/assets/audio/music2.mp3",
    memoryNote: "Dec 2025: Porbandar Dam & last days before departure."
  },
  {
    id: "track-05",
    title: "Night Changes",
    artist: "One Direction",
    album: "FOUR",
    year: "2026",
    era: "2026",
    duration: "03:46",
    durationSeconds: 226,
    artwork: "/assets/memories/photo11.jpeg",
    audioSrc: "/assets/audio/music1.mp3",
    memoryNote: "Kitchener calls across timezones."
  }
];
