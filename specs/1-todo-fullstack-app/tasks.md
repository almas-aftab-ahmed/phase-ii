---

description: "Task list template for feature implementation"
---

# Tasks: Todo Full-Stack Web Application

**Input**: Design documents from `/specs/1-todo-fullstack-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume web app structure - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create backend project structure with FastAPI dependencies in backend/
- [X] T002 Create frontend project structure with Next.js dependencies in frontend/
- [X] T003 [P] Configure linting and formatting tools for both backend and frontend
- [X] T004 Set up environment configuration management for both backend and frontend
- [X] T005 [P] Initialize database connection configuration for Neon PostgreSQL

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [X] T006 Setup database schema and migrations framework (Database Agent)
- [X] T007 [P] Implement authentication/authorization framework (Auth Agent)
- [X] T008 [P] Setup API routing and middleware structure (Backend Agent)
- [X] T009 Create base models/entities that all stories depend on (Database Agent)
- [X] T010 Configure error handling and logging infrastructure (Backend Agent)
- [X] T011 Setup Better Auth integration configuration (Auth Agent)

**Constitution Check**: Foundation must comply with security-first architecture and agent responsibilities

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Authentication (Priority: P1) 🎯 MVP

**Goal**: Enable new users to register for an account and authenticate to access their personal todo list

**Independent Test**: Can be fully tested by registering a new user account, logging in, and verifying that the user can access their own tasks but not others.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T012 [P] [US1] Contract test for authentication endpoints in backend/tests/contract/test_auth.py
- [ ] T013 [P] [US1] Integration test for user registration flow in backend/tests/integration/test_registration.py

### Implementation for User Story 1

- [X] T014 [P] [US1] Create User model in backend/src/models/user.py (Database Agent)
- [X] T015 [P] [US1] Create authentication service in backend/src/services/auth_service.py (Auth Agent)
- [X] T016 [US1] Implement registration endpoint in backend/src/api/auth.py (Backend Agent)
- [X] T017 [US1] Implement login endpoint with JWT issuance in backend/src/api/auth.py (Auth Agent)
- [X] T018 [US1] Implement JWT verification middleware in backend/src/middleware/auth.py (Auth Agent)
- [X] T019 [US1] Create registration and login pages in frontend/src/pages/auth/ (Frontend Agent)
- [X] T020 [US1] Add authentication state management in frontend/src/context/auth.js (Frontend Agent)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Todo Task Management (Priority: P2)

**Goal**: Allow authenticated users to create, view, update, and delete their personal todo tasks

**Independent Test**: Can be fully tested by creating, viewing, updating, and deleting tasks for a single authenticated user.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T021 [P] [US2] Contract test for todo endpoints in backend/tests/contract/test_todos.py
- [ ] T022 [P] [US2] Integration test for todo management flow in backend/tests/integration/test_todo_management.py

### Implementation for User Story 2

- [X] T023 [P] [US2] Create Todo model in backend/src/models/todo.py (Database Agent)
- [X] T024 [US2] Create todo service in backend/src/services/todo_service.py (Backend Agent)
- [X] T025 [US2] Implement todo CRUD endpoints in backend/src/api/todos.py (Backend Agent)
- [X] T026 [US2] Add user isolation checks in backend/src/api/todos.py (Backend Agent)
- [X] T027 [US2] Create todo dashboard page in frontend/src/pages/dashboard/index.js (Frontend Agent)
- [X] T028 [US2] Create todo form components in frontend/src/components/TodoForm.js (Frontend Agent)
- [X] T029 [US2] Implement API integration for todo operations in frontend/src/services/api.js (Frontend Agent)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Task Completion Status (Priority: P3)

**Goal**: Allow authenticated users to mark their tasks as completed or uncompleted

**Independent Test**: Can be fully tested by marking tasks as completed and uncompleted for a single authenticated user.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T030 [P] [US3] Contract test for completion endpoints in backend/tests/contract/test_completion.py
- [ ] T031 [P] [US3] Integration test for task completion flow in backend/tests/integration/test_completion.py

### Implementation for User Story 3

- [X] T032 [P] [US3] Add completion toggle endpoint in backend/src/api/todos.py (Backend Agent)
- [X] T033 [US3] Update todo service with completion methods in backend/src/services/todo_service.py (Backend Agent)
- [X] T034 [US3] Create completion toggle component in frontend/src/components/TodoCompletion.js (Frontend Agent)
- [X] T035 [US3] Integrate completion API calls in frontend/src/services/api.js (Frontend Agent)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Integration & Validation

**Goal**: Verify end-to-end functionality and ensure security

- [ ] T036 [P] End-to-end authentication flow testing
- [ ] T037 [P] Verify frontend-backend contract alignment
- [ ] T038 Security audit of authentication and authorization flows
- [ ] T039 User isolation validation (ensure users can't access others' tasks)
- [ ] T040 Error handling and validation verification

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T041 [P] Documentation updates in docs/
- [ ] T042 Code cleanup and refactoring
- [ ] T043 Performance optimization across all stories
- [ ] T044 [P] Additional unit tests (if requested) in tests/unit/
- [ ] T045 Security hardening
- [ ] T046 Run quickstart.md validation

## Agent Responsibilities & Skills Alignment

**Constitution Compliance Check**:
- [ ] Auth Agent tasks align with authentication responsibilities
- [ ] Database Agent tasks align with schema and persistence responsibilities
- [ ] Backend Agent tasks align with API and business logic responsibilities
- [ ] Frontend Agent tasks align with UI and user experience responsibilities
- [ ] All tasks use appropriate skills (Auth Skill, Database Skill, Backend Skill, Frontend Skill, Validation Skill)
- [ ] Security-first architecture implemented across all agents
- [ ] User data isolation enforced by Backend and Database agents

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Integration & Validation (Phase 6)**: Depends on all user stories being complete
- **Polish (Phase 7)**: Depends on all desired user stories and integration being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for authentication
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on US1 for authentication and US2 for basic todo functionality

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for authentication endpoints in backend/tests/contract/test_auth.py"
Task: "Integration test for user registration flow in backend/tests/integration/test_registration.py"

# Launch all models for User Story 1 together:
Task: "Create User model in backend/src/models/user.py"
Task: "Create authentication service in backend/src/services/auth_service.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2 (after US1 auth components are ready)
   - Developer C: User Story 3 (after US1 auth and US2 todo components are ready)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence