// app/api/comments/data.ts



export interface TicketComment {
  id: number;
  ticket_id: string; 
  user_id: string;   
  comment: string;
  created_at: string;
}

export const comments: TicketComment[] = [
  {
    id: 1,
    ticket_id: "1",
    user_id: "u1",
    comment: "I am looking into this 500 error right now.",
    created_at: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
  },
  {
    id: 2,
    ticket_id: "1",
    user_id: "u2",
    comment: "Thanks! Let me know if you need server logs.",
    created_at: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
  }
];
