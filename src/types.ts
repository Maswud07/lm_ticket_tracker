export interface Ticket {
  ticket_id: string | number;
  title: string;
  description: string;
  created_by: string;
  assigned_to: string;
  priority: string;
  status: string;
  due_date: string;
  category: string;
  created_at: string;
}

export type ViewMode = 'table' | 'cards';

export interface FilterState {
  search: string;
  status: string;
  priority: string;
  category: string;
}
