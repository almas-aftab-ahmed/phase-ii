# Todo Full-Stack Web Application

This is a full-stack todo application built with Next.js, FastAPI, and Neon Serverless PostgreSQL. It follows the Agentic Dev Stack methodology with specialized agents for different aspects of development.

## Architecture

- **Frontend**: Next.js 16+ with App Router
- **Backend**: Python FastAPI
- **ORM**: SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Authentication**: Better Auth (frontend) + JWT verification (backend)

## Features

- User registration and authentication
- Todo management (create, read, update, delete)
- Task completion toggling
- User data isolation
- JWT-based authentication

## Project Structure

```
root/
├── frontend/                  # Next.js App Router application
│   ├── app/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── components/
│   ├── lib/auth/
│   └── lib/api/
├── backend/                   # FastAPI application
│   ├── app/
│   │   ├── main.py
│   │   ├── auth/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── dependencies/
│   └── migrations/
├── specs/                     # Specification files
└── history/                   # Prompt history records
```

## Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file based on `.env.example` and set your configuration

5. Run the application:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file based on `.env.example` and set your configuration

4. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

### Backend (.env)
- `DATABASE_URL`: PostgreSQL connection string
- `SECRET_KEY`: JWT secret key
- `ALGORITHM`: JWT algorithm (default: HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration time

### Frontend (.env.local)
- `NEXT_PUBLIC_API_BASE_URL`: Backend API URL
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Better Auth URL

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Authenticate user and return JWT token

### Todos
- `GET /todos` - Retrieve current user's todos
- `POST /todos` - Create a new todo for current user
- `GET /todos/{id}` - Retrieve a specific todo
- `PUT /todos/{id}` - Update a specific todo
- `DELETE /todos/{id}` - Delete a specific todo
- `PATCH /todos/{id}/complete` - Toggle completion status

## Development

This project follows the Spec-Kit Plus methodology:
1. `constitution.md` - Project principles
2. `spec.md` - Feature specifications
3. `plan.md` - Technical implementation plan
4. `tasks.md` - Implementation tasks
5. Implementation via AI agents

## Security

- JWT tokens for authentication
- User data isolation (users can only access their own todos)
- Input validation and sanitization
- Secure password hashing with bcrypt

## License

[Specify your license here]