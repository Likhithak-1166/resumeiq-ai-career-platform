"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="fixed top-4 left-4 z-40 flex items-center gap-1.5 bg-white/70 backdrop-blur-md px-3.5 py-2 rounded-full border border-pink-200 shadow-sm">
      {Array.from({ length: totalSteps }).map((_, idx) => {
        const stepNum = idx + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <motion.div
            key={idx}
            initial={false}
            animate={{
              width: isActive ? 20 : 8,
              backgroundColor: isActive
                ? "#ec4899"
                : isCompleted
                ? "#f472b6"
                : "#fbcfe8",
            }}
            transition={{ duration: 0.3 }}
            className="h-2 rounded-full"
          />
        );
      })}
      <span className="text-xs font-semibold text-pink-600 ml-1.5">
        {currentStep}/{totalSteps}
      </span>
    </div>
  );
};
