// Reusable Memory Photo Gallery Configuration

export interface PhotoMemory {
  id: number;
  photoUrl: string;
  caption: string;
  alt: string;
  accentColor?: string;
  objectPosition?: string;
}

export const MEMORY_PHOTOS: PhotoMemory[] = [
  {
    id: 1,
    photoUrl: "/images/bithika_memory_1.jpg",
    caption: "Celebrating You ❤️",
    alt: "Celebrating Bithika's birthday",
    accentColor: "from-pink-500 to-rose-400",
    objectPosition: "object-top",
  },
  {
    id: 2,
    photoUrl: "/images/bithika_memory_2.jpg",
    caption: "Beautiful Smile 😊",
    alt: "Beautiful smile memory",
    accentColor: "from-rose-400 to-amber-400",
    objectPosition: "object-top",
  },
  {
    id: 3,
    photoUrl: "/images/bithika_memory_3.jpg",
    caption: "Best Memories 💕",
    alt: "Wonderful moments shared",
    accentColor: "from-purple-400 to-pink-400",
    objectPosition: "object-top",
  },
  {
    id: 4,
    photoUrl: "/images/bithika_memory_4.jpg",
    caption: "Happy Birthday 🎂",
    alt: "Warm birthday celebration",
    accentColor: "from-amber-400 to-rose-500",
    objectPosition: "object-top",
  },
];
