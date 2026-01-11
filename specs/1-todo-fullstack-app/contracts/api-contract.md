# API Contract: Todo Full-Stack Web Application

**Feature**: 1-todo-fullstack-app
**Date**: 2026-01-08
**Version**: 1.0

## Overview

This document defines the API contracts for the Todo Full-Stack Web Application, specifying the endpoints, request/response formats, and authentication requirements.

## Base URL

```
https://api.yourdomain.com/v1  # Production
http://localhost:8000/v1       # Development
```

## Authentication

All endpoints except authentication endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token_here>
```

## Common Response Format

Successful responses follow this pattern:
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional message"
}
```

Error responses follow this pattern:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional additional details
  }
}
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "secure_password_123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "email": "user@example.com",
    "created_at": "2023-01-01T00:00:00Z"
  },
  "message": "User registered successfully"
}
```

**Errors:**
- 400: Invalid input data
- 409: Email already registered

#### POST /auth/login
Authenticate a user and return JWT tokens.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "secure_password_123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "access_token": "jwt_access_token",
    "token_type": "bearer",
    "expires_in": 1800
  },
  "message": "Login successful"
}
```

**Errors:**
- 400: Invalid input data
- 401: Invalid credentials

#### POST /auth/logout
Logout the current user (invalidate token).

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Todos

#### GET /todos
Retrieve all todos for the authenticated user.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-string",
      "title": "Sample task",
      "description": "Detailed description of the task",
      "is_completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ],
  "message": "Todos retrieved successfully"
}
```

**Errors:**
- 401: Unauthorized (invalid/expired token)

#### POST /todos
Create a new todo for the authenticated user.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Request Body:**
```json
{
  "title": "New task",
  "description": "Description of the new task",
  "is_completed": false
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "New task",
    "description": "Description of the new task",
    "is_completed": false,
    "user_id": "uuid-of-owner",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  },
  "message": "Todo created successfully"
}
```

**Errors:**
- 400: Invalid input data
- 401: Unauthorized

#### GET /todos/{id}
Retrieve a specific todo by ID.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Parameters:**
- `id` (path): UUID of the todo to retrieve

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Sample task",
    "description": "Detailed description of the task",
    "is_completed": false,
    "user_id": "uuid-of-owner",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  },
  "message": "Todo retrieved successfully"
}
```

**Errors:**
- 401: Unauthorized
- 403: Forbidden (trying to access another user's todo)
- 404: Todo not found

#### PUT /todos/{id}
Update an existing todo.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Parameters:**
- `id` (path): UUID of the todo to update

**Request Body:**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "is_completed": true
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Updated task title",
    "description": "Updated description",
    "is_completed": true,
    "user_id": "uuid-of-owner",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-02T00:00:00Z"  // Updated timestamp
  },
  "message": "Todo updated successfully"
}
```

**Errors:**
- 400: Invalid input data
- 401: Unauthorized
- 403: Forbidden (trying to update another user's todo)
- 404: Todo not found

#### DELETE /todos/{id}
Delete a specific todo.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Parameters:**
- `id` (path): UUID of the todo to delete

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

**Errors:**
- 401: Unauthorized
- 403: Forbidden (trying to delete another user's todo)
- 404: Todo not found

#### PATCH /todos/{id}/complete
Toggle the completion status of a todo.

**Headers:**
```
Authorization: Bearer <valid_jwt_token>
```

**Parameters:**
- `id` (path): UUID of the todo to update

**Request Body:**
```json
{
  "is_completed": true
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Sample task",
    "description": "Detailed description of the task",
    "is_completed": true,  // Toggled status
    "user_id": "uuid-of-owner",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-02T00:00:00Z"  // Updated timestamp
  },
  "message": "Todo completion status updated"
}
```

**Errors:**
- 400: Invalid input data
- 401: Unauthorized
- 403: Forbidden (trying to update another user's todo)
- 404: Todo not found

## Error Codes

| Code | Description |
|------|-------------|
| AUTH_001 | Invalid credentials |
| AUTH_002 | Token expired |
| AUTH_003 | Invalid token |
| TODO_001 | Todo not found |
| TODO_002 | Unauthorized access to todo |
| VALIDATION_001 | Invalid input data |
| SYSTEM_001 | Internal server error |