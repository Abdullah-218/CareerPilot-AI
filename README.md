# 🚀 CareerPilot-AI: Agentic Career Navigator

> **AI-Powered Career Operating System** — Navigate, assess, and accelerate your career with intelligent agents

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Python](https://img.shields.io/badge/Python_3.11+-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [User Flow](#-user-flow)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### 🤖 **6 Specialized AI Agents**
- **Resume Analyzer Agent** — Extract skills, experience, and career insights from resumes (PDF/Image)
- **Readiness Assessment Agent** — Evaluate your readiness for target roles with 10 AI-generated questions
- **Market Intelligence Agent** — Real-time market analysis, salary ranges, and demand scores
- **Roadmap Agent** — Generate personalized 5-month action plans with weekly milestones
- **Action Assessment Agent** — Evaluate mastery of individual actions with dynamic scoring
- **Rerouting Agent** — Smart career pivoting with confidence-based role suggestions
- **Feedback Agent** — Comprehensive progress analysis and recommendations

### 🎯 **Core Capabilities**
- ✅ Real-time confidence tracking (±1 per action, clamped 0-100)
- ✅ Smart rerouting when confidence drops below 40
- ✅ Resume parsing (PDF + OCR for images)
- ✅ Hands-on AI mentor for practical tasks
- ✅ Interactive dashboards with charts
- ✅ All AI processing server-side (GPT-4 class via Groq)
- ✅ Persistent user context with MongoDB Atlas

---

## 🛠 Tech Stack

**Backend**
- FastAPI (Python 3.11+)
- Groq API (openai/gpt-oss-120b)
- MongoDB Atlas (cloud database)
- PyMongo (with SRV support)
- PDFMiner + OCR (resume parsing)

**Frontend**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts (data visualization)
- Zustand (state management)
- Axios (API client)

---

## 📁 Project Structure

```
CareerPilot-AI/
├── backend/                      # FastAPI backend
│   ├── agents/                   # AI agent implementations
│   │   ├── agentic_career_navigator.py  # All 6 agents
│   │   ├── hands_on_agent.py
│   │   └── orchestrator_wrapper.py
│   ├── core/                     # Core utilities
│   │   └── user_context.py       # Context management
│   ├── database/                 # Database layer
│   │   ├── db.py                 # MongoDB client
│   │   ├── mongo_store.py        # Persistence
│   │   └── schemas.py            # Pydantic models
│   ├── data/                     # User data storage
│   │   ├── resumes/              # Uploaded resumes
│   │   ├── user_contexts/        # User JSON contexts
│   │   └── exports/              # Context exports
│   ├── main.py                   # FastAPI app entry
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/                     # Next.js frontend
│   ├── src/
│   │   ├── app/                  # App router pages
│   │   │   ├── auth/
│   │   │   ├── onboarding/
│   │   │   ├── readiness/
│   │   │   ├── dashboard/
│   │   │   ├── roadmap/
│   │   │   ├── market/
│   │   │   ├── hands-on/
│   │   │   ├── reroute/
│   │   │   ├── feedback/
│   │   │   └── result/
│   │   ├── components/           # React components
│   │   ├── lib/                  # API client
│   │   └── store/                # Zustand store
│   ├── public/                   # Static assets
│   ├── package.json
│   └── .env.local.example
│
├── LICENSE
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- MongoDB Atlas account (free tier)
- Groq API key (free at https://console.groq.com)

### 1️⃣ MongoDB Atlas Setup (5 minutes)

**Create Free Cluster**
1. Go to https://cloud.mongodb.com → Sign up/Login
2. **"Build a Database"** → **M0 Free** tier → Create
3. Choose any cloud provider + region

**Create Database User**
1. Left sidebar → **Database Access** → **Add New Database User**
2. Authentication: **Password**
3. Username: `career_pilot` (or your choice)
4. Generate a secure password → **Save it!**
5. Role: **Read and write to any database** → Add User

**Configure Network Access**
1. Left sidebar → **Network Access** → **Add IP Address**
2. **"Allow Access from Anywhere"** (0.0.0.0/0) for development
3. Confirm

**Get Connection String**
1. Left sidebar → **Database** → **Connect** on your cluster
2. **Drivers** → Python → 3.6+
3. Copy connection string:
   ```
   mongodb+srv://career_pilot:<password>@cluster0.xxxxx.mongodb.net/
   ```
4. Replace `<password>` with your actual password

---

### 2️⃣ Backend Setup

```bash
cd backend

# Create environment file
cp .env.example .env
```

**Edit `.env`** with your credentials:
```env
# Groq API (get free key at https://console.groq.com)
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# MongoDB Atlas
MONGO_URI=mongodb+srv://career_pilot:YourPassword@cluster0.xxxxx.mongodb.net/
MONGO_DB=career_pilot_db
MONGO_COLL=users

# Frontend CORS
FRONTEND_URL=http://localhost:3000
```

**Install & Run**
```bash
# Install dependencies
pip install -r requirements.txt

# Start backend server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

**Verify Backend**
- Terminal should show: `[DB] Connected to MongoDB Atlas -> career_pilot_db.users`
- Visit: http://localhost:8000/health
- Should return: `{"status":"ok","mongo":true,"groq_key_set":true}`

---

### 3️⃣ Frontend Setup

```bash
cd frontend

# Create environment file
cp .env.local.example .env.local
```

**The `.env.local` should contain:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Install & Run**
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

**Access Application**
- Open browser: http://localhost:3000
- You should see the CareerPilot-AI landing page

---

## ⚙️ Configuration

### Environment Variables

**Backend (`backend/.env`)**
```env
GROQ_API_KEY=           # Required: Groq API key for AI agents
MONGO_URI=              # Required: MongoDB Atlas connection string
MONGO_DB=               # Database name (default: career_pilot_db)
MONGO_COLL=             # Collection name (default: users)
FRONTEND_URL=           # Frontend URL for CORS (default: http://localhost:3000)
RESUME_UPLOAD_DIR=      # Optional: Custom resume storage path
DEBUG=                  # Optional: Enable debug mode (true/false)
```

**Frontend (`frontend/.env.local`)**
```env
NEXT_PUBLIC_API_URL=    # Backend API URL (default: http://localhost:8000)
```


---

## 📚 API Documentation

### Core Endpoints

| Method | Endpoint | Description | Agent Used |
|--------|----------|-------------|------------|
| `GET` | `/health` | Health check | - |
| `POST` | `/api/onboard` | Create/update user profile | MarketIntelligenceAgent |
| `POST` | `/api/resume/upload` | Upload & analyze resume | ResumeAnalyzerAgent |
| `POST` | `/api/readiness/start` | Generate readiness questions | ReadinessAssessmentAgent |
| `POST` | `/api/readiness/evaluate` | Evaluate readiness answers | ReadinessAssessmentAgent |
| `GET` | `/api/dashboard/{user_id}` | Get user dashboard data | - |
| `GET` | `/api/roadmap/{user_id}` | Get current roadmap | - |
| `POST` | `/api/roadmap/regenerate` | Regenerate roadmap | RoadmapAgent |
| `POST` | `/api/action/questions` | Generate action questions | ActionAssessmentAgent |
| `POST` | `/api/action/assess` | Evaluate action answers | ActionAssessmentAgent |
| `GET` | `/api/market/{user_id}` | Get market intelligence | MarketIntelligenceAgent |
| `POST` | `/api/reroute` | Analyze/execute reroute | ReroutingAgent |
| `POST` | `/api/feedback` | Generate feedback report | FeedbackAgent |
| `POST` | `/api/hands-on/chat` | Hands-on mentoring chat | HandsOnAgent |

### Request/Response Examples

**Onboarding**
```json
POST /api/onboard
{
  "name": "John Doe",
  "email": "john@example.com",
  "target_role": "Full Stack Developer",
  "skills": ["Python", "React", "MongoDB"],
  "strengths": ["Problem solving", "Quick learner"],
  "weaknesses": ["Public speaking"],
  "experience_years": 2
}

Response: {
  "user_id": "user_1234567890",
  "message": "User created successfully",
  "profile": {...},
  "exists": false
}
```

**Readiness Assessment**
```json
POST /api/readiness/start
{
  "user_id": "user_1234567890"
}

Response: {
  "user_id": "user_1234567890",
  "questions": [
    "Explain the difference between REST and GraphQL...",
    "How would you optimize a slow database query?",
    ...
  ]
}
```

---

## 🔄 User Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      Landing Page (/)                       │
│                 Features • Stats • Get Started              │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 Authentication (/auth)                      │
│              Email entry → New or Existing User             │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 Onboarding (/onboarding)                    │
│       Step 1: Profile • Step 2: Skills • Step 3: Role      │
│               Optional: Upload Resume (PDF/Image)           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│            Readiness Assessment (/readiness)                │
│        10 AI-generated questions • One per screen           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Assessment Result (/result)                    │
│         Score Gauge • Adjacent Roles • Recommendations      │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Dashboard (/dashboard)                     │
│         Central Hub: Stats • Progress Chart • Quick Links   │
└────────┬─────────┬──────────┬──────────┬─────────┬─────────┘
         │         │          │          │         │
    ┌────▼───┐ ┌──▼─────┐ ┌──▼──────┐ ┌─▼──────┐ ┌▼────────┐
    │Roadmap │ │Market  │ │Hands-On │ │Reroute │ │Feedback │
    │(/road  │ │(/mark  │ │(/hands  │ │(/rero  │ │(/feed   │
    │map)    │ │et)     │ │-on)     │ │ute)    │ │back)    │
    └────────┘ └────────┘ └─────────┘ └────────┘ └─────────┘
```

### Detailed Page Descriptions

**1. Landing Page (`/`)**
- Hero section with particle background
- Feature highlights (6 agents)
- Statistics showcase
- Call-to-action buttons

**2. Authentication (`/auth`)**
- Email-based user identification
- Checks for existing users
- Creates new user ID if needed

**3. Onboarding (`/onboarding`)**
- **Step 1:** Name, email, phone, experience
- **Step 2:** Skills (tag input), strengths, weaknesses
- **Step 3:** Target role selection
- **Optional:** Resume upload (PDF/PNG/JPG)

**4. Readiness Assessment (`/readiness`)**
- 10 dynamically generated questions
- Progress bar (1/10, 2/10, ...)
- One question per screen
- AI evaluates all answers together

**5. Result Page (`/result`)**
- Circular score gauge (0-100)
- Pass/Fail indicator
- Evaluation summary
- Safer adjacent roles (if score < 50)
- Advanced adjacent roles (if score ≥ 80)

**6. Dashboard (`/dashboard`)** — **Central Hub**
- Key metrics cards (readiness, confidence, progress)
- Weekly score trend chart
- Quick access to all features
- Real-time data sync

**7. Roadmap (`/roadmap`)**
- 5-month personalized plan
- 4 actions per month (20 total)
- Expandable month accordion
- "Start Assessment" for each action
- Progress tracking (pending/completed/failed)

**8. Market Intelligence (`/market`)**
- Demand score for target role
- Salary range estimates
- Top hiring companies
- Required skills breakdown
- Market trends visualization

**9. Hands-On Mentoring (`/hands-on`)**
- Interactive AI mentor chat
- Task-based learning
- Step-by-step guidance
- Real-time conversation

**10. Rerouting (`/reroute`)**
- Confidence circle visualization
- Current role vs. alternatives
- Suggested safer roles (if confidence < 40)
- Return option (if confidence ≥ 80)
- One-click role switch

**11. Feedback (`/feedback`)**
- Comprehensive progress analysis
- Strengths & areas for improvement
- Milestone achievements
- Personalized recommendations

---

## 🎯 Roadmap & Action Assessment

### How It Works

Each roadmap contains **5 months** × **4 actions** = **20 total actions**

**Action States:**
- `pending` — Not yet attempted
- `completed` — Score ≥ 50
- `failed` — Score < 50

**Assessment Flow:**

1. **Click "Start Assessment"** on any pending action
   - Frontend calls `POST /api/action/questions`
   - `ActionAssessmentAgent` generates 10 context-specific questions

2. **Answer Questions** (one per screen)
   - Progress bar updates (1/10, 2/10, ...)
   - Answers stored in frontend state

3. **Submit Final Answer**
   - Frontend calls `POST /api/action/assess`
   - `ActionAssessmentAgent` evaluates all answers
   - GPT generates score (0-100) and feedback

4. **Score Processing**
   - Score saved to MongoDB action
   - **Score ≥ 50:** Action marked `completed`, confidence +1
   - **Score < 50:** Action marked `failed`, confidence -1
   - Automatic reroute check runs

5. **Result Display**
   - Score shown with pass/fail indicator
   - Feedback displayed
   - Confidence score updated
   - Dashboard refreshes

---

## 🔧 Architecture

### Key Design Principles

**✅ Server-Side AI Processing**
- All GPT/LLM calls happen in backend
- Frontend only displays results
- No API keys exposed to client

**✅ Ephemeral Q&A**
- Questions generated on-demand
- Stored in memory during session
- Never persisted to database
- Only scores & summaries saved

**✅ Confidence-Based Routing**
- Dynamic tracking: ±1 per action
- Clamped to [0, 100]
- Automatic reroute suggestions:
  - < 40: Suggest safer roles
  - ≥ 80: Allow return to previous role

**✅ MongoDB Schema**
```javascript
{
  user_id: "user_1234567890",
  profile: { /* name, email, skills, ... */ },
  career_state: { /* current_target_role, role_history */ },
  readiness_assessment: { /* score, status, summary */ },
  active_roadmap: {
    generated_for_role: "Full Stack Developer",
    steps: [
      {
        month: 1,
        step_title: "Foundations",
        actions: [
          {
            action_id: "m1w1",
            week: 1,
            action_title: "Setup development environment",
            status: "completed",
            score: 85
          },
          ...
        ]
      },
      ...
    ]
  },
  confidence_score: 67,
  market_analysis: { /* cached market data */ },
  ...
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Issues

**Error:** `[DB] Atlas connection failed`

**Solutions:**
1. **Check Connection String**
   - Verify `MONGO_URI` in `.env`
   - Ensure password has no unescaped special characters
   - URL-encode password if it contains `@`, `:`, `/`, etc.

2. **Network Access**
   - Go to Atlas → Network Access
   - Ensure your IP is whitelisted
   - Or use `0.0.0.0/0` for development

3. **User Permissions**
   - Atlas → Database Access
   - User must have "Read and write to any database" role

**Error:** `pymongo.errors.ConfigurationError: ... dnspython`

**Solution:**
```bash
pip install 'pymongo[srv]'
```

---

### API Key Issues

**Error:** `GROQ_API_KEY not set`

**Solutions:**
1. Ensure `.env` file exists in `backend/` folder (not root)
2. Verify key format: `GROQ_API_KEY=gsk_...`
3. Restart backend server after editing `.env`

**Get Free Groq API Key:**
- Visit https://console.groq.com
- Sign up / Log in
- Navigate to API Keys section
- Create new key → Copy to `.env`

---

### Frontend Connection Issues

**Error:** Questions not loading in assessment

**Cause:** Backend regenerates questions if session cache is cold

**Solution:** This is expected behavior — wait a few seconds for GPT generation

**Error:** Network Error / Cannot reach backend

**Solutions:**
1. Verify backend is running on port 8000
2. Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
3. Check browser console for CORS errors
4. Verify `FRONTEND_URL` in `backend/.env` matches frontend URL

---

### Resume Upload Issues

**Error:** Resume processing fails

**Solutions:**
1. **Supported formats:** PDF, PNG, JPG only
2. **Install dependencies:**
   ```bash
   pip install pdfminer.six PyPDF2 pytesseract pillow
   ```
3. **OCR (for images):**
   - macOS: `brew install tesseract`
   - Ubuntu: `sudo apt-get install tesseract-ocr`
   - Windows: Download from https://github.com/UB-Mannheim/tesseract/wiki

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 👨‍💻 Author

Built with ❤️ by Abdullah

---

## 🙏 Acknowledgments

- **Groq** for lightning-fast LLM inference
- **MongoDB Atlas** for reliable cloud database
- **Vercel** for Next.js framework
- **FastAPI** for modern Python web framework

---

**CareerPilot-AI** — Your AI-powered career co-pilot 🚀
