# pandaaaa...'s Birthday Surprise Website 🎂❤️

A premium, mobile-first, highly interactive, and emotional Birthday Surprise web application built with **Next.js 15**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **canvas-confetti**.

---

## ✨ Features & Surprise Screens

1. **Screen 1 – Welcome**: Soft pastel pink theme, floating animated hearts, teddy bears holding a birthday cake graphic, and interactive *Yes / No* buttons.
2. **Screen 2 – Balloon Game**: Pop 4 colorful balloons to reveal hidden message words (*You Are So Special ❤️*) with sound effects & confetti.
3. **Screen 3 – Birthday Cake**: Interactive candle blowing with a 3-second wish countdown, flame flicker animations, smoke particles, and confetti burst.
4. **Screen 4 – Rose Bouquet**: Elegant red rose bouquet card with floating heart hover FX.
5. **Screen 5 – Sweet Memories**: Reusable horizontal swipeable photo gallery card stack with smooth Framer Motion drag gestures and progress indicators.
6. **Screen 6 – Heartfelt Letter**: Interactive 3D letter envelope with wax seal that unfolds and displays letter content using typewriter printing.
7. **Screen 7 – Final Surprise**: Cute gift box tap reveal ➔ 3-2-1 Animated Countdown ➔ Canvas Fireworks & Confetti explosion.
8. **Screen 8 – Final Celebration**: Replay surprise button, continuous floating hearts particle FX, and full celebration message.

---

## 🛠️ How to Customize

### 1. Replace Memory Photos
Edit `src/config/photos.ts`:
```typescript
export const MEMORY_PHOTOS: PhotoMemory[] = [
  {
    id: 1,
    photoUrl: "/images/your_photo1.jpg", // Place your photos inside /public/images/
    caption: "its you ❤️",
    alt: "Memory 1",
  },
  // Add as many photos as you like!
];
```

### 2. Edit Text Messages & Letter
Edit `src/config/content.ts`:
- Change headings, subheadings, button labels, countdown text, or the Heartfelt Letter content.

### 3. Customize Background Music
Edit `src/config/audio.ts` or place your favourite background audio file in `public/audio/birthday_music.mp3`.

---

## 🚀 How to Run Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```
