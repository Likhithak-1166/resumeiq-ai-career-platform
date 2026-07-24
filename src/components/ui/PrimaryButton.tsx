"use client";

import React from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/utils/soundFx";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const handleClick = () => {
    soundFx.playPaperOpen();
    onClick();
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "secondary":
        return "bg-white/80 hover:bg-white text-pink-600 border border-pink-200 shadow-md";
      case "outline":
        return "bg-transparent hover:bg-pink-100/50 text-pink-600 border border-pink-300";
      case "primary":
      default:
        return "glass-button text-white font-semibold shadow-lg shadow-pink-400/30";
    }
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.04, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={handleClick}
      disabled={disabled}
      className={`px-6 py-3.5 rounded-full text-base sm:text-lg transition-all duration-200 flex items-center justify-center gap-2 select-none cursor-pointer ${getVariantStyles()} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </motion.button>
  );
};
