import React from 'react';
import { Ticket } from '../types';
import { StatusBadge, PriorityBadge } from './TicketBadges';
import { User, Calendar, Tag, ChevronRight, Inbox } from 'lucide-react';
import { motion } from 'motion/react';

interface TicketTableProps {
  tickets: Ticket[];
  onSelectTicket: (ticket: Ticket) => void;
}

export const TicketTable: React.FC<TicketTableProps> = ({ tickets, onSelectTicket }) => {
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/90 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-4 w-28">Ticket ID</th>
              <th className="py-3.5 px-4 min-w-[240px]">Subject & Description</th>
              <th className="py-3.5 px-4 min-w-[130px]">Category</th>
              <th className="py-3.5 px-4 w-28">Priority</th>
              <th className="py-3.5 px-4 w-32">Status</th>
              <th className="py-3.5 px-4 min-w-[140px]">Assigned To</th>
              <th className="py-3.5 px-4 min-w-[130px]">Due Date</th>
              <th className="py-3.5 px-4 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {tickets.map((ticket, idx) => (
              <motion.tr
                key={`${ticket.ticket_id}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.03 }}
                onClick={() => onSelectTicket(ticket)}
                className="hover:bg-[#079b66]/[0.03] transition-colors cursor-pointer group"
              >
                {/* ID */}
                <td className="py-4 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                  <span className="bg-slate-100 group-hover:bg-[#079b66]/10 group-hover:text-[#079b66] px-2 py-1 rounded-md transition-colors">
                    #{ticket.ticket_id}
                  </span>
                </td>

                {/* Title & Description */}
                <td className="py-4 px-4">
                  <div className="font-bold text-slate-900 text-sm group-hover:text-[#079b66] transition-colors">
                    {ticket.title}
                  </div>
                  {ticket.description && (
                    <p className="text-slate-500 text-xs truncate max-w-md mt-0.5 leading-relaxed">
                      {ticket.description}
                    </p>
                  )}
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                    <span>Created by: {ticket.created_by || 'Unknown'}</span>
                    {ticket.created_at && <span>• {ticket.created_at}</span>}
                  </div>
                </td>

                {/* Category */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 text-slate-700 font-semibold bg-slate-100 px-2.5 py-1 rounded-lg text-[11px] border border-slate-200/80">
                    <Tag className="w-3 h-3 text-[#079b66]" />
                    {ticket.category || 'General'}
                  </span>
                </td>

                {/* Priority */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <PriorityBadge text={ticket.priority} />
                </td>

                {/* Status */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <StatusBadge text={ticket.status} />
                </td>

                {/* Assignee */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    <span className="truncate max-w-[120px]">{ticket.assigned_to || 'Unassigned'}</span>
                  </div>
                </td>

                {/* Due Date */}
                <td className="py-4 px-4 whitespace-nowrap text-slate-600 font-medium">
                  {ticket.due_date ? (
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-[#079b66]" />
                      <span>{ticket.due_date}</span>
                    </div>
                  ) : (
                    <span className="text-slate-400 font-mono text-[11px]">-</span>
                  )}
                </td>

                {/* Arrow */}
                <td className="py-4 px-4 text-slate-300 group-hover:text-[#079b66] group-hover:translate-x-1 transition-all">
                  <ChevronRight className="w-4 h-4" />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
