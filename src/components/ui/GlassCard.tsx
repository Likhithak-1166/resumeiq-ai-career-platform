"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-card rounded-3xl p-6 sm:p-8 max-w-md w-full mx-auto relative overflow-hidden text-center z-10 ${className}`}
    >
      {/* Soft internal gradient ambient glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-pink-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-rose-300/30 rounded-full blur-3xl pointer-events-none" />
      
      {children}
    </motion.div>
  );
};
