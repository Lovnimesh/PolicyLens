# 🚀 LLM Chatbot Connection - Complete Setup Guide

## What I've Created For You

I've set up a complete framework to connect your LLM model with the chatbot. Here's everything you need:

---

## 📁 New Files Created

### Documentation Files

1. **[LLM_INTEGRATION_GUIDE.md](./LLM_INTEGRATION_GUIDE.md)** - Main Guide
   - Complete step-by-step setup instructions
   - 5 setup steps with detailed explanations
   - Troubleshooting guide
   - System architecture diagram
   - FAQ section
   - **START HERE** for detailed walkthrough

2. **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - Quick Reference
   - Quick checklist format
   - Easy to follow step-by-step
   - Verification tests at each step
   - Great for tracking progress

3. **[README_LLM_SETUP.md](./README_LLM_SETUP.md)** - This File
   - Overview of all resources
   - Quick links and references

### Configuration Files

4. **[backend/.env.example](./backend/.env.example)** - Configuration Template
   - Rename to `.env` in backend folder
   - Contains all possible settings
   - Three LLM provider options: Ollama, OpenAI, Hugging Face
   - Copy this to create your `.env`

### Backend Enhancement

5. **[backend/rag_pipeline_enhanced.py](./backend/rag_pipeline_enhanced.py)** - Enhanced RAG Pipeline
   - Supports multiple LLM providers
   - Better error handling
   - Cleaner code structure
   - **Optional** - can replace existing rag_pipeline.py if you want advanced features
   - Features:
     - Ollama support
     - OpenAI API support
     - Hugging Face API support
     - Automatic fallback responses
     - Better logging

### Testing & Startup Scripts

6. **[backend/test_llm_setup.py](./backend/test_llm_setup.py)** - LLM Setup Tester
   - Automatically tests your entire setup
   - Validates LLM connection
   - Tests text generation
   - Tests backend health
   - Tests chat endpoint
   - Colorful output with clear results
   - **Run this to verify everything works**

7. **[start-windows.bat](./start-windows.bat)** - Windows Quick Start
   - Automated setup for Windows
   - Creates virtual environment
   - Installs dependencies
   - Provides next steps
   - Run this first on Windows

8. **[start-unix.sh](./start-unix.sh)** - Unix/Linux/Mac Quick Start
   - Automated setup for Unix-like systems
   - Same as Windows but for Unix systems
   - Run this first on Mac/Linux

---

## ⚡ Quick Start (5 Minutes)

### For Windows Users:

```bash
# 1. Run the setup script (opens new window with instructions)
start-windows.bat

# 2. In a new terminal, start Ollama (if using local LLM):
ollama serve

# 3. In another terminal, start backend:
cd backend
python app.py

# 4. In another terminal, start frontend:
npm run dev

# 5. Open http://localhost:5173 in browser
```

### For Mac/Linux Users:

```bash
# 1. Make script executable
chmod +x start-unix.sh

# 2. Run the setup script
./start-unix.sh

# 3. Follow on-screen instructions...
```

---

## 🔗 Architecture Overview

Your chatbot connection works like this:

```
User Message
    ↓
React Frontend (ChatWindow.jsx)
    ↓
chatService.sendMessage()
    ↓
HTTP POST to Backend (/api/chat)
    ↓
Flask Backend (app.py)
    ↓
RAGPipeline
    ├─ Retrieve relevant policies
    ├─ Call LLM Server (Ollama/OpenAI/etc)
    └─ Format response with sources
    ↓
Response with answer + sources
    ↓
Display in chatbot
```

---

## 🛠️ Configuration Options

### Option 1: Ollama (Local LLM - RECOMMENDED)

**Best For**: Development, fast responses, no API costs

Steps:

1. Download from https://ollama.ai
2. Install and run: `ollama serve`
3. In another terminal: `ollama pull llama2`
4. Create `backend/.env`:
   ```env
   LLM_PROVIDER=ollama
   LLM_MODEL=llama2
   LLM_BASE_URL=http://localhost:11434
   ```
5. Start backend: `python backend/app.py`

### Option 2: OpenAI API

**Best For**: Production, better quality responses

Steps:

1. Get API key from https://platform.openai.com/api-keys
2. Create `backend/.env`:
   ```env
   LLM_PROVIDER=openai
   LLM_MODEL=gpt-3.5-turbo
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Start backend: `python backend/app.py`

### Option 3: Hugging Face API

**Best For**: Open source models

Steps:

1. Get API key from https://huggingface.co/settings/tokens
2. Create `backend/.env`:
   ```env
   LLM_PROVIDER=huggingface
   LLM_MODEL=meta-llama/Llama-2-7b-chat-hf
   HUGGINGFACE_API_KEY=hf_your-key-here
   ```
3. Start backend: `python backend/app.py`

---

## ✅ Verification Steps

### 1. Test Backend Connection

```bash
# Check backend is running
curl http://localhost:5000/api/health

# Expected response:
# {"status": "online", "rag_ready": true, ...}
```

### 2. Test Chat Endpoint

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is GST?", "history": []}'

# Expected response:
# {"answer": "GST is...", "sources": [...], "confidence": 0.85}
```

### 3. Test Frontend

1. Open http://localhost:5173 in browser
2. Type a message in the chatbot
3. Wait for response (may take 10-30 seconds)
4. You should see the LLM's answer

### 4. Automated Testing

```bash
cd backend
python test_llm_setup.py

# This will test everything automatically and show results
```

---

## 📊 File Structure

```
Policylens/
├── LLM_INTEGRATION_GUIDE.md          ← Detailed setup guide
├── SETUP_CHECKLIST.md                ← Quick reference checklist
├── README_LLM_SETUP.md               ← This file
├── start-windows.bat                 ← Windows quick start
├── start-unix.sh                     ← Unix/Linux/Mac quick start
│
├── backend/
│   ├── .env.example                  ← Configuration template
│   ├── app.py                        ← Flask backend
│   ├── rag_pipeline.py               ← RAG logic (existing)
│   ├── rag_pipeline_enhanced.py      ← Enhanced RAG (optional)
│   ├── test_llm_setup.py             ← Setup tester
│   ├── requirements.txt              ← Python dependencies
│   └── ...other files
│
├── src/
│   ├── services/
│   │   └── chatService.js            ← Frontend API calls
│   ├── components/
│   │   └── chatbot/
│   │       └── ChatWindow.jsx        ← Chat UI
│   └── ...other files
│
└── ...other files
```

---

## 🎯 Next Steps

### Immediate (Today):

1. [ ] Choose your LLM provider (Ollama recommended)
2. [ ] Follow the guide for your platform (Windows/Mac/Linux)
3. [ ] Run setup script
4. [ ] Test the connection

### Short Term (This Week):

1. [ ] Customize policies in `backend/data/india_policies.json`
2. [ ] Adjust LLM parameters for better responses
3. [ ] Add more test questions
4. [ ] Set up logging

### Medium Term (This Month):

1. [ ] Add user authentication
2. [ ] Implement chat history persistence
3. [ ] Add response rating/feedback
4. [ ] Set up monitoring

### Long Term (Future):

1. [ ] Deploy to production
2. [ ] Set up Docker
3. [ ] Add CI/CD pipeline
4. [ ] Scale to multiple servers

---

## 🐛 Troubleshooting Quick Links

**Problem**: Can't connect to Ollama
→ See [LLM_INTEGRATION_GUIDE.md - Troubleshooting](./LLM_INTEGRATION_GUIDE.md#troubleshooting)

**Problem**: Frontend can't reach backend
→ See [SETUP_CHECKLIST.md - CORS error](./SETUP_CHECKLIST.md#issue-cors-error-in-browser)

**Problem**: Slow responses
→ See [LLM_INTEGRATION_GUIDE.md - Slow Responses](./LLM_INTEGRATION_GUIDE.md#troubleshooting)

**Problem**: Empty responses
→ Run `python backend/test_llm_setup.py` to diagnose

---

## 📚 Key Files for Different Tasks

| Task                    | File                               |
| ----------------------- | ---------------------------------- |
| Set up everything       | `LLM_INTEGRATION_GUIDE.md`         |
| Track progress          | `SETUP_CHECKLIST.md`               |
| Quick start (Windows)   | `start-windows.bat`                |
| Quick start (Mac/Linux) | `start-unix.sh`                    |
| Test setup              | `backend/test_llm_setup.py`        |
| Configure backend       | `backend/.env.example`             |
| Enhanced features       | `backend/rag_pipeline_enhanced.py` |

---

## 💡 Tips & Tricks

### Faster Responses

- Use smaller model: `neural-chat` instead of `llama2`
- Reduce `NUM_PREDICT` in `.env`
- Use `temperature=0.5` for faster, more focused responses

### Better Responses

- Use larger model: `orca` or `mistral`
- Increase `NUM_PREDICT` to 1000
- Add more policies to knowledge base
- Adjust system prompt in `rag_pipeline.py`

### Debugging Issues

1. Check logs: Backend console output
2. Check browser: F12 → Console tab for errors
3. Run tester: `python backend/test_llm_setup.py`
4. Check network: F12 → Network tab for failed requests

### Development Workflow

1. Keep 3 terminals open: Ollama, Backend, Frontend
2. Use `npm run dev` for hot reload (frontend)
3. Restart backend after `.env` changes
4. Reload browser (Ctrl+Shift+R) to clear cache

---

## 🤝 Support Resources

- **Ollama Docs**: https://github.com/jmorganca/ollama
- **Flask Docs**: https://flask.palletsprojects.com
- **React Docs**: https://react.dev
- **Your Policy Data**: `backend/data/india_policies.json`

---

## ✨ What You Can Now Do

With this setup, you can:

✅ Ask questions about Indian government policies
✅ Get AI-powered responses with sources
✅ Switch between different LLM models
✅ Use local (Ollama) or cloud (OpenAI) LLMs
✅ Add custom policies to the knowledge base
✅ Deploy to production
✅ Scale to multiple users

---

## 🎉 Ready to Go!

Choose your starting point:

1. **Detailed Setup?** → Read [LLM_INTEGRATION_GUIDE.md](./LLM_INTEGRATION_GUIDE.md)
2. **Quick Start?** → Run `start-windows.bat` or `./start-unix.sh`
3. **Verify Setup?** → Run `python backend/test_llm_setup.py`
4. **Check Progress?** → Use [SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)

**Start with the guide that matches your style and skill level. Good luck! 🚀**

---

## Version Info

- **Created**: April 2024
- **Backend**: Flask with RAG + LLM
- **Frontend**: React with chat UI
- **LLM Options**: Ollama, OpenAI, Hugging Face
- **Python**: 3.8+
- **Node.js**: 16+

---

**Questions? Check the docs, run the tester, or review the troubleshooting section!**
