// app/api/tickets/route.ts
import { NextResponse } from 'next/server';
import { tickets, Ticket } from './data';

// GET 
export async function GET() {
  return NextResponse.json(tickets);
}

// POST 
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    
    const newTicket: Ticket = {
      id: Math.random().toString(36).substring(2, 9), // Simple ID generation
      title: body.title,
      description: body.description,
      status: body.status || 'open',
      priority: body.priority || 'medium',
      createdAt: new Date().toISOString(),
    };

    
    tickets.push(newTicket);

   
    return NextResponse.json(newTicket, { status: 201 });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create ticket' },
      { status: 500 }
    );
  }
}
