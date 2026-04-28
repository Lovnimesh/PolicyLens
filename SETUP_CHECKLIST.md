# Quick Setup Checklist - LLM Chatbot Integration

Use this checklist to ensure everything is properly connected.

## Pre-Setup Requirements

- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] Git (optional, for cloning)

## Backend Setup (Backend LLM Connection)

### 1. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

- [ ] All packages installed successfully (no errors)
- [ ] Flask, requests, ollama installed

### 2. Configure Environment Variables

```bash
cd backend
cp .env.example .env
```

- [ ] `.env` file created in `backend/` folder
- [ ] Chose LLM provider (ollama, openai, or huggingface)
- [ ] Updated `LLM_MODEL` if needed
- [ ] Added API key if using OpenAI/Hugging Face

### 3. Start LLM Service

**For Ollama:**

```bash
# Terminal 1
ollama serve

# Terminal 2 (first time only)
ollama pull llama2  # or neural-chat, mistral, etc.
```

- [ ] Ollama running (see: "Ollama is running on..." message)
- [ ] Model downloaded (check with: `ollama list`)

**For OpenAI/Hugging Face:**

- [ ] API key set in `.env`
- [ ] No local server needed

### 4. Start Flask Backend

```bash
cd backend
python app.py
```

- [ ] Backend running on http://localhost:5000
- [ ] See message: "✅ RAG Pipeline initialized successfully"
- [ ] See message: "✅ Connected to Ollama LLM server" (or your provider)

### 5. Test Backend

```bash
# Health check
curl http://localhost:5000/api/health

# Test chat
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is GST?", "history": []}'
```

- [ ] Health endpoint returns 200 with `"rag_ready": true`
- [ ] Chat endpoint returns response with answer and sources

**OR use the automated test:**

```bash
python backend/test_llm_setup.py
```

- [ ] All tests show ✓ (green checkmarks)

---

## Frontend Setup (Connect to Backend)

### 1. Create Frontend `.env.local`

```bash
cd Policylens
echo "VITE_API_URL=http://localhost:5000" > .env.local
```

- [ ] `.env.local` created in root Policylens folder
- [ ] `VITE_API_URL=http://localhost:5000` set

### 2. Install Frontend Dependencies

```bash
npm install
```

- [ ] Dependencies installed without errors
- [ ] `node_modules` folder created

### 3. Start Frontend Dev Server

```bash
npm run dev
```

- [ ] Frontend running (typically http://localhost:5173)
- [ ] See message: "Local: http://localhost:XXXX"

### 4. Test Frontend

- [ ] Open http://localhost:5173 in browser
- [ ] Chat widget loads without errors
- [ ] Click on chatbot icon
- [ ] Type message: "What is GST?"
- [ ] See response from LLM (may take 10-30 seconds first time)
- [ ] Sources show in response panel

---

## Verify Complete Integration

### Full Test Flow

1. [ ] LLM service running (Ollama or API key configured)
2. [ ] Backend running at http://localhost:5000
3. [ ] Frontend running at http://localhost:5173
4. [ ] Backend → LLM connection working
5. [ ] Frontend → Backend connection working
6. [ ] Chat message sent and received

### Browser Console Check

- [ ] No CORS errors in console
- [ ] Network tab shows successful POST to `/api/chat`
- [ ] Response includes `answer`, `sources`, `confidence`

### Backend Logs Check

- [ ] See log: "Processing question: ..."
- [ ] See log: "Generated response with X sources"
- [ ] No error messages in logs

---

## Troubleshooting

### Issue: "Cannot connect to LLM server"

```bash
# Check Ollama is running
ollama serve

# Or verify API key for OpenAI
echo $OPENAI_API_KEY  # macOS/Linux
echo %OPENAI_API_KEY%  # Windows
```

- [ ] Ollama running or API key set
- [ ] Firewall not blocking localhost:11434

### Issue: "CORS error in browser"

```bash
# Check backend CORS settings
# Verify backend/.env has: CORS_ORIGINS=*
```

- [ ] `CORS_ORIGINS=*` in backend `.env`
- [ ] Backend running on correct port
- [ ] Frontend using correct `VITE_API_URL`

### Issue: "Empty response from chatbot"

- [ ] Check backend logs for errors
- [ ] Verify policy data file exists: `backend/data/india_policies.json`
- [ ] Try smaller model: `neural-chat` instead of `llama2`

### Issue: "Timeout - response too slow"

- [ ] Model may be too large (try smaller model)
- [ ] System may not have enough RAM
- [ ] Network latency if using cloud API

### Issue: "404 on /api/chat"

- [ ] Backend not running
- [ ] Frontend pointing to wrong URL in `.env.local`
- [ ] Backend running on different port

---

## Service Management

### Running Services Summary

```
Terminal 1: ollama serve          (if using Ollama)
Terminal 2: python backend/app.py
Terminal 3: npm run dev
```

### Stopping Services

- Ollama: Ctrl+C in terminal 1
- Backend: Ctrl+C in terminal 2
- Frontend: Ctrl+C in terminal 3

### Restarting Everything

```bash
# Kill all processes (Ctrl+C in each terminal)
# Then restart in order: Ollama → Backend → Frontend
```

---

## Configuration Reference

### backend/.env

```env
LLM_PROVIDER=ollama|openai|huggingface
LLM_MODEL=llama2|gpt-3.5-turbo|mistral|neural-chat
LLM_BASE_URL=http://localhost:11434 (for Ollama)
OPENAI_API_KEY=sk-... (for OpenAI)
```

### Frontend/.env.local

```env
VITE_API_URL=http://localhost:5000
```

---

## Next Steps After Setup

1. **Customize Policies**: Add your own policies to `backend/data/india_policies.json`
2. **Tune LLM**: Adjust `TEMPERATURE`, `TOP_P`, `NUM_PREDICT` in backend `.env`
3. **Add Features**: Implement rating, feedback, caching, etc.
4. **Deploy**: Set up for production (Heroku, AWS, Docker, etc.)
5. **Monitor**: Set up logging and monitoring

---

## Support & Debug

### Logs Location

- Backend: Console output or add file logging to `backend/app.py`
- Frontend: Browser console (F12)

### Enable Debug Mode

```env
# backend/.env
DEBUG=True
LOG_LEVEL=DEBUG
```

### Get Help

1. Check [LLM_INTEGRATION_GUIDE.md](./LLM_INTEGRATION_GUIDE.md) for detailed docs
2. Run automated test: `python backend/test_llm_setup.py`
3. Check service status:
   - Ollama: http://localhost:11434/api/tags
   - Backend: http://localhost:5000/api/health
   - Frontend: Browser dev tools (F12)

---

## Success Indicators

✅ All items below checked = Full integration working

- [ ] Backend health endpoint responds
- [ ] Ollama/API connection successful
- [ ] Frontend loads without errors
- [ ] CORS headers present in responses
- [ ] Chat messages sent without 4xx/5xx errors
- [ ] LLM generates responses
- [ ] Sources displayed in chat
- [ ] No console errors (F12)

**Once all ✅ - Your LLM chatbot is fully connected and working! 🎉**

---

Last Updated: April 2024
