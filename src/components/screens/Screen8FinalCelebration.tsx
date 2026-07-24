"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { FireworksCanvas } from "@/components/effects/FireworksCanvas";
import { triggerGrandCelebration } from "@/utils/confetti";
import { soundFx } from "@/utils/soundFx";

interface Screen8Props {
  onReplay: () => void;
}

export const Screen8FinalCelebration: React.FC<Screen8Props> = ({ onReplay }) => {
  const { heading, subheading, tagline, paragraph, replayBtn } = SCREEN_CONTENT.screen8;

  useEffect(() => {
    soundFx.playCelebration();
    triggerGrandCelebration();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-4 py-8 relative z-10">
      <FireworksCanvas />

      <GlassCard className="space-y-6 max-w-lg w-full relative z-20">
        {/* Cute Teddy Bears Graphic */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
        >
          <Image
            src="/images/teddy_final.jpg"
            alt="Teddy Bear holding gift and cake"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Large Celebratory Text */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-extrabold text-pink-700 font-outfit"
          >
            {heading}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl font-bold text-rose-600 font-outfit"
          >
            {subheading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl font-semibold text-amber-600 font-handwriting"
          >
            {tagline}
          </motion.p>
        </div>

        {/* Emotional Message Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 rounded-2xl bg-white/85 border border-pink-200 shadow-sm space-y-2 text-pink-900 font-medium text-sm sm:text-base leading-relaxed"
        >
          {paragraph.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </motion.div>

        {/* Replay Surprise Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pt-2"
        >
          <PrimaryButton onClick={onReplay} className="w-full">
            {replayBtn}
          </PrimaryButton>
        </motion.div>
      </GlassCard>
    </div>
  );
};
