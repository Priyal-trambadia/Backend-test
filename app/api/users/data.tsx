// app/api/users/data.ts

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'agent' | 'customer';
  isActive: boolean;
  createdAt: string;
}

export const users: User[] = [
  {
    id: "u1",
    name: "Alice Admin",
    email: "alice@example.com",
    role: "admin",
    isActive: true,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(), // 30 days ago
  },
  {
    id: "u2",
    name: "Bob Agent",
    email: "bob@example.com",
    role: "agent",
    isActive: true,
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString(), // 15 days ago
  },
  {
    id: "u3",
    name: "Charlie Customer",
    email: "charlie@example.com",
    role: "customer",
    isActive: false,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
  }
];