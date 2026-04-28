@echo off
REM Quick Start Script for PolicyLens LLM Integration (Windows)
REM This script sets up and starts all services

echo.
echo ====================================
echo PolicyLens LLM Integration Setup
echo ====================================
echo.

REM Step 1: Backend Setup
echo [1/4] Setting up backend...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install -r requirements.txt -q
echo ✓ Backend dependencies installed

REM Step 2: Check for .env file
if not exist .env (
    echo.
    echo [2/4] Creating .env file...
    copy .env.example .env
    echo ✓ .env file created. Please configure LLM settings in backend\.env
    echo.
    echo Common configurations:
    echo - For Ollama (local): LLM_PROVIDER=ollama, LLM_BASE_URL=http://localhost:11434
    echo - For OpenAI: LLM_PROVIDER=openai, add your OPENAI_API_KEY
    echo.
    pause
)

REM Step 3: Check Ollama
echo.
echo [3/4] Checking for Ollama...
where ollama >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠ WARNING: Ollama not found in PATH
    echo.
    echo To use Ollama:
    echo 1. Download from: https://ollama.ai
    echo 2. Install and restart
    echo.
    echo OR configure OpenAI/Hugging Face in .env file
    echo.
    pause
)

REM Step 4: Start services
cd ..
echo.
echo [4/4] All setup complete!
echo.
echo ====================================
echo Next Steps:
echo ====================================
echo.
echo 1. If using Ollama:
echo    - Open a new terminal and run: ollama serve
echo    - In another terminal: ollama pull llama2 (first time only)
echo.
echo 2. Start the backend:
echo    - Run: cd backend ^&^& venv\Scripts\activate.bat ^&^& python app.py
echo.
echo 3. Start the frontend (in another terminal):
echo    - Run: npm install (first time only)
echo    - Run: npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
echo ====================================
pause
