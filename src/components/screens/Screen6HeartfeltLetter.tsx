"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SCREEN_CONTENT } from "@/config/content";
import { soundFx } from "@/utils/soundFx";

interface Screen6Props {
  onNext: () => void;
}

export const Screen6HeartfeltLetter: React.FC<Screen6Props> = ({ onNext }) => {
  const { heading, subheading, tapToOpen, letterText, continueBtn } = SCREEN_CONTENT.screen6;
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    soundFx.playPaperOpen();
  };

  // Typewriter effect
  useEffect(() => {
    if (!isOpen) return;

    let index = 0;
    const speed = 35; // ms per char

    const timer = setInterval(() => {
      if (index < letterText.length) {
        setDisplayedText(letterText.slice(0, index + 1));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [isOpen, letterText]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      <GlassCard className="space-y-5 max-w-lg w-full">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-pink-700">
            {heading}
          </h2>
          <p className="text-sm text-pink-600/90 font-medium">
            {subheading}
          </p>
        </div>

        {/* Envelope Container */}
        <div className="my-2 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenEnvelope}
                className="w-64 h-44 sm:w-72 sm:h-48 rounded-2xl bg-gradient-to-br from-pink-300 via-rose-300 to-pink-400 border-2 border-white shadow-xl flex flex-col items-center justify-center relative cursor-pointer group select-none overflow-hidden"
              >
                {/* Envelope Flap visual */}
                <div className="absolute top-0 inset-x-0 h-24 bg-pink-200/90 [clip-path:polygon(0_0,100%_0,50%_100%)] shadow-md group-hover:bg-pink-100 transition-colors" />

                {/* Heart Wax Seal */}
                <div className="z-10 p-3.5 rounded-full bg-rose-500 text-white shadow-lg border-2 border-white animate-bounce">
                  <Heart className="w-6 h-6 fill-white" />
                </div>

                <span className="z-10 mt-3 font-semibold text-pink-800 text-sm bg-white/70 px-3 py-1 rounded-full backdrop-blur-sm shadow-sm">
                  {tapToOpen}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="open-letter"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full p-6 sm:p-8 rounded-3xl bg-pink-50/90 border border-pink-200 shadow-xl text-left max-h-[380px] overflow-y-auto"
              >
                <div className="whitespace-pre-line font-handwriting text-xl sm:text-2xl text-pink-900 leading-relaxed tracking-wide">
                  {displayedText}
                  {!isTypingComplete && (
                    <span className="animate-pulse text-pink-500 font-bold">|</span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Continue Button */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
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
