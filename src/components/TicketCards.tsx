import React from 'react';
import { Ticket } from '../types';
import { StatusBadge, PriorityBadge } from './TicketBadges';
import { User, Calendar, Tag, Clock, Inbox, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TicketCardsProps {
  tickets: Ticket[];
  onSelectTicket: (ticket: Ticket) => void;
}

export const TicketCards: React.FC<TicketCardsProps> = ({ tickets, onSelectTicket }) => {
  if (tickets.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/90 p-12 text-center shadow-xs">
        <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-sm font-bold text-slate-700">No Tickets Match Search Filters</h3>
        <p className="text-xs text-slate-400 mt-1">Try resetting or modifying your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
      {tickets.map((ticket, idx) => (
        <motion.div
          key={`${ticket.ticket_id}-${idx}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: idx * 0.04 }}
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onSelectTicket(ticket)}
          className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-[#079b66]/30 transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
        >
          {/* Subtle brand top accent bar on hover */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#079b66] opacity-0 group-hover:opacity-100 transition-opacity" />

          <div>
            {/* Header badges */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 group-hover:bg-[#079b66]/10 group-hover:text-[#079b66] px-2.5 py-0.5 rounded-lg transition-colors">
                #{ticket.ticket_id}
              </span>
              <div className="flex items-center gap-1.5">
                <PriorityBadge text={ticket.priority} />
                <StatusBadge text={ticket.status} />
              </div>
            </div>

            {/* Title */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-bold text-slate-900 text-base group-hover:text-[#079b66] transition-colors line-clamp-2 leading-snug">
                {ticket.title}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#079b66] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
            </div>

            {/* Category tag */}
            {ticket.category && (
              <div className="mb-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-200/80 px-2.5 py-0.5 rounded-md">
                  <Tag className="w-3 h-3 text-[#079b66]" />
                  {ticket.category}
                </span>
              </div>
            )}

            {/* Description */}
            {ticket.description && (
              <p className="text-slate-600 text-xs line-clamp-3 mb-4 leading-relaxed font-normal">
                {ticket.description}
              </p>
            )}
          </div>

          {/* Footer Metadata */}
          <div className="pt-3.5 border-t border-slate-100 text-xs text-slate-500 space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate max-w-[130px]">{ticket.assigned_to || 'Unassigned'}</span>
              </span>
              {ticket.due_date && (
                <span className="flex items-center gap-1 text-slate-600 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#079b66]" />
                  <span>{ticket.due_date}</span>
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium pt-0.5">
              <span>By: {ticket.created_by || 'Unknown'}</span>
              {ticket.created_at && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{ticket.created_at}</span>
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
