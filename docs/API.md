# API Specification - HarvestX

This document defines the REST API for the KrishiTrace AI platform.

## 1. General Principles

### Base URLs
- **Production**: `https://api.harvestx.app/v1`
- **Development**: `http://localhost:8000/v1`

### Authentication
- **Mechanism**: JWT (JSON Web Tokens) passed in the `Authorization: Bearer <token>` header.
- **Authentication Endpoints**:
    - `POST /auth/login`: Exchange credentials for a JWT.
    - `POST /auth/register`: Register a new user (Farmer, Officer, Exporter, Admin).

### Consistent Response Format
All successful requests return a JSON object:
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "size": 20,
    "total_elements": 100
  }
}
```

### Error Handling
Errors are returned with a standard JSON structure:
```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "The provided email is not valid.",
    "details": [ ... ]
  }
}
```

---

## 2. API Endpoints

### 2.1 User & Profile Management

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/users/me` | Any Auth | Get current user's profile |
| `GET` | `/users/roles/{role_type}` | ADMIN | List all users of a specific role |
| `PATCH` | `/users/me` | Any Auth | Update own profile details |

### 2.2 Farmer & Farm Management

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/farms` | FARMER | List farmer's farms |
| `POST` | `/farms` | FARMER | Register a new farm |
| `GET` | `/farms/{id}` | FARMER, OFFICER | Get farm details |
| `GET` | `/farms/{id}/crops` | FARMER, OFFICER | List crops on a farm |
| `POST` | `/farms/{id}/crops` | FARMER | Add a crop to a farm |
| `GET` | `/farms/{id}/applications` | FARMER, OFFICER | List pesticide applications for a farm |

### 2.3 Pesticides & Compliance

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/pesticides` | All | Catalog of all available pesticides |
| `POST` | `/applications` | FARMER | Record a new pesticide application |
| `GET` | `/applications/{id}/compliance` | FARMER, OFFICER | Get compliance evaluation for an application |
| `GET` | `/compliance/eligibility` | FARMER | Check harvest eligibility for a specific crop/farm |
| `GET` | `/labs/tests` | OFFICER, ADMIN | Review laboratory residue tests |

### 2.4 Batch & Traceability

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/batches` | FARMER | Create a new batch for harvest |
| `GET` | `/batches/{id}` | EXPORTER, FARMER | Get batch details |
| `GET` | `/traceability/verify/{qr_code}` | EXPORTER | Verify a batch via QR code |
| `GET` | `/traceability/reports/{batch_id}` | EXPORTER | Download full traceability report |

### 2.5 AI Assistant

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/ai/chat` | FARMER | Send a message to the AI Assistant |

### 2.6 Notifications & Alerts

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/notifications` | Any Auth | Get all notifications for user |
| `POST` | `/notifications/subscriptions` | Any Auth | Subscribe to specific alerts (e.g., Compliance Warnings) |

---

## 3. Filtering and Pagination

All list endpoints (`/farms`, `/crops`, `/applications`, `/batches`) support:
- **Pagination**: `?page=1&size=20`
- **Filtering**: `?status=ACTIVE&type=RICE`
- **Sorting**: `?sort=created_at,desc`

## 4. Offline Synchronization Strategy

The **Farmer PWA** uses a **"Sync Queue"** strategy to handle intermittent connectivity:

1.  **Local Persistence**: When a farmer submits a `PesticideApplication` while offline, the application is saved to **IndexedDB** with a `pending_sync` status.
2.  **Background Sync**: The PWA uses a Service Worker to attempt synchronization whenever a connection is detected.
3.  **Conflict Resolution**: 
    - **Sequential Processing**: The sync queue processes records in the order they were created.
    - **Idempotency**: The API uses `client_request_id` (UUID) to ensure that repeated submissions from a flaky connection do not result in duplicate records.
4.  **Status Indicators**: The UI shows a "Pending Sync" badge for items in the queue.

## 5. Error Codes

| Code | Description |
| :--- | :--- |
| `UNAUTHENTICATED` | Missing or invalid token. |
| `FORBIDDEN` | User does not have permission for this resource. |
| `VALIDATION_ERROR` | Input data failed schema validation. |
| `INSUFFICIENT_DATA` | Required info for compliance check is missing. |
| `COMPLIANCE_WARNING` | Action is allowed but creates a warning (e.g., high-toxicity chemical used). |
| `RATELIMIT_EXCEEDED` | Too many requests sent to the AI Gateway. |
