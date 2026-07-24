"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { FireworksCanvas } from "@/components/effects/FireworksCanvas";
import { triggerGrandCelebration } from "@/utils/confetti";
import { soundFx } from "@/utils/soundFx";

interface Screen7Props {
  onNext: () => void;
}

export const Screen7FinalSurprise: React.FC<Screen7Props> = ({ onNext }) => {
  const { heading, subheading, tapGift, countdownTitle } = SCREEN_CONTENT.screen7;
  const [isOpened, setIsOpened] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);

  const handleOpenGift = () => {
    if (isOpened) return;
    setIsOpened(true);
    soundFx.playGiftOpen();

    // Start 3-2-1 countdown
    setCountdown(3);
    soundFx.playTick();

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null) return null;
        if (prev > 1) {
          soundFx.playTick();
          return prev - 1;
        } else {
          clearInterval(interval);
          setShowFireworks(true);
          soundFx.playCelebration();
          triggerGrandCelebration();
          return 0; // 0 = Boom!
        }
      });
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 relative z-10">
      {showFireworks && <FireworksCanvas />}

      <GlassCard className="space-y-6 max-w-md w-full relative z-20">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* Gift Box Container */}
        <div className="my-2 flex flex-col items-center justify-center min-h-[220px]">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.div
                key="closed-gift"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: [1.1, 0], opacity: 0 }}
                whileHover={{ scale: 1.06, rotate: [0, -3, 3, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenGift}
                className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-3xl overflow-hidden shadow-2xl border-4 border-white cursor-pointer group select-none"
              >
                <Image
                  src="/images/gift_box.jpg"
                  alt="Pastel Pink Gift Box"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-pink-500/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-3 inset-x-4 bg-white/90 backdrop-blur-md py-2 px-3 rounded-full text-center text-pink-700 font-bold text-sm shadow-md">
                  {tapGift}
                </div>
              </motion.div>
            ) : countdown !== null && countdown > 0 ? (
              <motion.div
                key="countdown"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                className="flex flex-col items-center justify-center space-y-3"
              >
                <span className="text-pink-600 font-semibold text-base sm:text-lg">
                  {countdownTitle}
                </span>
                <motion.div
                  key={countdown}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white font-extrabold text-5xl sm:text-6xl flex items-center justify-center shadow-xl shadow-pink-500/40 border-4 border-white"
                >
                  {countdown}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center space-y-4"
              >
                <div className="text-4xl animate-bounce">🎉 ✨ 💖</div>
                <h3 className="text-2xl font-extrabold text-pink-700 font-outfit">
                  i love you pandaaaaaa.....!
                </h3>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Continue Button after countdown */}
        {countdown === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <PrimaryButton onClick={onNext} className="w-full">
              Reveal Final Celebration 💖
            </PrimaryButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
