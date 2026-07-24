"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { MEMORY_PHOTOS } from "@/config/photos";

interface Screen5Props {
  onNext: () => void;
}

export const Screen5SweetMemories: React.FC<Screen5Props> = ({ onNext }) => {
  const { heading, subheading, continueBtn } = SCREEN_CONTENT.screen5;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < MEMORY_PHOTOS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const currentPhoto = MEMORY_PHOTOS[currentIndex];
  const isLastCard = currentIndex === MEMORY_PHOTOS.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-5 max-w-md w-full">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700">
            {heading}
          </h2>
          <p className="text-sm text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* Swipeable / Navigable Card Gallery */}
        <div className="relative w-full h-80 sm:h-96 flex items-center justify-center my-2 select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhoto.id}
              initial={{ opacity: 0, scale: 0.85, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.85, x: -50 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40 && currentIndex < MEMORY_PHOTOS.length - 1) {
                  handleNext();
                } else if (info.offset.x > 40 && currentIndex > 0) {
                  handlePrev();
                }
              }}
              className="w-full h-full p-4 rounded-3xl bg-white/90 border border-pink-200 shadow-xl flex flex-col items-center justify-between cursor-grab active:cursor-grabbing"
            >
              {/* Photo Container - Cleanly Fits Full Photo & Face inside Rectangle with Ambient Backdrop */}
              <div className="relative w-full flex-1 my-2 rounded-2xl overflow-hidden shadow-inner bg-gradient-to-b from-pink-50 to-rose-100/70 border border-pink-200/80 flex items-center justify-center min-h-[220px]">
                {/* Soft Ambient Color Fill for Rectangle Corners */}
                <Image
                  src={currentPhoto.photoUrl}
                  alt=""
                  fill
                  className="object-cover blur-xl opacity-35 scale-110 pointer-events-none"
                />
                {/* Full Uncropped Photo - 100% Correct Fit */}
                <Image
                  src={currentPhoto.photoUrl}
                  alt={currentPhoto.alt}
                  fill
                  className="object-contain z-10 p-1.5 drop-shadow-sm"
                  priority
                />
              </div>

              {/* Caption */}
              <div className="pt-2 text-center">
                <p className="text-lg font-bold text-pink-700 font-outfit">
                  {currentPhoto.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Arrow Buttons */}
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="absolute left-2 z-20 p-2 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 text-pink-600 shadow-md hover:bg-white transition-all"
              aria-label="Previous Memory"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {currentIndex < MEMORY_PHOTOS.length - 1 && (
            <button
              onClick={handleNext}
              className="absolute right-2 z-20 p-2 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 text-pink-600 shadow-md hover:bg-white transition-all"
              aria-label="Next Memory"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Dots Indicator */}
        <div className="flex items-center justify-center gap-2">
          {MEMORY_PHOTOS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-6 bg-pink-500"
                  : "w-2.5 bg-pink-200 hover:bg-pink-300"
              }`}
              aria-label={`Go to memory ${idx + 1}`}
            />
          ))}
        </div>

        {/* Continue Button */}
        <div className="pt-2">
          <PrimaryButton onClick={onNext} className="w-full">
            {isLastCard ? continueBtn : "Continue 💖"}
          </PrimaryButton>
        </div>
      </GlassCard>
    </div>
  );
};
