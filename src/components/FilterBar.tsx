import React, { useState, useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown, Check } from 'lucide-react';
import { FilterState, Ticket } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  tickets: Ticket[];
  filteredCount: number;
  totalCount: number;
}

interface CustomDropdownProps {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (val: string) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  value,
  options,
  placeholder,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedDisplay = value || placeholder;

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#079b66]/30 ${
          value
            ? 'bg-[#079b66]/10 text-[#079b66] border-[#079b66]/30 shadow-2xs'
            : 'bg-slate-50 border-slate-200/90 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300'
        }`}
      >
        <span className="truncate max-w-[140px]">{selectedDisplay}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#079b66]' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute left-0 sm:right-0 sm:left-auto mt-1.5 w-48 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xl z-50 p-1.5 overflow-hidden"
          >
            <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-xs rounded-xl font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  !value ? 'bg-[#079b66]/10 text-[#079b66] font-bold' : 'text-slate-600 hover:bg-slate-100/80'
                }`}
              >
                <span>{placeholder}</span>
                {!value && <Check className="w-3.5 h-3.5 text-[#079b66]" />}
              </button>

              {options.map((opt) => {
                const isSelected = value.toLowerCase() === opt.toLowerCase();
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-xl font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#079b66]/10 text-[#079b66] font-bold'
                        : 'text-slate-700 hover:bg-slate-100/80'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#079b66] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onChange,
  tickets,
  filteredCount,
  totalCount,
}) => {
  const categories = Array.from(new Set(tickets.map((t) => t.category).filter(Boolean))).sort();
  const priorities = Array.from(new Set(tickets.map((t) => t.priority).filter(Boolean))).sort();
  
  // Combine dataset statuses with the 5 standard statuses
  const standardStatuses = ['Assigned', 'On Going', 'On Hold', 'Solved', 'Closed'];
  const rawStatuses = tickets.map((t) => t.status).filter(Boolean);
  const statuses = Array.from(new Set([...standardStatuses, ...rawStatuses])).sort();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, search: e.target.value });
  };

  const handleClear = () => {
    onChange({
      search: '',
      status: '',
      priority: '',
      category: '',
    });
  };

  const hasActiveFilters = Boolean(filters.search || filters.status || filters.priority || filters.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-white p-4.5 rounded-2xl border border-slate-200/90 shadow-xs mb-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search tickets by ID, title, description, or assigned person..."
            className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#079b66]/30 focus:border-[#079b66] transition-all text-slate-800 placeholder-slate-400 font-medium"
          />
          {filters.search && (
            <button
              onClick={() => onChange({ ...filters, search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium pr-1 hidden sm:flex">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#079b66]" />
            <span>Filter:</span>
          </div>

          {/* Custom Status Dropdown */}
          <CustomDropdown
            label="Status"
            value={filters.status}
            options={statuses}
            placeholder="All Statuses"
            onChange={(val) => onChange({ ...filters, status: val })}
          />

          {/* Custom Priority Dropdown */}
          <CustomDropdown
            label="Priority"
            value={filters.priority}
            options={priorities}
            placeholder="All Priorities"
            onChange={(val) => onChange({ ...filters, priority: val })}
          />

          {/* Custom Category Dropdown */}
          {categories.length > 0 && (
            <CustomDropdown
              label="Category"
              value={filters.category}
              options={categories}
              placeholder="All Categories"
              onChange={(val) => onChange({ ...filters, category: val })}
            />
          )}

          {/* Clear Filters */}
          {hasActiveFilters && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleClear}
              className="px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Result Indicator Badge */}
      {hasActiveFilters && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#079b66]" />
            Filtered results: <strong className="text-slate-900">{filteredCount}</strong> of <strong className="text-slate-900">{totalCount}</strong> tickets
          </span>
        </div>
      )}
    </motion.div>
  );
};

