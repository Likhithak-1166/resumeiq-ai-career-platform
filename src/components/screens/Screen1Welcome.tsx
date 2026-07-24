"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";

interface Screen1WelcomeProps {
  onNext: () => void;
}

export const Screen1Welcome: React.FC<Screen1WelcomeProps> = ({ onNext }) => {
  const [showNoToast, setShowNoToast] = useState(false);

  const handleNoClick = () => {
    setShowNoToast(true);
    setTimeout(() => {
      onNext();
    }, 2000);
  };

  const { heading, subheading, yesBtn, noBtn, noToast } = SCREEN_CONTENT.screen1;

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-6">
        {/* Cute Teddy Bear Graphic */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-white/80"
        >
          <Image
            src="/images/teddy_welcome.jpg"
            alt="Teddy Bears with Birthday Cake"
            fill
            className="object-cover transform hover:scale-105 transition-transform duration-500"
            priority
          />
        </motion.div>

        {/* Heading & Subheading */}
        <div className="space-y-2">
          <motion.h1
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700 tracking-wide"
          >
            {heading}
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-base sm:text-lg text-pink-600/90 font-medium"
          >
            {subheading}
          </motion.p>
        </div>

        {/* Buttons */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
        >
          <PrimaryButton onClick={onNext} className="w-full sm:w-auto min-w-[140px]">
            {yesBtn}
          </PrimaryButton>

          <PrimaryButton
            onClick={handleNoClick}
            variant="secondary"
            className="w-full sm:w-auto min-w-[140px]"
            disabled={showNoToast}
          >
            {noBtn}
          </PrimaryButton>
        </motion.div>

        {/* No Toast Popup */}
        <AnimatePresence>
          {showNoToast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 rounded-2xl bg-pink-500 text-white font-medium text-sm sm:text-base shadow-lg shadow-pink-500/30 border border-pink-300"
            >
              {noToast.split("\n").map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
