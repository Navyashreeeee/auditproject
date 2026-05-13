"use client";

import { motion } from "framer-motion";

export function HealthScore({ score }: { score: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = "text-green-500";
  let bg = "text-green-50";
  let text = "Highly optimized";
  if (score < 90 && score >= 70) {
    color = "text-amber-500";
    bg = "text-amber-50";
    text = "Moderate overspending";
  } else if (score < 70) {
    color = "text-red-500";
    bg = "text-red-50";
    text = "Significant inefficiency";
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">AI Spend Health Score</h3>
      
      <div className="relative flex items-center justify-center w-40 h-40">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
          <circle
            className={bg}
            strokeWidth="12"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="70"
            cy="70"
          />
          <motion.circle
            className={color}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="70"
            cy="70"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-4xl font-bold text-slate-900"
          >
            {score}
          </motion.span>
          <span className="text-xs text-slate-500">/ 100</span>
        </div>
      </div>
      
      <div className={`mt-6 px-4 py-1.5 rounded-full text-sm font-medium ${bg.replace('text-', 'bg-')} ${color}`}>
        {text}
      </div>
    </div>
  );
}
