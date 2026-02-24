import { NextResponse } from 'next/server';
import { comments, TicketComment } from './data';
import { tickets } from '../tickets/data'; 
import { users } from '../users/data';     

// GET: 
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticketId = searchParams.get('ticket_id');

  
  if (ticketId) {
    const ticketComments = comments.filter(c => c.ticket_id === ticketId);
    return NextResponse.json(ticketComments);
  }


  return NextResponse.json(comments);
}

// POST:
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
 
    if (!body.ticket_id || !body.user_id || !body.comment) {
      return NextResponse.json(
        { error: 'ticket_id, user_id, and comment are strictly required' },
        { status: 400 }
      );
    }

    
    const ticketExists = tickets.some(t => t.id === body.ticket_id);
    const userExists = users.some(u => u.id === body.user_id);

    if (!ticketExists) {
      return NextResponse.json({ error: 'Referenced ticket_id does not exist' }, { status: 404 });
    }
    if (!userExists) {
      return NextResponse.json({ error: 'Referenced user_id does not exist' }, { status: 404 });
    }

   
    const newComment: TicketComment = {
      id: comments.length > 0 ? Math.max(...comments.map(c => c.id)) + 1 : 1, // Simulate AUTO_INCREMENT
      ticket_id: body.ticket_id,
      user_id: body.user_id,
      comment: body.comment,
      created_at: new Date().toISOString(), // Simulate DEFAULT CURRENT_TIMESTAMP
    };

 
    comments.push(newComment);

    return NextResponse.json(newComment, { status: 201 });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    );
  }
}