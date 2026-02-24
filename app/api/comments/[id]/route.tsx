// app/api/comments/[id]/route.ts
import { NextResponse } from 'next/server';
import { comments } from '../data';
// READ ONE
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const commentId = parseInt(resolvedParams.id); // Comment IDs are numbers

  const comment = comments.find((c) => c.id === commentId);

  if (!comment) {
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }

  return NextResponse.json(comment);
}

// UPDATE
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const commentId = parseInt(resolvedParams.id);
  const commentIndex = comments.findIndex((c) => c.id === commentId);

  if (commentIndex === -1) {
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }

  try {
    const body = await request.json();

    if (!body.comment) {
      return NextResponse.json({ error: 'Comment text is required' }, { status: 400 });
    }

    comments[commentIndex].comment = body.comment;

    return NextResponse.json(comments[commentIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to parse request body' }, { status: 400 });
  }
}

// DELETE
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const commentId = parseInt(resolvedParams.id);
  const commentIndex = comments.findIndex((c) => c.id === commentId);

  if (commentIndex === -1) {
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }

  comments.splice(commentIndex, 1);

  return NextResponse.json({ message: 'Comment deleted successfully' });
}








