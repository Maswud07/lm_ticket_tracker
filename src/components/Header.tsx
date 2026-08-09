import React from 'react';
import { RefreshCw, LayoutList, LayoutGrid, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { ViewMode } from '../types';

interface HeaderProps {
  loading: boolean;
  error: string | null;
  ticketCount: number;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  loading,
  error,
  ticketCount,
  viewMode,
  onViewModeChange,
  onRefresh,
}) => {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          {/* App Title */}
          <div className="flex items-center space-x-3.5">
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-sans">
                LM Ticket tracker
              </h1>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Status indicator pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border bg-slate-50/80 border-slate-200/80 shadow-2xs">
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-[#079b66] animate-spin" />
                  <span className="text-slate-600 font-medium">Fetching Sheet...</span>
                </>
              ) : error ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                  <span className="text-rose-700 font-semibold">Connection Error</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#079b66]" />
                  <span className="text-slate-800 font-semibold">{ticketCount} Tickets</span>
                </>
              )}
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center bg-slate-100/80 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => onViewModeChange('table')}
                className={`p-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-[#079b66] shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Table View"
              >
                <LayoutList className="w-4 h-4" />
                <span className="hidden md:inline">Table</span>
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('cards')}
                className={`p-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'cards'
                    ? 'bg-white text-[#079b66] shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Cards View"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden md:inline">Cards</span>
              </button>
            </div>

            {/* Refresh Button */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#079b66] hover:bg-[#058054] active:bg-[#046e48] text-white transition-all shadow-sm shadow-[#079b66]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </motion.button>
          </div>

        </div>
      </div>
    </header>
  );
};
