"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Heart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const heartCount = 20;
    const generatedHearts: Heart[] = Array.from({ length: heartCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      size: Math.random() * 24 + 14, // px
      duration: Math.random() * 8 + 8, // seconds
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.3,
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: "115vh", x: `${h.x}vw`, opacity: 0, scale: 0.5 }}
          animate={{
            y: "-15vh",
            opacity: [0, h.opacity, h.opacity, 0],
            rotate: [0, 15, -15, 0],
            scale: [0.5, 1, 0.9, 1.1],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "easeInOut",
          }}
          className="absolute text-pink-300 drop-shadow-sm select-none"
          style={{ fontSize: `${h.size}px` }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};
