"""
KrishiTrace AI Backend Configuration

Uses pydantic-settings to read from environment variables via .env file.
All configuration values should be set via environment variables;
the .env.example file provides the schema of required values.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",  # Allow extra env vars for future use
    )

    # Application info
    app_name: str = "HarvestX API"
    app_version: str = "0.1.0"
    debug: bool = False

    # Server settings
    host: str = "0.0.0.0"
    port: int = 8000

    # Security
    secret_key: str = "your-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # CORS
    cors_origins: str = "http://localhost:5173,http://localhost:8000"

    # Database
    database_url: Optional[str] = None  # Will be set via DATABASE_URL env var

    @property
    def is_dev(self) -> bool:
        return self.debug

    @property
    def cors_origins_list(self) -> list[str]:
        """Parse CORS origins string into list."""
        if not self.cors_origins:
            return []
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


# Global settings instance - lazy-loaded
_settings: Optional[Settings] = None


def get_settings() -> Settings:
    """Get or create the global settings instance."""
    global _settings
    if _settings is None:
        _settings = Settings()
    return _settings