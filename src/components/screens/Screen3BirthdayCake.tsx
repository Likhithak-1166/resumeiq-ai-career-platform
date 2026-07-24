"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { triggerConfetti } from "@/utils/confetti";
import { soundFx } from "@/utils/soundFx";

interface Screen3Props {
  onNext: () => void;
}

export const Screen3BirthdayCake: React.FC<Screen3Props> = ({ onNext }) => {
  const { heading, subheading, blowBtn, wishText, blownText, continueBtn } = SCREEN_CONTENT.screen3;
  const [isBlowing, setIsBlowing] = useState(false);
  const [isBlownOut, setIsBlownOut] = useState(false);

  const handleBlowCandle = () => {
    if (isBlowing || isBlownOut) return;
    setIsBlowing(true);
    soundFx.playBlow();

    // 3-second wish countdown then blow out candle
    setTimeout(() => {
      setIsBlowing(false);
      setIsBlownOut(true);
      soundFx.playCelebration();
      triggerConfetti();
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-6 max-w-md">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* Cake + Cute Teddy Bear Container */}
        <div className="relative w-64 h-64 mx-auto my-2 flex items-center justify-center">
          {/* Teddy Bears Image Background */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl border-4 border-white/80">
            <Image
              src="/images/teddy_welcome.jpg"
              alt="Teddy bears beside birthday cake"
              fill
              className="object-cover"
            />
          </div>

          {/* Interactive Candle Overlay Flame */}
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
            <AnimatePresence>
              {!isBlownOut ? (
                <motion.div
                  key="active-flame"
                  animate={
                    isBlowing
                      ? {
                          scale: [1, 1.4, 0.7, 1.2, 0.4],
                          rotate: [-5, 8, -12, 10, 0],
                        }
                      : { scale: [1, 1.15, 1], rotate: [0, 2, -2, 0] }
                  }
                  transition={
                    isBlowing
                      ? { duration: 3, ease: "easeInOut" }
                      : { duration: 1.2, repeat: Infinity }
                  }
                  className="relative flex flex-col items-center"
                >
                  {/* Flame outer glow */}
                  <div className="w-8 h-10 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[2px] shadow-[0_0_20px_rgba(255,165,0,0.9)] animate-flicker" />
                  <div className="w-4 h-6 -mt-8 bg-white rounded-full blur-[1px]" />
                </motion.div>
              ) : (
                <motion.div
                  key="smoke"
                  initial={{ opacity: 1, y: 0, scale: 0.5 }}
                  animate={{ opacity: 0, y: -40, scale: 2 }}
                  transition={{ duration: 2 }}
                  className="w-6 h-12 bg-gray-300/60 rounded-full blur-md"
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Wish Text / Blown Status */}
        <div className="min-h-[60px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isBlowing && (
              <motion.div
                key="wishing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-pink-700 font-semibold text-lg animate-pulse text-center"
              >
                {wishText.split("\n").map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </motion.div>
            )}

            {isBlownOut && (
              <motion.div
                key="blown"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-emerald-600 font-bold text-lg text-center"
              >
                {blownText}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Buttons */}
        {!isBlownOut ? (
          <PrimaryButton
            onClick={handleBlowCandle}
            disabled={isBlowing}
            className="w-full"
          >
            {isBlowing ? "Making your wish... ✨" : blowBtn}
          </PrimaryButton>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <PrimaryButton onClick={onNext} className="w-full">
              {continueBtn}
            </PrimaryButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
