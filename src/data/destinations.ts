export interface Destination {
  id: string;
  achievementNum: string;
  name: string;
  location: string;
  status: "PENDING" | "LOCKED" | "ABSURDLY PENDING" | "MAYBE SOMEDAY";
  image: string;
  reason: string;
  quote: string;
  altitude?: string;
}

export const destinationsData: Destination[] = [
  {
    id: "triund",
    achievementNum: "ACHIEVEMENT 001",
    name: "TRIUND RE-VISIT",
    location: "Dharamshala, Himachal Pradesh",
    status: "PENDING",
    altitude: "2,850m",
    image: "/assets/next-trips/nepal0.jpg",
    reason: "We've already been to the mountains once. We should probably go back.",
    quote: "One Dharamshala trip was just the trailer."
  },
  {
    id: "annapurna",
    achievementNum: "ACHIEVEMENT 002",
    name: "ANNAPURNA CIRCUIT",
    location: "Himalayas, Nepal",
    status: "LOCKED",
    altitude: "5,416m",
    image: "/assets/next-trips/nepal3.jpg",
    reason: "Full Nepal trek across high passes and tea houses.",
    quote: "Requires 15 days of stamina and zero complaints."
  },
  {
    id: "ebc",
    achievementNum: "ACHIEVEMENT 003",
    name: "EVEREST BASE CAMP",
    location: "Khumbu, Nepal",
    status: "PENDING",
    altitude: "5,364m",
    image: "/assets/next-trips/nepal4.jpg",
    reason: "Apparently one nine-day trip wasn't enough.",
    quote: "Standing right at the foot of Everest together."
  },
  {
    id: "k2",
    achievementNum: "ACHIEVEMENT 004",
    name: "K2 BASE CAMP",
    location: "Karakoram Range",
    status: "ABSURDLY PENDING",
    altitude: "5,150m",
    image: "/assets/next-trips/nepal1.jpeg",
    reason: "Realistically... let's talk about this one first.",
    quote: "For when we completely lose our minds."
  }
];
