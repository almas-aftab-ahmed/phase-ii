// app/api/proxy/[...path]/route.ts
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { pathname, search } = new URL(request.url);
  const path = pathname.replace('/api/proxy/', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${path}${search || ''}`;

  try {
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Authorization': request.headers.get('authorization') || '',
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/proxy/', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${path}`;

  try {
    const body = await request.json();
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Authorization': request.headers.get('authorization') || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/proxy/', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${path}`;

  try {
    const body = await request.json();
    const response = await fetch(backendUrl, {
      method: 'PUT',
      headers: {
        'Authorization': request.headers.get('authorization') || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/proxy/', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${path}`;

  try {
    const body = await request.json();
    const response = await fetch(backendUrl, {
      method: 'PATCH',
      headers: {
        'Authorization': request.headers.get('authorization') || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/proxy/', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${path}`;

  try {
    const response = await fetch(backendUrl, {
      method: 'DELETE',
      headers: {
        'Authorization': request.headers.get('authorization') || '',
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    return Response.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}