"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { proceduralAudio } from "@/utils/proceduralAudio";
import { soundFx } from "@/utils/soundFx";

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  useEffect(() => {
    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    const newIsPlaying = proceduralAudio.toggle();
    const muted = soundFx.toggleMute();
    setIsPlaying(newIsPlaying);
    setIsMuted(muted);
    setShowTooltip(false);
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 select-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 backdrop-blur-md text-pink-700 border border-pink-200 shadow-lg hidden sm:block"
          >
            🎵 Tap for soft music & sound
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleToggle}
        className={`p-3 rounded-full shadow-lg backdrop-blur-md border transition-all duration-300 flex items-center justify-center ${
          isPlaying && !isMuted
            ? "bg-pink-500/90 text-white border-pink-300 shadow-pink-300/50 animate-pulse"
            : "bg-white/80 text-pink-600 border-white/80 hover:bg-white"
        }`}
        aria-label="Toggle Background Music and Sounds"
      >
        {isPlaying && !isMuted ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400" />
        )}
      </motion.button>
    </div>
  );
};
