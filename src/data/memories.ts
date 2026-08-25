export interface MemoryItem {
  id: string;
  src: string;
  title: string;
  category: "WHEN HE WAS HERE" | "HIMACHAL PRADESH" | "THE AIRPORT" | "CANADA";
  year: string;
  caption: string;
  aspectRatio?: "portrait" | "landscape" | "square";
}

export const memoriesData: MemoryItem[] = [
  // 1-5: Photos when he was here (Ahmedabad / College / Canteen era)
  {
    id: "mem-01",
    src: "/assets/memories/photo1.jpeg",
    title: "College Group Days",
    category: "WHEN HE WAS HERE",
    year: "2022",
    caption: "The early LJ University days with the squad.",
    aspectRatio: "landscape"
  },
  {
    id: "mem-02",
    src: "/assets/memories/photo2.jpg",
    title: "Class Split Era",
    category: "WHEN HE WAS HERE",
    year: "2022",
    caption: "When IT & AIML separated and we started hanging out every day.",
    aspectRatio: "portrait"
  },
  {
    id: "mem-03",
    src: "/assets/memories/photo3.jpeg",
    title: "Random Road Trips",
    category: "WHEN HE WAS HERE",
    year: "2023",
    caption: "Unplanned rides, chai breaks and hours of random conversations.",
    aspectRatio: "portrait"
  },
  {
    id: "mem-04",
    src: "/assets/memories/photo4.jpeg",
    title: "LD College Canteen Phase",
    category: "WHEN HE WAS HERE",
    year: "2024",
    caption: "Canteen contract chaos near his PG.",
    aspectRatio: "landscape"
  },
  {
    id: "mem-05",
    src: "/assets/memories/photo5.jpg",
    title: "Ahmedabad Hangouts",
    category: "WHEN HE WAS HERE",
    year: "2024",
    caption: "The usual spots and nonsense before trips.",
    aspectRatio: "portrait"
  },

  // 6-9: Himachal Pradesh (Dharamshala) photos
  {
    id: "mem-06",
    src: "/assets/memories/photo6.jpeg",
    title: "Himachal Expedition",
    category: "HIMACHAL PRADESH",
    year: "2024",
    caption: "First view of the Dharamshala mountains.",
    aspectRatio: "square"
  },
  {
    id: "mem-07",
    src: "/assets/memories/photo7.jpeg",
    title: "Triund Trail & Chai",
    category: "HIMACHAL PRADESH",
    year: "2024",
    caption: "Mountain air, endless cigarettes and tea stalls.",
    aspectRatio: "landscape"
  },
  {
    id: "mem-08",
    src: "/assets/memories/photo8.jpeg",
    title: "9 Days In The Mountains",
    category: "HIMACHAL PRADESH",
    year: "2024",
    caption: "Inside jokes and stories we still talk about today.",
    aspectRatio: "landscape"
  },
  {
    id: "mem-09",
    src: "/assets/memories/photo9.jpeg",
    title: "Himachal Sunset",
    category: "HIMACHAL PRADESH",
    year: "2024",
    caption: "Unfiltered mountain views with the brother.",
    aspectRatio: "square"
  },

  // 10: Airport Photo
  {
    id: "mem-10",
    src: "/assets/memories/photo10.jpeg",
    title: "Ahmedabad Airport Goodbye",
    category: "THE AIRPORT",
    year: "JAN 2026",
    caption: "His family, my dumbass, and the flight to Canada. 'See you... whenever.'",
    aspectRatio: "landscape"
  },

  // 11: Canada Photo
  {
    id: "mem-11",
    src: "/assets/memories/photo11.jpeg",
    title: "Kitchener, Canada",
    category: "CANADA",
    year: "2026",
    caption: "New chapter in Kitchener. NYE sleep till 2 AM & daily calls across timezones.",
    aspectRatio: "portrait"
  }
];
