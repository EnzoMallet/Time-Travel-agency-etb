export type Destination = {
  slug: string;
  name: string;
  era: string;
  tagline: string;
  description: string;
  price: number;
  danger: "Low" | "Medium" | "High";
  duration: string;
  stability: number;
  weather: string;
  luxuryScore: number;
  bestFor: string[];
  highlights: string[];
  timeline: { year: string; label: string }[];
  activities: string[];
  image: string;
  color: string;
};

export const destinations: Destination[] = [
  {
    slug: "paris-1889",
    name: "Paris 1889",
    era: "Belle Époque",
    tagline: "The Universal Exhibition. Gaslight, silk and the birth of the Eiffel Tower.",
    description:
      "Step into the golden hour of the 19th century. Ride the newly unveiled Eiffel Tower, sip champagne on Haussmann boulevards, and mingle with the artists of the Universal Exhibition. Our concierge secures your private box at the Opéra Garnier and a hand-tailored evening wardrobe at Charles Frederick Worth.",
    price: 4900,
    danger: "Low",
    duration: "3 Days",
    stability: 98,
    weather: "Mild, 18–22°C",
    luxuryScore: 5,
    bestFor: ["Luxury travelers", "History lovers", "Couples"],
    highlights: ["Eiffel Tower inauguration", "Universal Exhibition", "Opéra Garnier gala", "Moulin Rouge premiere"],
    timeline: [
      { year: "Day 1", label: "Arrival · Champagne welcome at Ritz Paris" },
      { year: "Day 2", label: "Private tour of the Exhibition · Eiffel ascent" },
      { year: "Day 3", label: "Opera & couture atelier · Departure" },
    ],
    activities: ["Private Eiffel ascent", "Opera night", "Haute couture fitting", "Absinthe tasting"],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    color: "from-amber-500/30 to-rose-500/20",
  },
  {
    slug: "cretaceous",
    name: "Cretaceous",
    era: "-65 Million Years",
    tagline: "A sealed observation platform above a living prehistoric forest.",
    description:
      "Our reinforced glass Skydeck floats 40 meters above a primeval canopy. Watch T. rex hunt at dawn, pterosaurs cross a copper sunset, and hadrosaur herds thunder past. Every expedition is escorted by armed chrono-rangers and a lead paleontologist.",
    price: 8900,
    danger: "High",
    duration: "2 Days",
    stability: 76,
    weather: "Humid, 28–34°C",
    luxuryScore: 4,
    bestFor: ["Adventure lovers", "Naturalists", "Thrill seekers"],
    highlights: ["T. rex sunrise", "Pterosaur flight", "Fossil-in-the-making tour", "Skydeck suite"],
    timeline: [
      { year: "Day 1", label: "Chrono-jump · Skydeck orientation · Night watch" },
      { year: "Day 2", label: "Canopy expedition · Return jump" },
    ],
    activities: ["Guided predator watch", "Prehistoric botany walk", "Night thermal viewing"],
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
    color: "from-emerald-500/30 to-slate-800/40",
  },
  {
    slug: "florence-1504",
    name: "Florence 1504",
    era: "High Renaissance",
    tagline: "Watch Michelangelo unveil the David. Dine with the Medici.",
    description:
      "Live inside the Renaissance. Attend the unveiling of Michelangelo's David in Piazza della Signoria, tour Leonardo's workshop, and take a private audience with Lorenzo di Piero de' Medici. Your suite at Palazzo Pitti is dressed in period silks with 21st-century comfort.",
    price: 5700,
    danger: "Medium",
    duration: "4 Days",
    stability: 92,
    weather: "Warm, 22–27°C",
    luxuryScore: 5,
    bestFor: ["Art lovers", "History lovers", "Gastronomes"],
    highlights: ["David unveiling", "Leonardo's workshop", "Medici dinner", "Duomo private access"],
    timeline: [
      { year: "Day 1", label: "Arrival · Palazzo Pitti welcome" },
      { year: "Day 2", label: "Leonardo's workshop · Uffizi private preview" },
      { year: "Day 3", label: "David unveiling · Medici banquet" },
      { year: "Day 4", label: "Tuscan countryside · Departure" },
    ],
    activities: ["Fresco workshop", "Medici banquet", "Private Duomo climb", "Chianti tasting (period vintage)"],
    image: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=1600&q=80",
    color: "from-orange-500/25 to-red-900/30",
  },
];

export const findDestination = (slug: string) => destinations.find((d) => d.slug === slug);