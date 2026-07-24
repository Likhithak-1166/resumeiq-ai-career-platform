"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingHearts } from "@/components/background/FloatingHearts";
import { AudioPlayer } from "@/components/audio/AudioPlayer";
import { ProgressBar } from "@/components/ui/ProgressBar";

import { Screen1Welcome } from "@/components/screens/Screen1Welcome";
import { Screen2BalloonGame } from "@/components/screens/Screen2BalloonGame";
import { Screen3BirthdayCake } from "@/components/screens/Screen3BirthdayCake";
import { Screen4Bouquet } from "@/components/screens/Screen4Bouquet";
import { Screen5SweetMemories } from "@/components/screens/Screen5SweetMemories";
import { Screen6HeartfeltLetter } from "@/components/screens/Screen6HeartfeltLetter";
import { Screen7FinalSurprise } from "@/components/screens/Screen7FinalSurprise";
import { Screen8FinalCelebration } from "@/components/screens/Screen8FinalCelebration";

export default function BirthdaySurprisePage() {
  const [currentScreen, setCurrentScreen] = useState<number>(1);
  const TOTAL_SCREENS = 8;

  const nextScreen = () => {
    if (currentScreen < TOTAL_SCREENS) {
      setCurrentScreen((prev) => prev + 1);
    }
  };

  const handleReplay = () => {
    setCurrentScreen(1);
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between py-6 overflow-hidden">
      {/* Background Hearts Particle FX */}
      <FloatingHearts />

      {/* Persistent Controls */}
      <ProgressBar currentStep={currentScreen} totalSteps={TOTAL_SCREENS} />
      <AudioPlayer />

      {/* Main Screen Router with Framer Motion Page Transitions */}
      <div className="w-full flex-1 flex items-center justify-center relative z-10 my-auto">
        <AnimatePresence mode="wait">
          {currentScreen === 1 && (
            <motion.div
              key="screen1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen1Welcome onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 2 && (
            <motion.div
              key="screen2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen2BalloonGame onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 3 && (
            <motion.div
              key="screen3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen3BirthdayCake onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 4 && (
            <motion.div
              key="screen4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen4Bouquet onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 5 && (
            <motion.div
              key="screen5"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen5SweetMemories onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 6 && (
            <motion.div
              key="screen6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen6HeartfeltLetter onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 7 && (
            <motion.div
              key="screen7"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen7FinalSurprise onNext={nextScreen} />
            </motion.div>
          )}

          {currentScreen === 8 && (
            <motion.div
              key="screen8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <Screen8FinalCelebration onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Branding */}
      <footer className="text-center text-xs text-pink-500/70 font-medium py-2 z-10 select-none">
        Made with ❤️ for pandaaaa...
      </footer>
    </main>
  );
}
