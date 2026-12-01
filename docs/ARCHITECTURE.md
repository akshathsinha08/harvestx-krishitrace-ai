# HarvestX - System Architecture

This document outlines the technical architecture for the KrishiTrace AI platform.

## 1. System Overview

HarvestX is built on a modern, scalable stack designed for high availability and mobile-first usability.

### Core Components
- **Frontend**: A React-based Progressive Web App (PWA) providing distinct experiences for Farmers, Officers, Administrators, and Exporters.
- **Backend**: A FastAPI application handling business logic, compliance rules, and AI orchestration.
- **Database**: PostgreSQL (hosted on Supabase) for relational data, audit logs, and registration records.
- **AI Gateway**: A backend-only service that interacts with LLM providers (Gemini, OpenRouter) to provide agricultural assistance.
- **Compliance Engine**: A deterministic rule-processor for pesticide and residue verification.

## 2. Architecture Diagram

```mermaid
graph TD
    subgraph "Client Layer (PWA)"
        F[Farmer App]
        A[Admin Dashboard]
        O[Officer Portal]
        E[Exporter Portal]
    end

    subgraph "API Gateway & Backend (FastAPI)"
        Auth[Auth & RBAC]
        Gate[API Gateway]
        Compliance[Compliance Engine]
        AI[AI Gateway]
        Trace[QR/Traceability]
        Logs[Audit Logger]
    end

    subgraph "Data & External Services"
        DB[(PostgreSQL/Supabase)]
        AI_Provider[Google Gemini / OpenRouter]
        Storage[S3/Supabase Storage]
    end

    F & A & O & E --> Gate
    Gate --> Auth
    Gate --> Compliance
    Gate --> AI
    Gate --> Trace
    
    Compliance --> DB
    AI --> AI_Provider
    Trace --> DB
    Auth --> DB
    Logs --> DB
```

## 3. Key Data Flows

### Authentication Flow
1. User interacts with the Login/Register page.
2. Request sent to `Auth` service.
3. `Auth` validates credentials against Supabase Auth.
4. System issues a JWT and identifies the Role (Farmer, Officer, etc.).
5. Subsequent requests include the JWT in the Authorization header.

### AI Request Flow
1. Frontend sends a request to the AI Gateway (e.g., "Am I safe to harvest?").
2. **AI Gateway** retrieves the user's specific farm/crop data from the **Compliance Engine**.
3. **AI Gateway** constructs a prompt containing:
    - System Instructions (Restrictions on inventing data).
    - Retrieved verified data (PHIs, MRLs, History).
    - User Query.
4. Gateway calls the LLM Provider (Gemini/OpenRouter).
5. Gateway parses and sanitizes the response before sending it to the Frontend.

### Compliance Evaluation Flow
1. Farmer submits a Pesticide Application record.
2. The **Compliance Engine** fetches the current Rule Set (e.g., "Neem Oil").
3. Engine calculates **Harvest Eligibility** based on the date of the last application vs. the PHI.
4. If data is missing, the system returns `REVIEW_REQUIRED`.
5. Result is persisted in the Audit Log and associated with the Batch record.

## 4. Compliance Architecture
The compliance engine is **deterministic**. It is not an AI-driven decision.

- **Pesticide Application**: Checks if the chemical is approved for the registered crop.
- **PHI (Pre-Harvest Interval)**: Calculates the mandatory wait time between spraying and harvesting.
- **MRL (Maximum Residue Limit)**: Validates if residue levels meet safety standards.
- **Laboratory Verification**: Integration point for manual data entry from lab reports.

## 5. Infrastructure & Deployment
- **Frontend**: Vercel (Deployment) + React/Vite/Tailwind.
- **Backend**: Render (Deployment) + FastAPI.
- **Database/Auth**: Supabase (Managed PostgreSQL + Auth).
- **Environment**: Production and Development environments are strictly separated via `.env` configurations.

## 6. Technical Risks & Mitigations
| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| AI Hallucination | High | Strict System Prompts + Deterministic Context Injection. AI never "decides" compliance. |
| Offline Data Loss | Medium | PWA Service Workers + LocalStorage for pending sync. |
| Unauthorized Data Access | High | Strict RBAC; API-level checks on every sensitive route. |
| Data Integrity | High | Audit logs for every pesticide application and officer verification. |

## 7. Phase 7 Implementation Status

### Backend Foundation (COMPLETED)

The FastAPI backend foundation has been implemented with:

#### API Structure
- **Main Application**: `backend/app/main.py` - FastAPI app with lifespan management
- **Configuration**: `backend/app/core/config.py` - Pydantic Settings with DATABASE_URL
- **Database Session**: `backend/app/db/session.py` - SQLAlchemy 2.x async engine with pooling

#### Health Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Root endpoint with app info |
| `/health` | GET | Basic health check |
| `/api/v1/health` | GET | API health check |
| `/api/v1/health/db` | GET | Database connectivity check |

#### Database Configuration
- Driver: `psycopg[pool]` (PostgreSQL Driver v3 with async support)
- Pool: QueuePool (pool_size=5, max_overflow=10)
- Connection: 30s timeout, 30-min recycle, pre-ping enabled
- Migrations: Alembic async support ready

#### Key Features Implemented
- Async SQLAlchemy engine with proper connection pooling
- Request logging middleware
- Structured logging
- OpenAPI schema auto-generated by FastAPI
- CORS configuration support
