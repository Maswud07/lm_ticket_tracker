import React from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Top Banner Indicator */}
      <div className="bg-[#079b66]/10 border border-[#079b66]/20 rounded-2xl p-4 flex items-center justify-center gap-3 text-[#079b66] shadow-2xs">
        <RefreshCw className="w-5 h-5 animate-spin" />
        <span className="font-bold text-xs sm:text-sm flex items-center gap-1.5">
          Connecting to Rooya LM Apps Script Backend...
          <Sparkles className="w-4 h-4 hidden sm:inline" />
        </span>
      </div>

      {/* Stats Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 animate-pulse">
            <div className="h-3 bg-slate-200 rounded-md w-24"></div>
            <div className="h-8 bg-slate-200 rounded-lg w-16"></div>
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs animate-pulse">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <div className="h-4 bg-slate-200 rounded-md w-36"></div>
          <div className="h-4 bg-slate-200 rounded-md w-24"></div>
        </div>
        <div className="divide-y divide-slate-100 p-5 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between gap-4 py-2">
              <div className="h-4 bg-slate-200 rounded-md w-16"></div>
              <div className="h-4 bg-slate-200 rounded-md flex-1"></div>
              <div className="h-4 bg-slate-200 rounded-md w-24"></div>
              <div className="h-4 bg-slate-200 rounded-md w-20"></div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
