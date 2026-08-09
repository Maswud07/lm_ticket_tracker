import React from 'react';

interface BadgeProps {
  text: string;
}

export const StatusBadge: React.FC<BadgeProps> = ({ text }) => {
  const normalized = (text || '').toLowerCase().trim();

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
  let dotColor = 'bg-slate-400';

  if (normalized.includes('assign')) {
    colorClasses = 'bg-blue-50 text-blue-700 border-blue-200 font-medium';
    dotColor = 'bg-blue-500';
  } else if (normalized.includes('hold')) {
    colorClasses = 'bg-purple-50 text-purple-700 border-purple-200 font-medium';
    dotColor = 'bg-purple-500';
  } else if (normalized.includes('going') || normalized.includes('progress') || normalized.includes('working') || normalized.includes('doing') || normalized.includes('wip')) {
    colorClasses = 'bg-amber-50 text-amber-800 border-amber-200 font-semibold';
    dotColor = 'bg-amber-500 animate-pulse';
  } else if (normalized.includes('solve') || normalized.includes('done') || normalized.includes('complete')) {
    colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold';
    dotColor = 'bg-emerald-500';
  } else if (normalized.includes('close')) {
    colorClasses = 'bg-slate-100 text-slate-600 border-slate-300 font-medium';
    dotColor = 'bg-slate-500';
  } else if (normalized.includes('open') || normalized.includes('new')) {
    colorClasses = 'bg-[#079b66]/10 text-[#079b66] border-[#079b66]/25 font-semibold';
    dotColor = 'bg-[#079b66] animate-pulse';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] border shadow-2xs whitespace-nowrap ${colorClasses}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotColor}`} />
      {text || 'Open'}
    </span>
  );
};

export const PriorityBadge: React.FC<BadgeProps> = ({ text }) => {
  const normalized = (text || '').toLowerCase();

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';

  if (normalized.includes('urgent') || normalized.includes('critical') || normalized.includes('p1')) {
    colorClasses = 'bg-rose-50 text-rose-700 border-rose-200 font-bold';
  } else if (normalized.includes('high') || normalized.includes('p2')) {
    colorClasses = 'bg-orange-50 text-orange-700 border-orange-200 font-semibold';
  } else if (normalized.includes('med') || normalized.includes('p3')) {
    colorClasses = 'bg-amber-50 text-amber-700 border-amber-200 font-medium';
  } else if (normalized.includes('low') || normalized.includes('p4')) {
    colorClasses = 'bg-slate-50 text-slate-600 border-slate-200 font-medium';
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] border whitespace-nowrap ${colorClasses}`}>
      {text || 'Medium'}
    </span>
  );
};
