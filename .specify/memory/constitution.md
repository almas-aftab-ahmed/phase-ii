<!-- SYNC IMPACT REPORT:
Version change: N/A -> 1.0.0
Modified principles: N/A (new constitution)
Added sections: All sections added
Removed sections: N/A
Templates requiring updates: 
- .specify/templates/plan-template.md ✅ updated
- .specify/templates/spec-template.md ✅ updated  
- .specify/templates/tasks-template.md ✅ updated
- .specify/templates/commands/*.md ⚠ pending
- README.md ⚠ pending
Follow-up TODOs: None
-->
# Todo Full-Stack Web Application Constitution

## Core Principles

### I. Agentic Dev Stack
All development must follow the Agentic Dev Stack workflow: Spec → Plan → Tasks → Implementation via AI agents. Manual coding is discouraged. Each agent must operate only within its defined responsibility, with skills being reusable across agents and future phases.

### II. Spec-Driven Development
Every feature and implementation must originate from a clear specification. Specifications must define WHAT to build before determining HOW to build. All implementation decisions must come from structured agent outputs.

### III. Security-First Architecture (NON-NEGOTIABLE)
Security, validation, and user isolation are mandatory in all components. All API endpoints require authentication after login. JWT tokens are required for all protected routes. Backend must enforce ownership checks for all resources. No user can access or modify another user's data.

### IV. Agent Responsibility Separation
Each agent owns a specific domain of responsibility and must not override another agent's responsibilities. Clear communication occurs through defined outputs (specs, plans, tasks). Auth Agent defines identity rules, Backend Agent enforces them, Database Agent supports identity through schema, and Frontend Agent reflects identity through UI.

### V. Reusable Intelligence
Skills represent reusable intelligence that can be applied across multiple agents and projects. Design clarity is prioritized over unnecessary complexity. Components must be designed for reuse in future phases and projects.

### VI. Hackathon Compliance
This constitution is designed to demonstrate AI-driven development maturity, align with Hackathon Phase II evaluation criteria, enable scalable extension into future phases, and serve as a reusable template for future projects.

## Additional Constraints

Technology Stack Requirements:
- Backend: FastAPI with Python
- Frontend: Next.js with App Router
- Authentication: Better Auth integration
- Database: Neon Serverless PostgreSQL
- Schema: SQLModel for ORM

Compliance Standards:
- All user data must be properly isolated
- Passwords must use secure hashing
- JWT tokens must follow security best practices
- API endpoints must validate all inputs

## Development Workflow

The development workflow follows the Agentic Dev Stack approach:
1. Write Specification (WHAT to build)
2. Generate Plan (HOW to build)
3. Break into Tasks (WHO does WHAT)
4. Implement via AI Agents

Quality Gates:
- All specifications must comply with this constitution
- Agent implementations must stay within defined responsibilities
- Security principles must be validated at each phase
- Cross-agent collaboration must follow defined protocols

## Governance

This constitution establishes a clear, secure, and agent-driven foundation for building the Todo Full-Stack Web Application. All subsequent specifications, plans, and tasks must comply with the rules and structures defined in this document. The constitution supersedes all other development practices.

Amendments require documentation of the change, approval from project stakeholders, and a migration plan for existing work. Versioning follows semantic versioning rules: MAJOR for backward incompatible changes, MINOR for new principles or material expansions, and PATCH for clarifications and non-semantic refinements.

**Version**: 1.0.0 | **Ratified**: 2026-01-08 | **Last Amended**: 2026-01-08