// app/api/status-logs/route.ts

import { NextResponse } from 'next/server';
import { ticketLogs, TicketLog } from './data';

export async function GET() {
  return NextResponse.json(ticketLogs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newLog: TicketLog = {
      id: ticketLogs.length > 0 ? Math.max(...ticketLogs.map(l => l.id)) + 1 : 1, 
      ticket_id: body.ticket_id,
      old_status: body.old_status,
      new_status: body.new_status,
      changed_by: body.changed_by,
      changed_at: new Date().toISOString(),
    };

    ticketLogs.push(newLog);
    return NextResponse.json(newLog, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create log' }, { status: 500 });
  }
}