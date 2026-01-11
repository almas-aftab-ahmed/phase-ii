// app/api/auth/logout/route.ts
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization');

    // Forward the request to the backend API to invalidate the token
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader || '',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return Response.json(
        { message: errorData.detail || 'Logout failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Logout failed' },
      { status: 500 }
    );
  }
}