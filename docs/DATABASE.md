# DATABASE SCHEMA - HarvestX

This document defines the PostgreSQL schema for the KrishiTrace AI platform, designed for scalability, auditability, and high-integrity regulatory compliance.

## 1. Core Entities & Relations

### Identity & Access Management
- **Users**: Primary authentication identity (linked to Supabase Auth).
- **Profiles**: Detailed user information, split by role (Farmer, Officer, Exporter, Admin).
- **Roles**: Enum-based (ADMIN, OFFICER, FARMER, EXPORTER).

### Agricultural Domain
- **Farms**: The operational unit of land.
- **Crops**: Specific varieties grown on farms.
- **Pesticides**: Registry of authorized chemicals.
- **RuleSets**: Versioned regulatory rules (PHIs, MRLs) per pesticide/crop.
- **PesticideApplications**: Records of chemical usage.
- **ComplianceEvaluations**: Deterministic results of application checks.
- **BatchRecords**: The output of a harvest cycle.
- **LaboratoryTests**: Professional residue analysis records.

### Traceability & Interaction
- **TraceabilityEvents**: Chronological logs of QR scans and verification steps.
- **Conversations/Messages**: Chat history between Farmer and AI Assistant.
- **AuditLogs**: System-wide immutable trail of all critical actions.

## 2. Detailed Schema Specification

### 2.1 Identity & Profiles

| Table | Column | Type | Constraints/Notes |
| :--- | :--- | :--- | :--- |
| **users** | id | UUID (PK) | From Supabase Auth |
| | email | String | Unique |
| | created_at | Timestamp | |
| **profiles** | id | UUID (PK, FK) | References `users.id` |
| | full_name | String | |
| | role | Enum | ADMIN, OFFICER, FARMER, EXPORTER |
| | phone_number | String | |
| | is_verified | Boolean | |
| | **farmer_profile** | JSONB | Optional: Specific farmer-only data |
| | **officer_profile** | JSONB | Optional: Specific officer-only data |

### 2.2 Land & Crops

| Table | Column | Type | Constraints/Notes |
| :--- | :--- | :--- | :--- |
| **farms** | id | UUID (PK) | |
| | farmer_id | UUID (FK) | References `profiles.id` |
| | name | String | |
| | location_geo | Geography | Leaflet/PostGIS compatible |
| | total_area | Float | |
| **crops** | id | UUID (PK) | |
| | farm_id | UUID (FK) | References `farms.id` |
| | variety_name | String | |
| | planted_date | Date | |
| | expected_harvest_date | Date | |

### 2.3 Pesticides & Compliance

| Table | Column | Type | Constraints/Notes |
| :--- | :--- | :--- | :--- |
| **pesticides** | id | UUID (PK) | |
| | common_name | String | |
| | active_ingredient | String | |
| | toxicity_level | Enum | |
| **rulesets** | id | UUID (PK) | |
| | pesticide_id | UUID (FK) | References `pesticides.id` |
| | version | Integer | For historical tracking |
| | ph_interval | Integer | Pre-Harvest Interval (Days) |
| | mrl_limit | Float | Maximum Residue Level |
| | active | Boolean | |
| **applications** | id | UUID (PK) | |
| | crop_id | UUID (FK) | References `crops.id` |
| | pesticide_id | UUID (FK) | References `pesticides.id` |
| | application_date | Date | |
| | dosage_amount | Float | |
| | application_method | String | |
| **compliance_evals**| id | UUID (PK) | |
| | application_id | UUID (FK) | References `applications.id` |
| | status | Enum | APPROVED, REVIEW_REQUIRED, REJECTED |
| | evaluation_date | Timestamp | |
| | rule_version_used | Integer | Snapshot of rule used for decision |
| | remarks | Text | |

### 2.4 Batch & Traceability

| Table | Column | Type | Constraints/Notes |
| :--- | :--- | :--- | :--- |
| **batches** | id | UUID (PK) | |
| | farm_id | UUID (FK) | References `farms.id` |
| | batch_number | String | Unique |
| | status | Enum | ACTIVE, SOLD, INSPECTED |
| | total_weight | Float | |
| **traceability_events**| id | UUID (PK) | |
| | batch_id | UUID (FK) | References `batches.id` |
| | event_type | Enum | SCAN, VERIFY, DOWNLOAD |
| | actor_id | UUID (FK) | References `profiles.id` |
| | timestamp | Timestamp | |
| | location_geo | Geography | |
| **lab_tests** | id | UUID (PK) | |
| | batch_id | UUID (FK) | References `batches.id` |
| | residue_value | Float | |
| | test_date | Date | |
| | lab_certified | Boolean | |

### 2.5 AI & Audit

| Table | Column | Type | Constraints/Notes |
| :--- | :--- | :--- | :--- |
| **conversations** | id | UUID (PK) | |
| | user_id | UUID (FK) | References `profiles.id` |
| | started_at | Timestamp | |
| **messages** | id | UUID (PK) | |
| | conversation_id | UUID (FK) | References `conversations.id` |
| | role | Enum | USER, ASSISTANT |
| | content | Text | |
| **audit_logs** | id | BigSerial (PK) | |
| | user_id | UUID (FK) | |
| | action | String | e.g., "APPLICATION_CREATED" |
| | resource_type | String | e.g., "PesticideApplication" |
| | resource_id | String | |
| | ip_address | String | |
| | timestamp | Timestamp | |

## 3. Key Constraints & Relationships

1.  **Audit Integrity**: All `audit_logs` are immutable. No `UPDATE` or `DELETE` permissions on this table for any application user.
2.  **Rule Versioning**: `RuleSets` are never deleted. A new version is created when a rule changes. The `applications` table points to the version active at the time of application.
3.  **Privacy**: `TraceabilityEvents` only include Batch ID and Actor ID. Personal Info (Owner Name, Phone) is excluded from public-facing QR verification queries.
4.  **Compliance Snapshots**: `ComplianceEvaluations` store a snapshot of the `status` and `remarks` at the time of evaluation to ensure that a change in a rule later doesn't retroactively change the result of a historical evaluation.

## 4. Indexing Strategy

- **Unique Constraint**: `(farm_id, crop_id)` for `Crops`.
- **Unique Constraint**: `(batch_id, batch_number)` for `Batches`.
- **Index**: `applications(application_date)` for rapid reporting.
- **Index**: `audit_logs(user_id, timestamp)` for rapid security auditing.
- **Index**: `traceability_events(batch_id)` for fast QR verification.

## 5. Migration Strategy

1.  **Initial Schema**: Creation of basic tables (`users`, `profiles`, `farms`).
2.  **Core Domain**: Creation of `crops`, `pesticides`, `rulesets`.
3.  **Compliance**: Creation of `applications`, `compliance_evals`, `audit_logs`.
4.  **Traceability**: Creation of `batches`, `traceability_events`, `lab_tests`.
5.  **AI Interaction**: Creation of `conversations`, `messages`.

## 6. Seed Data Strategy

- **Standard Rules**: Pre-populate `RuleSets` with the current certified pesticide list for core crops (Rice, Maize, etc.).
- **Roles**: Default permissions for `OFFICER` and `FARMER` roles.
- **Testing**: Mock `TraceabilityEvents` to verify QR scan flow.

## 7. Phase 7 Implementation Status

### Backend Foundation (COMPLETED)

The database connection layer has been implemented with:

- **SQLAlchemy 2.x Async Engine**: Configured with `QueuePool` (pool_size=5, max_overflow=10)
- **Connection Pooling**: Optimized for async FastAPI workloads with 30s timeout and 30-minute connection recycling
- **Health Check Endpoint**: `/api/v1/health/db` verifies connectivity
- **Alembic Integration**: Async migration support ready for schema creation
- **Session Management**: Async context manager for request-scoped database sessions

### Connection Configuration

The database URL is configured via `DATABASE_URL` environment variable in `backend/.env`:

```
DATABASE_URL=postgresql+psycopg://username:password@db-host:5432/database_name
```

**Note**: Requires `libpq` library for psycopg driver. The backend uses Python 3.12 in a virtual environment to ensure driver compatibility.
