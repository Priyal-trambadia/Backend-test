// app/api/ticketslogs/[id]/route.ts

import { NextResponse } from 'next/server';

import { ticketLogs } from '../data';

// READ ONE
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const logId = parseInt(resolvedParams.id);

  const log = ticketLogs.find((l) => l.id === logId);

  if (!log) {
    return NextResponse.json({ error: 'Ticket log not found' }, { status: 404 });
  }

  return NextResponse.json(log);
}

// UPDATE
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const logId = parseInt(resolvedParams.id);
  const logIndex = ticketLogs.findIndex((l) => l.id === logId);

  if (logIndex === -1) {
    return NextResponse.json({ error: 'Ticket log not found' }, { status: 404 });
  }

  try {
    const body = await request.json();

    const updatedLog = {
      ...ticketLogs[logIndex],
      ...body,
    };

    ticketLogs[logIndex] = updatedLog;

    return NextResponse.json(updatedLog);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update ticket log' }, { status: 400 });
  }
}

// DELETE
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const logId = parseInt(resolvedParams.id);
  const logIndex = ticketLogs.findIndex((l) => l.id === logId);

  if (logIndex === -1) {
    return NextResponse.json({ error: 'Ticket log not found' }, { status: 404 });
  }

  ticketLogs.splice(logIndex, 1);

  return NextResponse.json({ message: 'Ticket log deleted successfully' }, { status: 200 });
}
