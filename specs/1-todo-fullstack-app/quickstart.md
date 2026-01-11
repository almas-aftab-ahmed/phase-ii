# Quickstart Guide: Todo Full-Stack Web Application

**Feature**: 1-todo-fullstack-app
**Date**: 2026-01-08
**Related Plan**: [plan.md](plan.md)

## Overview

This guide provides a quick introduction to setting up and running the Todo Full-Stack Web Application. It covers the essential steps to get the application running locally for development and testing.

## Prerequisites

Before starting, ensure you have the following installed:

- **Backend**:
  - Python 3.11+
  - pip (Python package manager)
  
- **Frontend**:
  - Node.js 18+ (LTS recommended)
  - npm or yarn package manager
  
- **Database**:
  - Access to Neon Serverless PostgreSQL (account and connection details)
  
- **Development Tools**:
  - Git
  - Code editor (VS Code recommended)

## Environment Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment and activate it:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend directory with the following content:

```env
DATABASE_URL="your_neon_postgresql_connection_string"
SECRET_KEY="your_jwt_secret_key"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend  # or wherever the frontend code resides
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Create a `.env.local` file in the frontend directory with the following content:

```env
NEXT_PUBLIC_API_BASE_URL="http://localhost:8000/api"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:8000"
```

## Database Initialization

### 1. Set up Neon Serverless PostgreSQL

1. Create an account at [Neon](https://neon.tech)
2. Create a new project
3. Note the connection string for your project

### 2. Run Database Migrations

From the backend directory:

```bash
# Activate virtual environment if not already activated
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Run database migrations
python -m alembic upgrade head
```

### 3. Seed Initial Data (Optional)

If you have seed data scripts:

```bash
python scripts/seed_data.py
```

## Running the Application

### 1. Start the Backend

From the backend directory:

```bash
# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Start the FastAPI server
uvicorn src.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`.

### 2. Start the Frontend

From the frontend directory:

```bash
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`.

## Authentication Flow

### 1. Register a New User

1. Navigate to the registration page on the frontend
2. Enter your email and password
3. Submit the registration form

### 2. Log In

1. Navigate to the login page on the frontend
2. Enter your registered email and password
3. Submit the login form
4. You'll receive a JWT token stored securely in httpOnly cookies

### 3. Access Protected Resources

Once logged in, the frontend will automatically include the JWT token in the Authorization header for API requests to protected endpoints.

## API Endpoints

### Authentication Endpoints

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Authenticate user and return JWT token
- `POST /auth/logout` - Logout user

### Todo Endpoints

- `GET /todos` - Retrieve current user's todos
- `POST /todos` - Create a new todo for current user
- `GET /todos/{id}` - Retrieve a specific todo
- `PUT /todos/{id}` - Update a specific todo
- `DELETE /tos/{id}` - Delete a specific todo
- `PATCH /todos/{id}/complete` - Toggle completion status

## Testing the Application

### Backend Tests

From the backend directory:

```bash
# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Run tests
pytest
```

### Frontend Tests

From the frontend directory:

```bash
npm test
# or
yarn test
```

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify your Neon PostgreSQL connection string is correct
   - Check that your `.env` file contains the correct DATABASE_URL

2. **Authentication Issues**
   - Ensure JWT secret keys match between frontend and backend
   - Verify that CORS settings allow communication between frontend and backend

3. **Frontend Cannot Reach Backend**
   - Check that both services are running on the expected ports
   - Verify that API base URL in frontend environment variables is correct

### Useful Commands

- **Check backend health**: `curl http://localhost:8000/health`
- **View backend logs**: Look at the terminal where uvicorn is running
- **Reset database**: Run migration downgrade commands followed by upgrades

## Next Steps

1. Explore the API documentation at `http://localhost:8000/docs`
2. Customize the UI components in the frontend
3. Add additional features following the established patterns
4. Set up environment variables for production deployment