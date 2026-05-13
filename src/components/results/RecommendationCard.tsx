"use client";

import { useState } from "react";
import { Recommendation } from "@/lib/auditEngine";
import { ChevronDown, ChevronUp, AlertCircle, TrendingDown, Scissors, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function RecommendationCard({ rec }: { rec: Recommendation }) {
  const [expanded, setExpanded] = useState(false);

  const getIcon = () => {
    switch (rec.type) {
      case "downgrade": return <TrendingDown className="w-5 h-5 text-blue-500" />;
      case "cancel": return <Scissors className="w-5 h-5 text-red-500" />;
      case "consolidate": return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case "consultation": return <MessageSquare className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div 
        className="p-5 cursor-pointer flex items-center justify-between"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
            {getIcon()}
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 text-sm md:text-base">{rec.tool}: {rec.action}</h4>
            <div className="text-xs text-slate-500 mt-1">
              {rec.savingsMonthly > 0 ? `Save $${rec.savingsMonthly}/mo` : "Action required"}
            </div>
          </div>
        </div>
        <div className="text-slate-400">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-100"
          >
            <div className="p-5 bg-slate-50/50">
              <h5 className="text-sm font-medium text-slate-700 mb-2">Why this recommendation?</h5>
              <p className="text-sm text-slate-600 leading-relaxed">{rec.explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
