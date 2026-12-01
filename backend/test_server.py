#!/usr/bin/env python3
"""
Simple test to verify FastAPI application can start.
"""

import os
import uvicorn
import sys

# Add backend to path
sys.path.insert(0, '/Users/akshathsinha/HarvestX/backend')

def main():
    """Start the FastAPI application."""
    try:
        # Set environment variables
        os.environ['DATABASE_URL'] = 'postgresql+psycopg://test:test@localhost:5432/harvestx_db'
        os.environ['APP_NAME'] = 'HarvestX API'
        os.environ['APP_VERSION'] = '0.1.0'
        os.environ['DEBUG'] = 'False'
        os.environ['HOST'] = '0.0.0.0'
        os.environ['PORT'] = '8000'
        os.environ['SECRET_KEY'] = 'test-secret-key'
        os.environ['ALGORITHM'] = 'HS256'
        os.environ['ACCESS_TOKEN_EXPIRE_MINUTES'] = '30'
        os.environ['CORS_ORIGINS'] = 'http://localhost:5173,http://localhost:8000'

        # Import and run the app
        from app.main import app

        print("Starting FastAPI server...")
        uvicorn.run(app, host="0.0.0.0", port=8000, reload=False)

    except Exception as e:
        print(f"Failed to start server: {e}")
        import traceback
        traceback.print_exc()
        return 1

    return 0

if __name__ == "__main__":
    sys.exit(main())