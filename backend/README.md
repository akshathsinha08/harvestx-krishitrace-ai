# HarvestX Backend API

FastAPI backend for the KrishiTrace AI agricultural pesticide auditing and residue traceability platform.

## Requirements

- Python 3.10+
- PostgreSQL database (Supabase or local)
- `pip` or `uv` for package management

## Setup

### 1. Create Virtual Environment

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

### 2. Install Dependencies

```bash
pip install -e ".[dev]"
```

Or with `uv`:

```bash
uv pip install -e ".[dev]"
```

### 3. Configure Environment Variables

Copy the example file and update with your database credentials:

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL connection string:

```
DATABASE_URL=postgresql+psycopg://username:password@localhost:5432/harvestx_db
```

### 4. Run Migrations (when schema is defined in later phases)

```bash
alembic upgrade head
```

## Running the Application

### Start FastAPI Server

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Or use the package script:

```bash
harvestx --reload
```

The API will be available at `http://localhost:8000`.

### API Documentation

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Testing

```bash
pytest
```

With coverage:

```bash
pytest --cov=app --cov-report=html
```

## Project Structure

```
backend/
├── app/                 # Application code
│   ├── api/             # API routes and endpoints
│   ├── core/            # Core configuration and settings
│   ├── db/              # Database configuration
│   ├── models/          # SQLAlchemy models
│   ├── schemas/         # Pydantic schemas
│   ├── services/        # Business logic services
│   ├── compliance/      # Compliance engine
│   ├── ai/              # AI gateway (Phase 8)
│   └── main.py          # FastAPI application entry point
├── tests/               # Test files
├── alembic/             # Database migrations
├── .env.example         # Environment variable template
├── pyproject.toml       # Project configuration
└── README.md            # This file
```

## Endpoints (Phase 7 - Foundation)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint with info |
| GET | `/health` | Basic health check |
| GET | `/api/v1/health` | API health check |
| GET | `/api/v1/health/db` | Database connectivity check |

## Development Phases

- **Phase 7** (Current): Backend foundation, FastAPI setup, database configuration
- **Phase 8**: AI gateway integration, compliance engine
- **Phase 9**: Full API endpoints, authentication, business workflows