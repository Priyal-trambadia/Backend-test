// app/api/ticketslogs/data.ts

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface TicketLog {
  id: number;
  ticket_id: string;
  old_status: TicketStatus;
  new_status: TicketStatus;
  changed_by: string;
  changed_at: string;
}


export const ticketLogs: TicketLog[] = [
  {
    id: 1,
    ticket_id: "1",
    old_status: "OPEN",
    new_status: "IN_PROGRESS",
    changed_by: "u1",
    changed_at: new Date().toISOString(),
  }
];