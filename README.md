# ResumeIQ – AI Resume Analyzer & Career Assistant 🚀

**ResumeIQ** is an AI-powered career platform designed to help job seekers, software engineers, and candidates analyze their resumes, pass ATS applicant tracking systems, identify target role skill gaps, receive real-time section rewrites, and follow personalized learning roadmaps & project recommendations.

---

## ✨ Features

- **🔒 Secure JWT Authentication**: User registration, login, token authentication, and protected routes.
- **📄 Resume Text Parser**: Extracts text from PDF (PyMuPDF) and DOCX (`python-docx`) formats.
- **🤖 Dual AI Engine**: Google Gemini API (`gemini-2.5-flash`) with a smart offline NLP fallback engine for zero downtime.
- **📊 Detailed Score Breakdown**: Overall Resume Score, ATS Compatibility Score, Section Scores (Summary, Skills, Experience, Projects, Education, Formatting).
- **🎯 Job Description Matcher**: Compare your resume against any target job posting to get match score %, matched keywords, missing keywords, and match suggestions.
- **✨ AI Section & Bullet Rewriter**: Generates ATS-friendly and achievement-focused rewrites with zero hallucinated facts.
- **🗺️ Skill Gap & Learning Roadmap**: Identify missing skills for target roles (Java Developer, Full Stack, AI/ML, Data Analyst, Software Engineer, Cloud Engineer, etc.) with structured learning paths.
- **🛠️ Portfolio Project Recommendations**: Hands-on project ideas engineered to fill missing skills on your resume.
- **📈 Score Progression Chart**: Track overall score improvements over time using Recharts interactive trend graphs.
- **🖨️ PDF Report Download**: Printable CSS styling to download full analysis reports (`window.print()`).

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide React, Axios, React Router v6.
- **Backend**: Python 3.13, FastAPI, Uvicorn, SQLAlchemy ORM, Pydantic, PyMuPDF, python-docx, PyJWT, bcrypt.
- **Database**: SQLite (default zero-dependency) / PostgreSQL compatible.
- **AI Service Layer**: Google Gemini API (`google-genai`) with intelligent NLP fallback engine.

---

## 📁 Repository Structure

```text
resumeiq-ai-career-platform/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py
│   │   │   ├── resumes.py
│   │   │   ├── analysis.py
│   │   │   ├── job_match.py
│   │   │   └── dashboard.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── database.py
│   │   │   └── security.py
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── resume.py
│   │   │   ├── analysis.py
│   │   │   └── job_match.py
│   │   ├── schemas/
│   │   │   └── schemas.py
│   │   ├── services/
│   │   │   ├── parser.py
│   │   │   └── ai_service.py
│   │   └── main.py
│   ├── test_e2e.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── README.md
└── .gitignore
```

---

## ⚡ Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/Likhithak-1166/resumeiq-ai-career-platform.git
cd resumeiq-ai-career-platform
```

### 2. Backend Setup
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
Backend server will run at `http://127.0.0.1:8000` with Swagger docs at `http://127.0.0.1:8000/docs`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend web application will run at `http://localhost:5173/`.

---

## 🔑 Environment Variables

Copy `backend/.env.example` to `backend/.env`:
```env
SECRET_KEY=resumeiq_super_secret_jwt_key_2026
DATABASE_URL=sqlite:///./resumeiq.db
GEMINI_API_KEY=your_gemini_api_key_here  # Optional: smart NLP engine activates automatically if omitted
```

---

## 📜 License

MIT License. Designed & Built for ResumeIQ Platform.
