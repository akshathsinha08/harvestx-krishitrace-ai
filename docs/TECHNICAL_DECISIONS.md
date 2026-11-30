# Technical Decisions

This document records the key architectural and technology choices made for the HarvestX project.

## 1. Frontend Stack
- **Framework**: React + TypeScript.
    - *Reason*: Industry standard for complex, stateful UIs. TypeScript provides the type safety needed for complex agricultural data models.
- **Styling**: Tailwind CSS + shadcn/ui.
    - *Reason*: Rapid UI development with high-quality, accessible components.
- **State Management**: TanStack Query (React Query).
    - *Reason*: Best-in-class for synchronizing server state, handling caching, and optimistic updates.
- **Localization**: `i18next`.
    - *Reason*: Supports complex localization needs for Odia and English.

## 2. Backend Stack
- **Framework**: FastAPI.
    - *Reason*: High-performance Python framework with native async support and automatic OpenAPI generation. Excellent for AI integration.
- **ORM**: SQLAlchemy 2.0.
    - *Reason*: Robust, fully-featured ORM that handles complex relational queries and is the standard for FastAPI projects.
- **Migrations**: Alembic.
    - *Reason*: Standard migration tool for SQLAlchemy, ensuring database schema consistency.
- **Validation**: Pydantic.
    - *Reason*: Built into FastAPI; ensures all incoming request bodies and outgoing responses are validated.

## 3. AI Architecture
- **Pattern**: Backend-only AI Gateway.
- **Initial Provider**: Google Gemini API.
- **Abstraction Layer**: A dedicated `LLMProvider` interface in the backend.
    - *Why*: Allows switching to OpenRouter or other providers by changing a single implementation class without touching business logic.
- **Security**: All keys stored in `.env`. No client-side AI calls.
- **Safety**: AI is used for **explanation** and **assistance**, not for **decision-making**. Compliance results are derived from the deterministic engine, not the LLM.

## 4. Compliance Engine Architecture
- **Design**: Deterministic Rule Engine.
- **Data Source**: Versioned rules (e.g., `RuleSet_v1.0`).
- **Separation of Concerns**:
    - *Pesticide Compliance*: Validates chemical types against crop records.
    - *PHI (Pre-Harvest Interval)*: Calculates safety dates based on the last application date.
    - *MRL (Maximum Residue Limit)*: Compares lab results against safety thresholds.
- **Handling Missing Data**: Any missing safety data will result in a `REVIEW_REQUIRED` status, triggering an Agricultural Officer's manual review.

## 5. Infrastructure and Deployment
- **Database & Auth**: Supabase (Managed PostgreSQL).
    - *Why*: Provides an excellent managed infrastructure for Auth, DB, and Storage out of the box.
- **Frontend Hosting**: Vercel.
    - *Why*: Optimized for React/Vite deployments and PWA features.
- **Backend Hosting**: Render.
    - *Why*: Reliable hosting for containerized Python applications.
- **Repository**: GitHub.

## 6. PWA & Offline Strategy
- **Technology**: Service Workers and IndexedDB.
- **Strategy**: "Offline-ready" registration. Farmers can enter data in low-connectivity areas; the PWA will sync pending records when a connection is re-established.
