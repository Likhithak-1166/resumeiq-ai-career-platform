// Reusable Memory Photo Gallery Configuration
// Replace photoUrl with your own image URLs (e.g. '/images/my_photo1.jpg') or external links.

export interface PhotoMemory {
  id: number;
  photoUrl: string;
  caption: string;
  alt: string;
  accentColor?: string;
}

export const MEMORY_PHOTOS: PhotoMemory[] = [
  {
    id: 1,
    photoUrl: "/images/memory_1.jpg",
    caption: "its you ❤️",
    alt: "Celebrating pandaaaa...'s birthday",
    accentColor: "from-pink-500 to-rose-400",
  },
  {
    id: 2,
    photoUrl: "/images/memory_2.jpg",
    caption: "Beautiful Smile 😊",
    alt: "Beautiful smile memory",
    accentColor: "from-rose-400 to-amber-400",
  },
  {
    id: 3,
    photoUrl: "/images/rose_bouquet.jpg",
    caption: "Best Memories 💕",
    alt: "Wonderful moments shared",
    accentColor: "from-purple-400 to-pink-400",
  },
  {
    id: 4,
    photoUrl: "/images/teddy_welcome.jpg",
    caption: "Happy Birthday 🎂",
    alt: "Warm birthday celebration",
    accentColor: "from-amber-400 to-rose-500",
  },
];
