# LLM Integration Setup Guide for PolicyLens Chatbot

## Overview

Your chatbot is designed to work with **Ollama** (a local LLM server) or any OpenAI-compatible API. This guide will walk you through setting it up.

---

## Prerequisites

### Option A: Using Ollama (Local LLM - Recommended for Development)

1. **Download Ollama**: https://ollama.ai
2. **Install it** on your machine
3. **Supported models**: `llama2`, `mistral`, `neural-chat`, `orca`, etc.

### Option B: Using OpenAI API (Online)

You'll need an OpenAI API key from https://platform.openai.com/api-keys

---

## Step 1: Backend Setup

### 1a. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 1b. Create `.env` file in backend directory

Create a file named `.env` in the `backend/` folder:

#### For Ollama (Local):

```env
# Flask
DEBUG=True
HOST=0.0.0.0
PORT=5000
SECRET_KEY=your-secret-key-change-in-production

# LLM Configuration (Ollama)
LLM_MODEL=llama2
LLM_BASE_URL=http://localhost:11434

# CORS
CORS_ORIGINS=*

# Other settings
LOG_LEVEL=INFO
```

#### For OpenAI API:

```env
# Flask
DEBUG=True
HOST=0.0.0.0
PORT=5000
SECRET_KEY=your-secret-key-change-in-production

# LLM Configuration (OpenAI)
LLM_MODEL=gpt-3.5-turbo
LLM_BASE_URL=https://api.openai.com
OPENAI_API_KEY=your-api-key-here

# CORS
CORS_ORIGINS=*

# Other settings
LOG_LEVEL=INFO
```

---

## Step 2: Start the LLM Server

### Option A: Ollama (Local)

1. **Open terminal and start Ollama**:

   ```bash
   ollama serve
   ```

   This will run at `http://localhost:11434`

2. **In another terminal, pull a model** (first time only):
   ```bash
   ollama pull llama2
   ```
   Or for faster responses:
   ```bash
   ollama pull neural-chat
   ```

### Option B: OpenAI API

- No local server needed; just set your API key in `.env`
- You may need to modify `rag_pipeline.py` to use OpenAI client instead

---

## Step 3: Start the Backend Server

```bash
cd backend
python app.py
```

You should see:

```
✅ RAG Pipeline initialized successfully
✅ Connected to Ollama LLM server
 * Running on http://0.0.0.0:5000
```

### Verify Backend is Running

Open your browser and go to: `http://localhost:5000/api/health`

You should see:

```json
{
  "status": "online",
  "version": "1.0.0",
  "model": "llama2",
  "rag_ready": true
}
```

---

## Step 4: Frontend Setup

### 4a. Check `.env` file in frontend root

Create or update `.env.local` in the Policylens root folder:

```env
VITE_API_URL=http://localhost:5000
```

### 4b. Install Frontend Dependencies

```bash
npm install
```

### 4c. Start Frontend Development Server

```bash
npm run dev
```

The frontend will typically run at `http://localhost:5173`

---

## Step 5: Test the Integration

### Test 1: Direct API Call

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is GST in India?",
    "history": []
  }'
```

### Test 2: Via Frontend UI

1. Open `http://localhost:5173` (or your dev server URL)
2. Click on the chatbot widget
3. Type a question like: "What is GST?" or "Tell me about labor laws"
4. You should get a response from the LLM

### Test 3: Check Sources

In the chatbot, look for source citations. The response should include relevant policies.

---

## Troubleshooting

### ❌ "Could not connect to LLM server"

**Solution**:

- Make sure Ollama is running: `ollama serve`
- Check if it's running on the correct port (default: 11434)
- Verify `LLM_BASE_URL` in `.env` matches

### ❌ "Model not found"

**Solution**:

- Download the model: `ollama pull llama2`
- Check available models: `ollama list`
- Update `LLM_MODEL` in `.env`

### ❌ Frontend can't connect to backend

**Solution**:

- Check `VITE_API_URL` in `.env.local`
- Ensure backend is running on the correct port
- Check CORS settings in `backend/config.py`
- Make sure `CORS_ORIGINS=*` or includes your frontend URL

### ❌ Slow responses

**Solution**:

- Switch to a faster model: `neural-chat` or `orca` instead of `llama2`
- Reduce `num_predict` in `rag_pipeline.py` (default: 500)
- Increase system RAM or GPU VRAM

### ❌ "No JSON data provided"

**Solution**:

- Make sure you're sending POST request with JSON body
- Include both `question` and `history` fields

---

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ChatWindow.jsx → chatService.sendMessage()          │   │
│  │ Sends: { question, history }                        │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────────│─────────────────────────────────────┘
                         │ HTTP POST to /api/chat
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Flask)                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ app.py: /api/chat endpoint                          │   │
│  │ Receives question & history                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                         │                                    │
│                         ↓                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ RAGPipeline.answer_question()                       │   │
│  │ 1. Retrieve relevant policies                       │   │
│  │ 2. Call LLM with context                           │   │
│  │ 3. Format response with sources                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                         │                                    │
│                         ↓                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Returns: { answer, sources, confidence }            │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────────│─────────────────────────────────────┘
                         │
                         ↓
        ┌────────────────────────────────┐
        │  LLM Server (Ollama/OpenAI)   │
        │  Generates response text       │
        └────────────────────────────────┘
```

---

## Common Questions

### Q: Do I need internet for Ollama?

A: No, Ollama runs locally. Internet is only needed for the initial model download.

### Q: Which model should I use?

A:

- **llama2** (7B): Good quality, ~4GB RAM
- **neural-chat** (7B): Fast, smaller (~3GB RAM)
- **orca** (13B): Very good quality, ~8GB RAM
- **mistral** (7B): Fast and accurate

### Q: Can I use my own API key instead?

A: Yes, you can modify `rag_pipeline.py` to use OpenAI, Anthropic, or other APIs.

### Q: How do I add more policies to the database?

A: Add policies to `data/india_policies.json` and restart the backend.

---

## Next Steps

1. ✅ Follow steps 1-4 above to set up everything
2. ✅ Test using the methods in Step 5
3. ✅ Customize policies in `data/india_policies.json`
4. ✅ Adjust LLM parameters in `rag_pipeline.py` if needed
5. ✅ Deploy to production (Heroku, AWS, etc.)

---

## Support

For issues with:

- **Ollama**: Visit https://github.com/jmorganca/ollama
- **Flask**: Check `backend/requirements.txt` versions
- **React/Frontend**: Ensure `.env.local` has correct API URL

Good luck! 🚀
