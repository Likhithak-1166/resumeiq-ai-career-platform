"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { triggerConfetti } from "@/utils/confetti";
import { soundFx } from "@/utils/soundFx";

interface Screen2Props {
  onNext: () => void;
}

export const Screen2BalloonGame: React.FC<Screen2Props> = ({ onNext }) => {
  const { heading, subheading, balloonWords, continueBtn } = SCREEN_CONTENT.screen2;
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePop = (id: number) => {
    if (poppedIds.includes(id)) return;
    soundFx.playPop();

    const newPopped = [...poppedIds, id];
    setPoppedIds(newPopped);

    if (newPopped.length === balloonWords.length) {
      soundFx.playCelebration();
      setTimeout(() => {
        triggerConfetti();
      }, 300);
    }
  };

  const allPopped = poppedIds.length === balloonWords.length;

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-6 max-w-lg">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* 4 Interactive Balloons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 min-h-[220px] items-center justify-items-center">
          {balloonWords.map((item) => {
            const isPopped = poppedIds.includes(item.id);

            return (
              <div key={item.id} className="relative flex flex-col items-center">
                <AnimatePresence mode="wait">
                  {!isPopped ? (
                    <motion.div
                      key={`balloon-${item.id}`}
                      initial={{ scale: 0.8, y: 15 }}
                      animate={{
                        scale: 1,
                        y: [0, -8, 0],
                      }}
                      exit={{ scale: [1.2, 0], opacity: 0 }}
                      transition={{
                        y: { duration: 2.5 + item.id * 0.3, repeat: Infinity, ease: "easeInOut" },
                        scale: { duration: 0.3 },
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handlePop(item.id)}
                      className={`w-20 h-24 sm:w-24 sm:h-28 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] bg-gradient-to-tr ${item.color} shadow-lg ${item.shadow} cursor-pointer flex flex-col items-center justify-center relative group select-none`}
                    >
                      {/* Shine reflect */}
                      <div className="absolute top-3 left-4 w-4 h-6 bg-white/40 rounded-full blur-[1px] transform -rotate-45" />
                      {/* Balloon String */}
                      <div className="absolute -bottom-5 w-0.5 h-6 bg-pink-300/80 rounded-full" />
                      <span className="text-xs font-bold text-white/90 drop-shadow">
                        🎈 {item.id}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`word-${item.id}`}
                      initial={{ scale: 0, rotate: -15, opacity: 0 }}
                      animate={{ scale: 1.1, rotate: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="px-4 py-3 rounded-2xl bg-white/90 border border-pink-200 shadow-md text-pink-700 font-bold text-lg sm:text-xl text-center select-none"
                    >
                      {item.text}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Revealed Full Sentence Preview */}
        {poppedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 rounded-2xl bg-pink-100/60 border border-pink-200 text-pink-700 font-semibold text-base sm:text-lg min-h-[48px] flex items-center justify-center gap-2"
          >
            {balloonWords
              .filter((b) => poppedIds.includes(b.id))
              .map((b) => b.text)
              .join(" ")}
          </motion.div>
        )}

        {/* Continue Button */}
        {allPopped && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring" }}
            className="pt-2"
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
