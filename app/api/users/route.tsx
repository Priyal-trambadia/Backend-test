// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { users, User } from './data';

// GET 
export async function GET() {
  return NextResponse.json(users);
}

// POST 
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

   
    const emailExists = users.some(u => u.email === body.email);
    if (emailExists) {
      return NextResponse.json(
        { error: 'A user with this email already exists' },
        { status: 409 }
      );
    }

    // Create a new user object
    const newUser: User = {
      id: `u${Math.random().toString(36).substring(2, 9)}`, // Generate simple ID like 'u5xy12z'
      name: body.name,
      email: body.email,
      role: body.role || 'customer', // Default to customer if no role provided
      isActive: body.isActive !== undefined ? body.isActive : true, // Default to true
      createdAt: new Date().toISOString(),
    };

 
    users.push(newUser);

   
    return NextResponse.json(newUser, { status: 201 });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  } 
}

