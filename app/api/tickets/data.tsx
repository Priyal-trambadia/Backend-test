// app/api/tickets/data.ts

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export const tickets: Ticket[] = [
  {
    id: "1",
    title: "Login page returns 500 error",
    description: "Users are reporting a server error when trying to log in via mobile devices.",
    status: "open",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Update profile picture bug",
    description: "Uploading a PNG image larger than 2MB fails without a user-friendly error message.",
    status: "in_progress",
    priority: "medium",
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
  },
  {
    id: "3",
    title: "Feature Request: Dark Mode",
    description: "Requesting a toggle in the user settings to enable a dark theme.",
    status: "resolved",
    priority: "low",
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
  }
];