// app/api/auth/register/route.ts
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Forward the request to the backend API
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return Response.json(
        { message: errorData.detail || 'Registration failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json({
      token: data.access_token,
      user: { email: data.email }, // Include user data as needed
    });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}