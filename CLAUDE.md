# CLAUDE.md — KrishiTrace AI / HarvestX

## 1. Product Vision & Core Workflow

- **Platform Name**: KrishiTrace AI (HarvestX)
- **Description**: Real, functional agricultural pesticide auditing and residue traceability platform (Hackathon project TX-AGR-02).
- **Core Workflow**:
  Farmer Registration → Farm Registration → Crop Registration → Pesticide Application → Compliance Evaluation → Harvest Eligibility → Batch Creation → QR Generation → Exporter Verification → Traceability Report.

## 2. User Roles & Permissions

- **Administrator**: System statistics, user/farmer/officer management, compliance & audit reports.
- **Agricultural Officer**: Farmer/farm verification, pesticide application review, compliance warning inspection, harvest/batch review.
- **Farmer**: Farm/crop management, pesticide application recording, harvest eligibility checking, AI assistant usage, batch QR generation.
- **Exporter**: QR code scanning & verification, batch inspection, traceability record viewing, verification report download.
- *Project Agents (from AGENTS.md)*:
  - **Admin Agent**: Manages permissions and logistics.
  - **Farmer Agent**: Handles crop scheduling and inventory.
  - **Exporter Agent**: Manages international trade compliance.
- **Rule**: Backend authorization is mandatory for all sensitive routes and actions. Supabase Auth is used for user identity.

## 3. Technology Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, Recharts, Leaflet, Progressive Web App (PWA).
- **Backend**: Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL (Supabase).
- **AI Gateway**: Backend-only service (initially Google Gemini API, with an `LLMProvider` abstraction layer for OpenRouter or other providers). API keys must never be exposed to the client.

## 4. Architecture Principles

- Separate frontend, backend, database, and AI responsibilities.
- Modular and maintainable architecture; keep API logic out of presentation components.
- Typed schemas (Pydantic / TypeScript interfaces) and strict validation.
- Alembic for database migrations.
- Audit logs for all critical system actions.

## 5. Compliance Principles

- Compliance calculations are **deterministic** and implemented entirely in the backend.
- AI must never independently approve or reject applications or harvests.
- Separate pesticide application compliance, Pre-Harvest Interval (PHI) evaluation, laboratory residue testing, and Maximum Residue Limit (MRL) evaluation.
- Use versioned and sourced regulatory rules (`RuleSets`).
- Missing or unverified data must result in an `insufficient-data` or `review-required` status.

## 6. Language & Localization

- The farmer application must support **English** and **Odia**.
- Use centralized localization files (`frontend/src/i18n/locales/`). Do not hardcode user-facing strings in components.

## 7. Design Identity (KrishiTrace AI)

- **Colors**: Forest green (`#1B4332`), Leaf green (`#40916C`), Cream backgrounds (`#F5F5DC`), White cards (`#FFFFFF`).
- **Layouts**: Rounded components (`rounded-xl`, `rounded-2xl`), professional agricultural technology appearance, enterprise-quality desktop dashboards, simple mobile-first farmer interface.
- Do not create generic admin template designs.

## 8. Engineering Rules

- Inspect existing files before modifying them. Preserve working code.
- Never overwrite files without understanding their purpose.
- Do not create duplicate components, services, or configuration files.
- Work one development phase at a time and run builds/tests.
- Report all files created, modified, and deleted.
- Never commit `.env` files, passwords, or API keys.

## 9. Documentation Requirements

Keep the following documentation updated as work progresses:
- `docs/PRD.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE.md`
- `docs/API.md`
- `docs/TECHNICAL_DECISIONS.md`
- `docs/DEVELOPMENT_LOG.md` (to be created as development proceeds)
