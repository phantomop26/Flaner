#!/bin/bash

# Flaner Backend Setup Script
# This script sets up the FastAPI backend for development

set -e

echo "🎨 Flaner FastAPI Backend Setup"
echo "================================"

# Check Python version
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

PYTHON_VERSION=$(python3 --version 2>&1 | awk '{print $2}')
echo "✅ Python version: $PYTHON_VERSION"

# Navigate to backend directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Create virtual environment
if [ ! -d "venv" ]; then
    echo ""
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
    echo "✅ Virtual environment created"
else
    echo "✅ Virtual environment already exists"
fi

# Activate virtual environment
echo ""
echo "🔌 Activating virtual environment..."
source venv/bin/activate

# Upgrade pip
echo ""
echo "⬆️  Upgrading pip..."
pip install --upgrade pip setuptools wheel > /dev/null

# Install dependencies
echo ""
echo "📥 Installing dependencies..."
pip install -r requirements.txt > /dev/null
echo "✅ Dependencies installed"

# Setup environment file
if [ ! -f ".env" ]; then
    echo ""
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please update .env with your database credentials"
else
    echo "✅ .env file already exists"
fi

# Display next steps
echo ""
echo "================================"
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update .env with your database configuration"
echo "2. Run the development server:"
echo "   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
echo ""
echo "📚 Or use the quick-start commands:"
echo "   source venv/bin/activate    # Activate virtual environment"
echo "   uvicorn app.main:app --reload"
echo ""
echo "🌐 Access the API:"
echo "   - Swagger UI: http://localhost:8000/docs"
echo "   - ReDoc: http://localhost:8000/redoc"
echo "   - Health: http://localhost:8000/health"
echo ""
