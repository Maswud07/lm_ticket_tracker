import React, { useState, useEffect, useCallback } from 'react';
import { Ticket, ViewMode, FilterState } from './types';
import { fetchTickets } from './services/api';
import { Header } from './components/Header';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { TicketTable } from './components/TicketTable';
import { TicketCards } from './components/TicketCards';
import { TicketDetailModal } from './components/TicketDetailModal';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorMessage } from './components/ErrorMessage';
import { motion } from 'motion/react';
import { Database, RefreshCw } from 'lucide-react';

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: '',
    priority: '',
    category: '',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTickets();
      setTickets(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred while fetching tickets.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Client-side filtering logic
  const filteredTickets = tickets.filter((ticket) => {
    // Search filter
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      const matchesSearch =
        String(ticket.ticket_id).toLowerCase().includes(q) ||
        ticket.title.toLowerCase().includes(q) ||
        ticket.description.toLowerCase().includes(q) ||
        ticket.created_by.toLowerCase().includes(q) ||
        ticket.assigned_to.toLowerCase().includes(q) ||
        ticket.category.toLowerCase().includes(q);

      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status) {
      const fs = filters.status.toLowerCase().trim();
      const ts = (ticket.status || '').toLowerCase().trim();

      if (fs === 'on going' || fs === 'in progress' || fs === 'ongoing') {
        const match = ts.includes('going') || ts.includes('progress') || ts.includes('working') || ts.includes('wip');
        if (!match) return false;
      } else if (fs === 'solved' || fs === 'resolved') {
        const match = ts.includes('solve') || ts.includes('resolve') || ts.includes('done');
        if (!match) return false;
      } else if (fs === 'assigned') {
        const match = ts.includes('assign');
        if (!match) return false;
      } else if (fs === 'on hold' || fs === 'hold') {
        const match = ts.includes('hold') || ts.includes('pause');
        if (!match) return false;
      } else if (fs === 'closed') {
        const match = ts.includes('close');
        if (!match) return false;
      } else if (ts !== fs) {
        return false;
      }
    }

    // Priority filter
    if (filters.priority && ticket.priority.toLowerCase() !== filters.priority.toLowerCase()) {
      return false;
    }

    // Category filter
    if (filters.category && ticket.category.toLowerCase() !== filters.category.toLowerCase()) {
      return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen hero text-slate-800 font-sans flex flex-col antialiased">
      {/* Top Header Navigation */}
      <Header
        loading={loading}
        error={error}
        ticketCount={tickets.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onRefresh={loadData}
      />

      {/* Main Page Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorMessage error={error} onRetry={loadData} />
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            {/* Top Stat Cards */}
            <StatsOverview
              tickets={tickets}
              activeStatusFilter={filters.status}
              onSelectStatus={(st) => setFilters((prev) => ({ ...prev, status: st }))}
            />

            {/* Filter & Search Bar */}
            <FilterBar
              filters={filters}
              onChange={setFilters}
              tickets={tickets}
              filteredCount={filteredTickets.length}
              totalCount={tickets.length}
            />

            {/* Empty State when 0 tickets returned */}
            {tickets.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-12 text-center shadow-xs my-6">
                <div className="w-14 h-14 bg-[#079b66]/10 text-[#079b66] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Database className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">No Tickets Returned</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
                  The API connection succeeded, but your sheet currently contains no records. Add row entries to your sheet to display them here.
                </p>
                <button
                  onClick={loadData}
                  className="mt-5 px-5 py-2.5 bg-[#079b66] hover:bg-[#058054] text-white text-xs font-bold rounded-xl transition-all shadow-xs inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reload Dataset</span>
                </button>
              </div>
            ) : viewMode === 'table' ? (
              <TicketTable tickets={filteredTickets} onSelectTicket={setSelectedTicket} />
            ) : (
              <TicketCards tickets={filteredTickets} onSelectTicket={setSelectedTicket} />
            )}
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-300/60 bg-white/40 backdrop-blur-xs py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#079b66]" />
            <span>LM Ticket tracker</span>
            <span>• Read-Only Mode</span>
          </div>
        </div>
      </footer>

      {/* Read-Only Ticket Detail Modal */}
      <TicketDetailModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
    </div>
  );
}
