import React from 'react';
import { Ticket } from '../types';
import { Ticket as TicketIcon, UserCheck, PlayCircle, PauseCircle, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsOverviewProps {
  tickets: Ticket[];
  activeStatusFilter: string;
  onSelectStatus: (status: string) => void;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  tickets,
  activeStatusFilter,
  onSelectStatus,
}) => {
  const total = tickets.length;

  const countByStatus = (matcher: (s: string) => boolean) => {
    return tickets.filter((t) => matcher((t.status || '').toLowerCase().trim())).length;
  };

  const assignedCount = countByStatus((s) => s.includes('assign'));
  const onGoingCount = countByStatus((s) => s.includes('going') || s.includes('progress') || s.includes('working') || s.includes('wip'));
  const onHoldCount = countByStatus((s) => s.includes('hold') || s.includes('pause'));
  const solvedCount = countByStatus((s) => s.includes('solve') || s.includes('resolve') || s.includes('done'));
  const closedCount = countByStatus((s) => s.includes('close'));

  const stats = [
    {
      id: '',
      label: 'Total Tickets',
      value: total,
      icon: TicketIcon,
      bgColor: 'bg-slate-100',
      iconColor: 'text-slate-700',
      activeBorder: 'border-[#079b66] ring-2 ring-[#079b66]/20 bg-[#079b66]/5',
      accentColor: 'text-[#079b66]',
    },
    {
      id: 'Assigned',
      label: 'Assigned',
      value: assignedCount,
      icon: UserCheck,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      activeBorder: 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50',
      accentColor: 'text-blue-600',
    },
    {
      id: 'On Going',
      label: 'On Going',
      value: onGoingCount,
      icon: PlayCircle,
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      activeBorder: 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-50/50',
      accentColor: 'text-amber-600',
    },
    {
      id: 'On Hold',
      label: 'On Hold',
      value: onHoldCount,
      icon: PauseCircle,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      activeBorder: 'border-purple-500 ring-2 ring-purple-500/20 bg-purple-50/50',
      accentColor: 'text-purple-600',
    },
    {
      id: 'Solved',
      label: 'Solved',
      value: solvedCount,
      icon: CheckCircle2,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      activeBorder: 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50/50',
      accentColor: 'text-emerald-600',
    },
    {
      id: 'Closed',
      label: 'Closed',
      value: closedCount,
      icon: Lock,
      bgColor: 'bg-slate-100',
      iconColor: 'text-slate-600',
      activeBorder: 'border-slate-500 ring-2 ring-slate-500/20 bg-slate-100/50',
      accentColor: 'text-slate-700',
    },
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#079b66]" />
          <span>Status Dashboard (Click card to filter)</span>
        </h3>
        {activeStatusFilter && (
          <button
            onClick={() => onSelectStatus('')}
            className="text-xs font-bold text-[#079b66] hover:underline cursor-pointer"
          >
            Clear Filter ({activeStatusFilter})
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((stat, idx) => {
          const IconComponent = stat.icon;
          const normActive = activeStatusFilter.toLowerCase().trim();
          const normStat = stat.id.toLowerCase().trim();

          const isSelected =
            stat.id === ''
              ? !activeStatusFilter
              : normActive === normStat ||
                (normStat === 'on going' && (normActive.includes('going') || normActive.includes('progress'))) ||
                (normStat === 'solved' && (normActive.includes('solve') || normActive.includes('resolve')));

          return (
            <motion.button
              key={stat.label}
              type="button"
              onClick={() => onSelectStatus(isSelected && stat.id !== '' ? '' : stat.id)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected
                  ? stat.activeBorder
                  : 'bg-white border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-500 tracking-tight">{stat.label}</span>
                <div className={`p-1.5 rounded-lg ${stat.bgColor} ${stat.iconColor} group-hover:scale-105 transition-transform`}>
                  <IconComponent className="w-3.5 h-3.5" />
                </div>
              </div>
              <p className={`text-xl font-black tracking-tight ${stat.accentColor}`}>
                {stat.value}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
