import React from 'react';

export function CircularGauge({ score, label, size = 120, strokeWidth = 10, subtitle = "" }) {
  const normalizedScore = Math.min(100, Math.max(0, score || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  let strokeColor = "#059669"; // Emerald >= 80
  let textColor = "text-emerald-600";
  let bgBadge = "bg-emerald-50 text-emerald-700 border-emerald-200";

  if (normalizedScore < 60) {
    strokeColor = "#dc2626"; // Red
    textColor = "text-red-600";
    bgBadge = "bg-red-50 text-red-700 border-red-200";
  } else if (normalizedScore < 80) {
    strokeColor = "#d97706"; // Amber
    textColor = "text-amber-600";
    bgBadge = "bg-amber-50 text-amber-700 border-amber-200";
  }

  return (
    <div className="flex flex-col items-center justify-center p-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`text-2xl font-extrabold tracking-tight ${textColor}`}>
            {normalizedScore}
          </span>
          <span className="text-[10px] text-slate-400 font-medium font-mono">/ 100</span>
        </div>
      </div>
      <div className="mt-2 text-center">
        <p className="text-xs font-bold text-slate-800">{label}</p>
        {subtitle && <p className="text-[11px] text-slate-500 font-medium mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export function ProgressBar({ score, label, showPercentage = true }) {
  const normalizedScore = Math.min(100, Math.max(0, score || 0));

  let barColor = "bg-emerald-500";
  if (normalizedScore < 60) barColor = "bg-red-500";
  else if (normalizedScore < 80) barColor = "bg-amber-500";

  return (
    <div className="w-full">
      <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
        <span className="text-slate-700 font-semibold capitalize">{label}</span>
        {showPercentage && <span className="text-slate-500 font-mono font-bold">{normalizedScore}%</span>}
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/50">
        <div
          className={`h-full ${barColor} transition-all duration-700 ease-out rounded-full`}
          style={{ width: `${normalizedScore}%` }}
        ></div>
      </div>
    </div>
  );
}
