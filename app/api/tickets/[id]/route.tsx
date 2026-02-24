// app/api/tickets/[id]/route.ts
import { NextResponse } from 'next/server';
import { tickets } from '../data';


export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // Type as a Promise
) {
 
  const resolvedParams = await params; 
  const id = resolvedParams.id;

  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) {
    return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
  }

  return NextResponse.json(ticket);
}

// UPDATE:
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // 1. AWAIT the params first!
  const resolvedParams = await params; 
  const id = resolvedParams.id;

  const ticketIndex = tickets.findIndex((t) => t.id === id);

  if (ticketIndex === -1) {
    return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
  }

  try {
    const body = await request.json();
    
    
    const updatedTicket = {
      ...tickets[ticketIndex],
      ...body,
    };

    // Update the static array
    tickets[ticketIndex] = updatedTicket;

    return NextResponse.json(updatedTicket);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to parse request body' }, 
      { status: 400 }
    );
  }
}

// DELETE:
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const resolvedParams = await params; 
  const id = resolvedParams.id;

  const ticketIndex = tickets.findIndex((t) => t.id === id);

  if (ticketIndex === -1) {
    return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
  }

 
  tickets.splice(ticketIndex, 1);

  return NextResponse.json({ message: 'Ticket deleted successfully' });
}





