export interface StoryScene {
  id: string;
  year: string;
  location: string;
  title: string;
  subtitle?: string;
  lines: string[];
  image?: string;
  layout: "fullscreen" | "split" | "text-only" | "quote";
  accentText?: string;
}

export const storyData: StoryScene[] = [
  {
    id: "lj-university-2022",
    year: "2022",
    location: "LJ UNIVERSITY",
    title: "Five Idiots",
    subtitle: "Me, Naitik, Nirav, Nachiket and Pandey.",
    lines: [
      "Five idiots.",
      "Me, Naitik, Nirav, Nachiket and Pandey.",
      "Me and Naitik were in IT, while the other three were in AIML. At first, it was just the usual college group — hanging out, talking shit, surviving classes and somehow making it through the semester."
    ],
    image: "/assets/memories/photo4.jpeg",
    layout: "fullscreen",
    accentText: "CHAPTER 01 // ORIGIN"
  },
  {
    id: "class-split",
    year: "2022",
    location: "LJ UNIVERSITY — SEMESTER 2",
    title: "The Class Split",
    lines: [
      "Then after first sem, classes got divided.",
      "Me and Naitik went into one class, while the other three went into another.",
      "And somehow, instead of the group falling apart, me and this mf just got closer.",
      "Neither of us probably realised it at the time, but somewhere in those random college days, this friendship was turning into something we'd carry way beyond college."
    ],
    image: "/assets/memories/photo2.jpg",
    layout: "split",
    accentText: "IT  ×  AIML"
  },
  {
    id: "the-drop",
    year: "2023",
    location: "SEMESTER 3",
    title: "Taking The Drop",
    lines: [
      "Then I took a drop after 3rd sem.",
      "So obviously, the daily college scenes were gone.",
      "At first we'd meet maybe once a month.",
      "But every time we met, it was the same shit.",
      "Sit somewhere. Talk about everything. Laugh about absolute nonsense. Then somehow end up discussing some serious life problem.",
      "No matter how much time passed, the friendship never really felt different.",
      "And honestly, that's something I don't think we ever consciously noticed.",
      "Life was changing around us, but somehow we were still us."
    ],
    layout: "text-only",
    accentText: "STILL US"
  },
  {
    id: "ld-canteen-era",
    year: "2024",
    location: "LD COLLEGE CANTEEN",
    title: "The LD Canteen Era",
    lines: [
      "Then life decided to put us in the same area again.",
      "I started getting canteen contracts, and one of them happened to be near his PG.",
      "So suddenly I started seeing this guy again.",
      "And then came the LD College canteen era.",
      "Probably one of the most chaotic phases of our friendship.",
      "One of those periods where nothing particularly special was supposed to happen... but somehow, years later, those are the moments we remember the most."
    ],
    image: "/assets/memories/photo3.jpeg",
    layout: "split"
  },
  {
    id: "dharamshala-trip",
    year: "2024",
    location: "DHARAMSHALA",
    title: "Nine Fucking Days",
    lines: [
      "And somewhere in all of that came our first proper trip together... DHARAMSHALA.",
      "Nine fucking days.",
      "Probably enough cigarettes to keep a small village running.",
      "And enough memories to keep us talking about that trip for years.",
      "We came back with stories, inside jokes, random moments that made absolutely no sense to anyone else... and a trip that somehow became one of the biggest chapters of our friendship.",
      "We didn't know it then, but we'd just created one of those memories we'd keep coming back to."
    ],
    image: "/assets/memories/photo5.jpg",
    layout: "fullscreen",
    accentText: "HIMACHAL EXPEDITION"
  },
  {
    id: "porbandar-visit",
    year: "DECEMBER 2025",
    location: "PORBANDAR",
    title: "Two Days Before Canada",
    lines: [
      "DECEMBER 2025.",
      "Then came the part neither of us really wanted to think about.",
      "This idiot was leaving India. So I went to Porbandar. Two days.",
      "And somehow, those two days felt weirdly familiar.",
      "I'd never actually been to his home before, but being there with his family didn't feel like I was visiting for the first time.",
      "It just felt normal. Like I'd known these people longer than I actually had. Like I wasn't really a guest. I was just there."
    ],
    image: "/assets/memories/photo6.jpeg",
    layout: "split"
  },
  {
    id: "fodara-dam",
    year: "DECEMBER 2025",
    location: "FODARA DAM, PORBANDAR",
    title: "His Favourite Place",
    lines: [
      "Then we went to Fodara Dam. His favourite place in Porbandar.",
      "\"I've never imagined that I'll sit with you here one day.\"",
      "And that was honestly one of those moments where you just sit there and think: \"How the fuck did we get here?\"",
      "Because four years earlier, we were just two guys meeting in college. And now I was sitting in his favourite place in his hometown, knowing that in a few days, he'd be leaving the country.",
      "That one hit a little different."
    ],
    image: "/assets/memories/photo7.jpeg",
    layout: "quote",
    accentText: "THAT ONE HIT A LITTLE DIFFERENT"
  },
  {
    id: "the-airport",
    year: "JANUARY 2026",
    location: "AHMEDABAD AIRPORT",
    title: "The Airport Goodbye",
    lines: [
      "THE AIRPORT.",
      "His family. My dumbass. His flight to Canada.",
      "And me tracking his flight like some unpaid air-traffic controller. 😭",
      "But underneath all the jokes, it was weird. Because for the first time, it wasn't: \"See you tomorrow.\" It was: \"See you... whenever.\"",
      "And then the plane took off.",
      "I watched that little dot move further and further away on the map. And for a moment, it actually hit me. This guy wasn't going to be around the corner anymore."
    ],
    image: "/assets/memories/photo8.jpeg",
    layout: "fullscreen",
    accentText: "AHMEDABAD → CANADA"
  },
  {
    id: "canada-kitchener",
    year: "2026",
    location: "KITCHENER, ONTARIO",
    title: "New Year's Eve 2 AM",
    lines: [
      "CANADA.",
      "For the first few weeks he stayed at his brother's place. Then on 31st December, he moved into his apartment in Kitchener.",
      "He planned to spend New Year's Eve in Toronto.",
      "He fell asleep. Woke up at 2 AM. Peak Naitik behaviour. 😂",
      "And somehow, since then, we just kept talking. Almost every day. Different countries. Different time zones. Same conversations. Same bullshit. Same problems. Same jokes. Same two idiots.",
      "And that's probably the part I love the most. Because after everything... the distance didn't really change anything.",
      "We still talk like we're sitting next to each other. Like Canada isn't thousands of kilometres away. Like there wasn't an airport goodbye. Like he didn't leave.",
      "We just... continued."
    ],
    image: "/assets/memories/photo9.jpeg",
    layout: "split"
  },
  {
    id: "and-thats-basically-us",
    year: "PRESENT",
    location: "AHMEDABAD × CANADA",
    title: "And That's Basically Us",
    lines: [
      "AND THAT'S BASICALLY US.",
      "Started as five guys at LJ. Ended up with two idiots talking almost every day from opposite sides of the world.",
      "We've had college. Drops. Canteens. Trips. Family problems. Relationship drama. Money problems. Random late-night conversations. Dharamshala. Porbandar. Canada. And a ridiculous amount of memories in between.",
      "We've seen each other at our best. We've seen each other at some pretty fucking low points too.",
      "And through all of it... somehow, this friendship just kept getting stronger.",
      "I don't know where we'll both end up. I don't know what life is going to look like five years from now.",
      "But I do know that when I look back at these last four years... I'm really fucking glad that out of all the people I could've met at LJ, I met this mf.",
      "And that's the story so far. The rest is still pending...",
      "TO BE CONTINUED."
    ],
    layout: "text-only",
    accentText: "THE REST IS STILL PENDING..."
  }
];
