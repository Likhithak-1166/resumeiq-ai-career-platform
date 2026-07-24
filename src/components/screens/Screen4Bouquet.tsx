"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";

interface Screen4Props {
  onNext: () => void;
}

export const Screen4Bouquet: React.FC<Screen4Props> = ({ onNext }) => {
  const { heading, subheading, message, continueBtn } = SCREEN_CONTENT.screen4;

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-6 max-w-md">
        <div className="space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700"
          >
            {heading}
          </motion.h2>
          <p className="text-sm sm:text-base text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* Rose Bouquet Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: "spring" }}
          className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 group"
        >
          <Image
            src="/images/rose_bouquet.jpg"
            alt="Beautiful Red Rose Bouquet"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            priority
          />
          {/* Subtle floating heart overlay on hover */}
          <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-2xl bg-white/80 border border-pink-200 shadow-sm"
        >
          <p className="text-xl sm:text-2xl font-bold text-rose-600 font-handwriting">
            {message}
          </p>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PrimaryButton onClick={onNext} className="w-full">
            {continueBtn}
          </PrimaryButton>
        </motion.div>
      </GlassCard>
    </div>
  );
};
