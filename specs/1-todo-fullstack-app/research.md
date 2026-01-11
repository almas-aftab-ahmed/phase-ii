# Research: Todo Full-Stack Web Application

**Feature**: 1-todo-fullstack-app
**Date**: 2026-01-08
**Related Plan**: [plan.md](plan.md)

## Research Objectives

This research document addresses the unknowns and technical decisions required for implementing the Todo Full-Stack Web Application. It resolves all "NEEDS CLARIFICATION" points identified during the planning phase.

## Authentication Strategy Research

### Decision: Better Auth + JWT Integration
**Rationale**: Better Auth provides a comprehensive authentication solution that integrates well with Next.js App Router while supporting JWT tokens for backend verification. This combination offers both developer experience and security benefits.

**Alternatives considered**:
- Custom authentication system: More development time and potential security vulnerabilities
- Auth0/Firebase: Would introduce external dependencies and costs
- Simple JWT with bcrypt: Lacks comprehensive auth features like password reset

### Decision: JWT Token Storage Strategy
**Rationale**: JWT tokens will be stored in httpOnly cookies for security, with additional client-side storage for API requests. This approach prevents XSS attacks while enabling API communication.

**Alternatives considered**:
- Local storage only: Vulnerable to XSS attacks
- Session storage only: Less convenient for persistent sessions
- Memory storage: Requires more complex token refresh handling

## Database Design Research

### Decision: SQLModel for ORM
**Rationale**: SQLModel combines Pydantic validation with SQLAlchemy functionality, providing type safety and validation while maintaining flexibility for complex queries. It fits perfectly with the FastAPI ecosystem.

**Alternatives considered**:
- Pure SQLAlchemy: Missing Pydantic-style validation
- Tortoise ORM: Async-first but less mature than SQLAlchemy
- Peewee: Simpler but lacks advanced features needed for this project

### Decision: User-Task Relationship Design
**Rationale**: Using foreign key constraints to enforce user ownership of tasks, with proper indexing for performance. This ensures data isolation at the database level.

**Alternatives considered**:
- No foreign key constraints: Would risk data integrity
- Soft ownership via application logic only: Vulnerable to bypass

## API Design Research

### Decision: RESTful API Patterns
**Rationale**: REST provides a familiar, standardized approach that works well with the requirements. It's well-supported by both frontend and backend frameworks.

**Alternatives considered**:
- GraphQL: More complex for this simple use case
- RPC-style: Less standardized and harder to maintain

### Decision: Error Handling Strategy
**Rationale**: Using HTTP status codes appropriately (401, 403, 404) with consistent error response format. This provides clear feedback to the frontend about the nature of errors.

**Alternatives considered**:
- Generic error responses: Less informative for debugging
- Custom error codes: Would require additional documentation

## Technology Stack Confirmation

### Decision: Neon Serverless PostgreSQL
**Rationale**: Neon's serverless architecture provides automatic scaling and cost efficiency, with PostgreSQL's reliability and feature set. The branching feature is also beneficial for development workflows.

**Alternatives considered**:
- Traditional PostgreSQL: Requires manual scaling and management
- SQLite: Insufficient for multi-user application
- MongoDB: Would complicate relational data handling

### Decision: Next.js App Router
**Rationale**: The App Router provides modern React development patterns with built-in routing, server components, and improved performance. It's the recommended approach for new Next.js applications.

**Alternatives considered**:
- Pages Router: Legacy approach, less optimal for new projects
- Other frameworks: Would require learning curve and lack ecosystem integration

## Security Considerations Resolved

### Decision: Password Hashing Algorithm
**Rationale**: Using bcrypt for password hashing due to its built-in salting mechanism and resistance to timing attacks. It's well-established and widely recommended for password storage.

**Alternatives considered**:
- Argon2: Also secure but less widespread adoption
- SHA-256 with salt: Vulnerable to rainbow table attacks
- Plain text: Never acceptable

### Decision: CORS Policy
**Rationale**: Restrictive CORS policy allowing only the frontend domain to access the backend API. This prevents unauthorized domains from making requests to the API.

**Alternatives considered**:
- Permissive CORS: Would expose API to potential abuse
- No CORS policy: Would block legitimate frontend requests