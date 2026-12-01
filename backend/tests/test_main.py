"""Tests for KrishiTrace AI Backend Foundation."""

import os
import sys

sys.path.insert(0, os.path.dirname(__file__))

import pytest
from fastapi.testclient import TestClient

# Set test environment before importing app
os.environ["DATABASE_URL"] = "postgresql+psycopg://test:test@localhost:5432/test_db"
os.environ["DEBUG"] = "False"
os.environ["APP_NAME"] = "HarvestX API"
os.environ["APP_VERSION"] = "0.1.0"

from app.main import app

client = TestClient(app)


def test_root():
    """Test root endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "running"
    assert data["app_name"] == "HarvestX API"
    assert data["version"] == "0.1.0"


def test_health():
    """Test basic health endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["app_name"] == "HarvestX API"


def test_api_health():
    """Test API health endpoint."""
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"


def test_health_db():
    """Test database health endpoint."""
    response = client.get("/api/v1/health/db")
    assert response.status_code == 200
    data = response.json()
    # Database connectivity should return a status and connection flag
    assert "status" in data
    assert "database_connected" in data


def test_docs_available():
    """Test that API documentation endpoints are accessible."""
    response = client.get("/docs")
    assert response.status_code == 200

    response = client.get("/openapi.json")
    assert response.status_code == 200
