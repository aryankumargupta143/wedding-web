// Centralized site configuration — names, dates, venue, and copy used across pages.

export const COUPLE = {
  bride: {
    first: "Nibhi",
    last: "Gupta",
    full: "Nibhi Gupta",
    parent: "Daughter of Mr. Vikram & Mrs. Anjali Gupta",
    title: "The Bride",
    bio: "A classical dancer, an architect of spaces, and a keeper of warmth. Nibhi weaves poetry into everyday life with the grace of a moonlit raga.",
    hobbies: ["Bharatanatyam", "Architecture", "Calligraphy", "Tea ceremonies"],
    color: "#c97f6a",
  },
  groom: {
    first: "Ashu",
    last: "Gupta",
    full: "Ashu Gupta",
    parent: "Son of Mr. Rajesh & Mrs. Meera Gupta",
    title: "The Groom",
    bio: "A storyteller, photographer, and wanderer. Ashu finds beauty in the smallest details — and in Nibhi, he found his favorite story.",
    hobbies: ["Photography", "Jazz piano", "Culinary arts", "Vintage cinema"],
    color: "#6d1f33",
  },
  hashtag: "#ARoyalCelebration",
  monogram: "A & N",
};

export const WEDDING = {
  date: new Date("2026-11-28T18:30:00+05:30"),
  dateString: "Saturday, 28 November 2026",
  timeString: "Sunset Ceremony · 6:30 PM Onwards",
  daysLeft: 0,
};

export const VENUE = {
  name: "The Oberoi Udaivilas",
  city: "Udaipur, Rajasthan",
  address:
    "Haridas Ji Ki Magri, Mulla Talai, Udaipur, Rajasthan 313001, India",
  lat: 24.5904,
  lng: 73.6832,
  description:
    "Set on the banks of Lake Pichola, the legendary Udaivilas is a palace of domes, courtyards, and moonlit reflecting pools — the perfect stage for a royal celebration.",
};

export const CONTACT_EMAIL = "your@gmail.com";

export const MUSIC = {
  // Royalty-free ambience: soft piano / string cue (URLs intentionally light)
  track1:
    "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-117360.mp3",
  fallback:
    "https://actions.google.com/sounds/v1/water/waves_crashing_on_rock_beach.ogg",
};
