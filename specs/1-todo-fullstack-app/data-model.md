# Data Model: Todo Full-Stack Web Application

**Feature**: 1-todo-fullstack-app
**Date**: 2026-01-08
**Related Plan**: [plan.md](plan.md)

## Overview

This document defines the data models for the Todo Full-Stack Web Application, including entities, relationships, and validation rules based on the feature specification.

## Entity Definitions

### User Entity

**Fields**:
- `id` (UUID/Integer): Unique identifier for the user (Primary Key)
- `email` (String): User's email address (Unique, Required)
- `hashed_password` (String): BCrypt hashed password (Required)
- `created_at` (DateTime): Timestamp when the user account was created (Required, Auto-generated)
- `updated_at` (DateTime): Timestamp when the user account was last updated (Required, Auto-generated)
- `is_active` (Boolean): Flag indicating if the user account is active (Default: True)

**Validation Rules**:
- Email must be a valid email format
- Email must be unique across all users
- Password must meet minimum strength requirements (handled during registration)
- Email cannot be empty

**Relationships**:
- One-to-Many: A user can have many Todo items (via user_id foreign key)

### Todo Entity

**Fields**:
- `id` (UUID/Integer): Unique identifier for the todo item (Primary Key)
- `title` (String): Title of the todo item (Required)
- `description` (Text): Detailed description of the todo item (Optional)
- `is_completed` (Boolean): Flag indicating if the task is completed (Default: False)
- `user_id` (UUID/Integer): Foreign key linking to the user who owns this todo (Required)
- `created_at` (DateTime): Timestamp when the todo was created (Required, Auto-generated)
- `updated_at` (DateTime): Timestamp when the todo was last updated (Required, Auto-generated)

**Validation Rules**:
- Title cannot be empty
- Title must be less than 255 characters
- Description, if provided, must be less than 10000 characters
- User_id must reference an existing user
- Only the owner can modify or delete the todo

**Relationships**:
- Many-to-One: Many todos belong to one user (via user_id foreign key)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);
```

### Todos Table
```sql
CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Index for efficient user-specific queries
CREATE INDEX idx_todos_user_id ON todos(user_id);
```

## State Transitions

### Todo Completion Status
- **Active** → **Completed**: When user marks task as completed
- **Completed** → **Active**: When user marks task as uncompleted

## Access Control Rules

### Data Isolation
- Users can only access their own todos
- Backend must verify user_id matches authenticated user for all operations
- Database-level foreign key constraints prevent orphaned records

### Permissions
- **Create**: Authenticated user can create todos for themselves
- **Read**: Authenticated user can read their own todos
- **Update**: Authenticated user can update their own todos
- **Delete**: Authenticated user can delete their own todos

## API Representation

### User Response Format
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z",
  "is_active": true
}
```

### Todo Response Format
```json
{
  "id": "uuid-string",
  "title": "Sample task",
  "description": "Detailed description of the task",
  "is_completed": false,
  "user_id": "uuid-string-of-owner",
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```