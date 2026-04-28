#!/bin/bash

# Quick Start Script for PolicyLens LLM Integration (Unix/Linux/Mac)
# This script sets up and starts all services

echo ""
echo "===================================="
echo "PolicyLens LLM Integration Setup"
echo "===================================="
echo ""

# Step 1: Backend Setup
echo "[1/4] Setting up backend..."
cd backend
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt -q
echo "✓ Backend dependencies installed"

# Step 2: Check for .env file
if [ ! -f ".env" ]; then
    echo ""
    echo "[2/4] Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created. Please configure LLM settings in backend/.env"
    echo ""
    echo "Common configurations:"
    echo "- For Ollama (local): LLM_PROVIDER=ollama, LLM_BASE_URL=http://localhost:11434"
    echo "- For OpenAI: LLM_PROVIDER=openai, add your OPENAI_API_KEY"
    echo ""
    read -p "Press Enter to continue..."
fi

# Step 3: Check Ollama
echo ""
echo "[3/4] Checking for Ollama..."
if ! command -v ollama &> /dev/null; then
    echo ""
    echo "⚠ WARNING: Ollama not found"
    echo ""
    echo "To use Ollama:"
    echo "1. Download from: https://ollama.ai"
    echo "2. Install and restart"
    echo ""
    echo "OR configure OpenAI/Hugging Face in .env file"
    echo ""
    read -p "Press Enter to continue..."
fi

# Step 4: Offer to start services
cd ..
echo ""
echo "[4/4] All setup complete!"
echo ""
echo "===================================="
echo "Next Steps:"
echo "===================================="
echo ""
echo "1. If using Ollama:"
echo "   - Open a new terminal and run: ollama serve"
echo "   - In another terminal: ollama pull llama2 (first time only)"
echo ""
echo "2. Start the backend:"
echo "   - Run: cd backend && source venv/bin/activate && python app.py"
echo ""
echo "3. Start the frontend (in another terminal):"
echo "   - Run: npm install (first time only)"
echo "   - Run: npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo "===================================="
echo ""
read -p "Press Enter to exit..."
