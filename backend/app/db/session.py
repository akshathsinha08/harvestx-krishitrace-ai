"""
KrishiTrace AI Database Session Configuration

SQLAlchemy 2.x async engine with psycopg driver and connection pooling.
"""

import logging
from contextlib import asynccontextmanager
from typing import AsyncGenerator, Optional

from sqlalchemy import text
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.pool import NullPool, QueuePool

from app.core.config import get_settings

logger = logging.getLogger(__name__)

# Global engine and session factory
_engine: Optional[AsyncEngine] = None
_session_factory: Optional[async_sessionmaker[AsyncSession]] = None


def create_engine() -> AsyncEngine:
    """
    Create async SQLAlchemy engine with connection pooling.

    Uses psycopg3 driver (postgresql+psycopg://).
    Pool settings are tuned for async FastAPI workloads.
    """
    settings = get_settings()
    database_url = settings.database_url

    if not database_url:
        raise RuntimeError(
            "DATABASE_URL is not configured. Set it in .env file or environment variables."
        )

    # Ensure we're using the async psycopg driver
    if not database_url.startswith("postgresql+psycopg://"):
        logger.warning(
            "DATABASE_URL should use 'postgresql+psycopg://' scheme for async support. "
            "Current: %s",
            database_url.split("://")[0] if "://" in database_url else database_url,
        )

    # Engine configuration with connection pooling
    # QueuePool is the default and works well for async applications
    # Pool size: number of connections to keep open
    # Max overflow: additional connections allowed beyond pool_size
    # Pool timeout: seconds to wait for a connection from pool
    # Pool recycle: seconds after which a connection is recycled (prevents stale connections)
    # Pool pre-ping: test connection before using (handles stale connections)
    engine = create_async_engine(
        database_url,
        echo=settings.debug,  # Log SQL in debug mode
        poolclass=QueuePool,
        pool_size=5,           # Base pool size
        max_overflow=10,       # Additional connections
        pool_timeout=30,       # Wait up to 30s for connection
        pool_recycle=1800,     # Recycle connections after 30 minutes
        pool_pre_ping=True,    # Test connections before use
    )

    logger.info("Created async database engine with pool_size=5, max_overflow=10")
    return engine


def get_engine() -> AsyncEngine:
    """Get or create the global async engine instance."""
    global _engine
    if _engine is None:
        _engine = create_engine()
    return _engine


def create_session_factory(engine: AsyncEngine) -> async_sessionmaker[AsyncSession]:
    """
    Create async session factory.

    expire_on_commit=False prevents attributes from being expired after commit,
    which is useful for FastAPI request-scoped sessions.
    """
    return async_sessionmaker(
        bind=engine,
        class_=AsyncSession,
        expire_on_commit=False,
        autoflush=False,
        autocommit=False,
    )


def get_session_factory() -> async_sessionmaker[AsyncSession]:
    """Get or create the global session factory."""
    global _session_factory
    if _session_factory is None:
        engine = get_engine()
        _session_factory = create_session_factory(engine)
    return _session_factory


async def init_db() -> None:
    """Initialize database engine and session factory."""
    global _engine, _session_factory

    if _engine is None:
        _engine = create_engine()
        logger.info("Database engine initialized")

    if _session_factory is None:
        _session_factory = create_session_factory(_engine)
        logger.info("Database session factory initialized")


async def close_db() -> None:
    """Close database engine and clean up."""
    global _engine, _session_factory

    if _engine is not None:
        await _engine.dispose()
        _engine = None
        logger.info("Database engine disposed")

    _session_factory = None


@asynccontextmanager
async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Get a database session for dependency injection.

    Usage in FastAPI:
        @app.get("/items/")
        async def read_items(session: AsyncSession = Depends(get_db_session)):
            ...

    The session is automatically committed on success or rolled back on error,
    and always closed when exiting the context.
    """
    session_factory = get_session_factory()
    async with session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


async def check_db_connection() -> bool:
    """
    Check database connectivity.

    Returns True if connection is successful, False otherwise.
    """
    try:
        engine = get_engine()
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        return True
    except Exception as e:
        logger.error("Database connection check failed: %s", e)
        return False