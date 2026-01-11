# Todo App Frontend

This is the frontend for the Todo Full-Stack Web Application built with Next.js 16+ App Router.

## Features

- Modern, responsive UI with Tailwind CSS
- Authentication using JWT tokens
- Protected routing for dashboard
- Task management (CRUD operations)
- Clean, sleek design suitable for hackathons

## Architecture

- **Framework**: Next.js 16+ with App Router
- **Styling**: Tailwind CSS
- **Authentication**: Custom auth hook with JWT token management
- **State Management**: React Context API
- **API Communication**: Proxy API routes to backend

## Components

- `AuthProvider`: Context provider for authentication state
- `auth.ts`: Custom hook for authentication logic
- `jwt.ts`: Utility for decoding JWT tokens
- `api.ts`: API utility functions with JWT token attachment

## API Routes

- `/api/auth/login`: Handle user login
- `/api/auth/register`: Handle user registration
- `/api/auth/logout`: Handle user logout
- `/api/todos`: Handle todo operations
- `/api/todos/[id]`: Handle individual todo operations
- `/api/proxy/[...path]`: Generic proxy for backend API requests

## Pages

- `/`: Public landing page
- `/login`: User login page
- `/signup`: User registration page
- `/dashboard`: Protected dashboard with todo management

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`: Backend API URL
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Better Auth URL (if using)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file based on `.env.example` and set your configuration

3. Run the development server:
```bash
npm run dev
```

## Security

- JWT tokens stored in localStorage (consider using httpOnly cookies in production)
- Protected routes using authentication context
- Input validation and sanitization
- Secure API communication via proxy routes