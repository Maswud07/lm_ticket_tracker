import { API_URL } from '../config';
import { Ticket } from '../types';

/**
 * Fetches ticket data from the backend server proxy or directly from Google Apps Script.
 */
export async function fetchTickets(): Promise<Ticket[]> {
  console.log(`[API Service] Requesting tickets...`);

  let res: Response;
  try {
    res = await fetch('/api/tickets', { method: 'GET' });
  } catch (netErr: any) {
    console.error('[API Service Net Error]:', netErr);
    throw new Error('Unable to connect to backend service. Please check your connection and try again.');
  }

  const jsonResponse = await res.json().catch(() => null);

  if (!res.ok) {
    const errorMsg = jsonResponse && typeof jsonResponse === 'object' && 'error' in jsonResponse
      ? String((jsonResponse as any).error)
      : `Server returned HTTP ${res.status}: ${res.statusText}`;
    throw new Error(errorMsg);
  }

  console.log('[API Response Logged for Testing]:', jsonResponse);

  // Standardize array extraction regardless of Google Apps Script wrapper structure
  let rawTickets: unknown[] = [];

  if (Array.isArray(jsonResponse)) {
    rawTickets = jsonResponse;
  } else if (jsonResponse && typeof jsonResponse === 'object') {
    const obj = jsonResponse as Record<string, unknown>;
    if (Array.isArray(obj.tickets)) {
      rawTickets = obj.tickets;
    } else if (Array.isArray(obj.data)) {
      rawTickets = obj.data;
    } else if (Array.isArray(obj.result)) {
      rawTickets = obj.result;
    } else if (Array.isArray(obj.items)) {
      rawTickets = obj.items;
    } else {
      // If it's a single object that looks like a ticket
      if (obj.ticket_id || obj.title) {
        rawTickets = [obj];
      }
    }
  }

  // Normalize ticket fields with flexible key matching and guarantee unique ticket_id keys
  const idCounts = new Map<string, number>();

  const tickets: Ticket[] = rawTickets.map((item: any, index: number) => {
    // Helper to get value matching keys case-insensitively or with spaces/underscores
    const getVal = (...keys: string[]) => {
      if (!item || typeof item !== 'object') return undefined;
      for (const k of keys) {
        if (item[k] !== undefined && item[k] !== null && item[k] !== '') return item[k];
      }
      // Case-insensitive lookup fallback
      const itemKeys = Object.keys(item);
      for (const k of keys) {
        const cleanK = k.toLowerCase().replace(/[\s_]/g, '');
        const matchKey = itemKeys.find(ik => ik.toLowerCase().replace(/[\s_]/g, '') === cleanK);
        if (matchKey && item[matchKey] !== undefined && item[matchKey] !== null && item[matchKey] !== '') {
          return item[matchKey];
        }
      }
      return undefined;
    };

    const formatDateOnly = (val: unknown): string => {
      if (!val) return '';
      const str = String(val).trim();
      if (!str) return '';
      if (str.includes('T')) {
        const datePart = str.split('T')[0];
        if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
          return datePart;
        }
      }
      const d = new Date(str);
      if (!isNaN(d.getTime())) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      }
      return str;
    };

    const rawId = String(getVal('ticket_id', 'id', 'ticketId', 'TICKET ID', 'TICKET_ID') ?? `TCK-${index + 1}`).trim();
    let finalId = rawId;
    const count = idCounts.get(rawId) || 0;
    if (count > 0) {
      finalId = `${rawId}-${count + 1}`;
    }
    idCounts.set(rawId, count + 1);

    return {
      ticket_id: finalId,
      title: String(getVal('title', 'subject', 'name', 'TITLE', 'SUBJECT') ?? 'Untitled Ticket'),
      description: String(getVal('description', 'details', 'summary', 'DESCRIPTION', 'DETAILS') ?? ''),
      created_by: String(getVal('created_by', 'createdBy', 'author', 'reporter', 'CREATED BY', 'CREATED_BY') ?? 'Unknown'),
      assigned_to: String(getVal('assigned_to', 'assignedTo', 'assignee', 'ASSIGNEE', 'ASSIGNED TO', 'ASSIGNED_TO') ?? 'Unassigned'),
      priority: String(getVal('priority', 'PRIORITY') ?? 'Medium'),
      status: String(getVal('status', 'STATUS') ?? 'Open'),
      due_date: formatDateOnly(getVal('due_date', 'dueDate', 'due', 'DUE DATE', 'DUE_DATE')),
      category: String(getVal('category', 'type', 'CATEGORY', 'TYPE') ?? 'General'),
      created_at: formatDateOnly(getVal('created_at', 'createdAt', 'date', 'CREATED AT', 'CREATED_AT')),
    };
  });

  console.log(`[API Service] Successfully parsed ${tickets.length} tickets:`, tickets);
  return tickets;
}
