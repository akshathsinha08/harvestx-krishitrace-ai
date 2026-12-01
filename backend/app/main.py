"""
KrishiTrace AI FastAPI Application Entry Point

Main application module that initializes FastAPI, creates database connections,
and defines health endpoints.
"""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.core.config import get_settings
from app.db.session import init_db, close_db, check_db_connection

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler("app.log") if get_settings().debug else logging.StreamHandler(),
    ],
)
logger = logging.getLogger("krishi-trace")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan: initialize DB on startup, clean up on shutdown."""
    await init_db()
    logger.info("Application started: KrishiTrace AI Backend")
    yield
    await close_db()
    logger.info("Application shutdown: database connections closed")


# Initialize FastAPI app
app = FastAPI(
    title="KrishiTrace AI",
    description="Agricultural pesticide auditing and residue traceability platform",
    version=get_settings().app_version,
    debug=get_settings().debug,
    lifespan=lifespan,
)


@app.get("/", response_model=dict)
async def root():
    """Root endpoint with basic information."""
    return {
        "app_name": get_settings().app_name,
        "version": get_settings().app_version,
        "status": "running",
        "environment": "production" if not get_settings().debug else "development",
    }


@app.get("/health", response_model=dict)
async def health():
    """Basic health check endpoint."""
    return {
        "status": "healthy",
        "app_name": get_settings().app_name,
        "version": get_settings().app_version,
        "environment": "production" if not get_settings().debug else "development",
    }


@app.get("/api/v1/health")
async def api_health():
    """API health check endpoint."""
    return {
        "status": "healthy",
        "app_name": get_settings().app_name,
        "version": get_settings().app_version,
        "environment": "production" if not get_settings().debug else "development",
    }


@app.get("/api/v1/health/db")
async def health_db():
    """Database connectivity check endpoint."""
    is_connected = await check_db_connection()
    return {
        "status": "healthy" if is_connected else "unhealthy",
        "app_name": get_settings().app_name,
        "version": get_settings().app_version,
        "database_connected": is_connected,
    }


@app.middleware("http")
async def api_middleware(request, call_next):
    """
    Middleware for request logging and error handling.

    Logs all requests and catches exceptions to provide consistent error responses.
    """
    try:
        logger.info("Request: %s %s", request.method, request.url.path)
        response = await call_next(request)
        logger.info("Response: %s", response.status_code)
        return response
    except Exception as e:
        logger.error("Unhandled exception: %s", e, exc_info=True)
        return {
            "error": "Internal server error",
            "detail": str(e),
        }