import React from 'react';
import { Ticket } from '../types';
import { StatusBadge, PriorityBadge } from './TicketBadges';
import { X, User, Calendar, Tag, Clock, Hash, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TicketDetailModalProps {
  ticket: Ticket | null;
  onClose: () => void;
}

export const TicketDetailModal: React.FC<TicketDetailModalProps> = ({ ticket, onClose }) => {
  return (
    <AnimatePresence>
      {ticket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Motion Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col relative z-10 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top brand header bar */}
            <div className="h-1.5 bg-[#079b66]" />

            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
              <div className="space-y-1 pr-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold bg-[#079b66]/10 text-[#079b66] border border-[#079b66]/20 px-2.5 py-0.5 rounded-lg">
                    #{ticket.ticket_id}
                  </span>
                  <StatusBadge text={ticket.status} />
                  <PriorityBadge text={ticket.priority} />
                </div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-2.5 leading-snug">
                  {ticket.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
                title="Close ticket view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-700">
              {/* Metadata Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80">
                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Tag className="w-3 h-3 text-[#079b66]" /> Category
                  </p>
                  <p className="font-semibold text-slate-800">{ticket.category || 'General'}</p>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3 h-3 text-[#079b66]" /> Assigned To
                  </p>
                  <p className="font-semibold text-slate-800">{ticket.assigned_to || 'Unassigned'}</p>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3 h-3 text-[#079b66]" /> Created By
                  </p>
                  <p className="font-semibold text-slate-800">{ticket.created_by || 'Unknown'}</p>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#079b66]" /> Due Date
                  </p>
                  <p className="font-semibold text-slate-800">{ticket.due_date || 'None'}</p>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#079b66]" /> Created At
                  </p>
                  <p className="font-semibold text-slate-800">{ticket.created_at || 'N/A'}</p>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Hash className="w-3 h-3 text-[#079b66]" /> Ticket ID
                  </p>
                  <p className="font-mono font-semibold text-slate-800">{ticket.ticket_id}</p>
                </div>
              </div>

              {/* Description Box */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#079b66]" />
                  Full Ticket Details
                </h3>
                <div className="p-4 bg-slate-50/50 border border-slate-200 rounded-2xl whitespace-pre-wrap text-slate-800 leading-relaxed min-h-[120px] font-normal">
                  {ticket.description ? (
                    ticket.description
                  ) : (
                    <span className="text-slate-400 italic">No additional description was provided for this ticket.</span>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#079b66]" />
                Synced with Google Sheet API
              </span>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
