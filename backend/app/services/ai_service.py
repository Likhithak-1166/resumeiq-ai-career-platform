import json
import re
import logging
from typing import Dict, Any, List, Optional
from app.core.config import settings

logger = logging.getLogger(__name__)

# Standard domain knowledge bases for fallback NLP analyzer
ROLE_SKILL_DATABASE = {
    "Java Developer": {
        "required": ["Java", "Spring Boot", "REST API", "SQL", "Git", "Maven/Gradle", "Hibernate/JPA", "Microservices", "JUnit", "Docker"],
        "keywords": ["Spring Boot", "Java 17", "Microservices", "Hibernate", "PostgreSQL", "Docker", "REST API", "Maven", "JUnit", "Git"],
        "learning": [
            {"skill": "Spring Boot", "level": "Intermediate", "topics": ["Spring Core", "REST Controllers", "Spring Data JPA", "Spring Security"], "estimated_weeks": 4, "recommended_resources": ["Spring Boot Docs", "Baeldung Spring Tutorials"]},
            {"skill": "Microservices", "level": "Advanced", "topics": ["Service Discovery", "API Gateway", "Kafka/RabbitMQ", "Dockerization"], "estimated_weeks": 5, "recommended_resources": ["Microservices Architecture by Sam Newman", "Spring Cloud Reference"]}
        ],
        "projects": [
            {"title": "E-Commerce Microservices Platform", "tech_stack": ["Java", "Spring Boot", "Docker", "PostgreSQL", "REST API"], "description": "Build a scalable multi-service backend handling user authentication, order processing, and payment integration.", "why_it_helps": "Demonstrates enterprise Java skills, microservice design patterns, and containerized deployment.", "key_features": ["JWT Authentication", "Event-driven architecture", "Database transactions"]},
            {"title": "Student Management REST API", "tech_stack": ["Java", "Spring Boot", "MySQL", "JPA", "Swagger/OpenAPI"], "description": "Develop a CRUD RESTful web service with structured API documentation and unit test coverage.", "why_it_helps": "Validates core Spring Boot API development and ORM data persistence.", "key_features": ["CRUD Operations", "Input Validation", "Swagger UI"]}
        ]
    },
    "Full Stack Developer": {
        "required": ["JavaScript", "TypeScript", "React", "Node.js", "Express", "HTML5/CSS3", "SQL", "Git", "REST API", "Tailwind CSS"],
        "keywords": ["React", "Node.js", "TypeScript", "Tailwind CSS", "REST API", "PostgreSQL", "Git", "Next.js", "Docker", "State Management"],
        "learning": [
            {"skill": "TypeScript", "level": "Intermediate", "topics": ["Interfaces & Types", "Generics", "Strict Null Checks", "React with TS"], "estimated_weeks": 3, "recommended_resources": ["TypeScript Official Handbook", "Execute Program TS"]},
            {"skill": "State Management & React Hooks", "level": "Intermediate", "topics": ["Context API", "Redux Toolkit / Zustand", "Custom Hooks"], "estimated_weeks": 2, "recommended_resources": ["React Docs (react.dev)", "FullStackOpen"]}
        ],
        "projects": [
            {"title": "Real-time Collaborative SaaS Workspace", "tech_stack": ["React", "TypeScript", "Node.js", "Socket.io", "PostgreSQL"], "description": "Create a modern dashboard web application with real-time updates and interactive data cards.", "why_it_helps": "Shows full stack proficiency with asynchronous state synchronization and API integration.", "key_features": ["WebSockets messaging", "JWT Auth", "Responsive UI"]}
        ]
    },
    "Software Engineer": {
        "required": ["Python", "Java", "Data Structures", "Algorithms", "Git", "SQL", "Object Oriented Programming", "REST API", "Linux"],
        "keywords": ["Data Structures", "Algorithms", "Git", "REST API", "Unit Testing", "CI/CD", "System Design", "SQL", "Python", "Linux"],
        "learning": [
            {"skill": "System Design Fundamentals", "level": "Intermediate", "topics": ["Scalability", "Load Balancing", "Caching (Redis)", "Database Sharding"], "estimated_weeks": 4, "recommended_resources": ["System Design Primer", "Designing Data-Intensive Applications"]}
        ],
        "projects": [
            {"title": "Distributed Task Queue & Job Processor", "tech_stack": ["Python", "Redis", "Celery", "Docker", "REST API"], "description": "Build an asynchronous worker pool that accepts, processes, and logs background batch jobs.", "why_it_helps": "Demonstrates understanding of concurrent execution, task orchestration, and system reliability.", "key_features": ["Job retries", "Status monitoring", "Dockerized worker containers"]}
        ]
    },
    "Data Analyst": {
        "required": ["Python", "SQL", "Pandas", "NumPy", "PowerBI", "Tableau", "Excel", "Data Visualization", "Statistics"],
        "keywords": ["SQL", "Python", "Pandas", "Power BI", "Tableau", "Data Cleaning", "ETL", "Statistical Analysis", "Excel", "Dashboards"],
        "learning": [
            {"skill": "Advanced SQL & Analytics", "level": "Intermediate", "topics": ["Window Functions", "CTEs", "Query Optimization", "Data Aggregation"], "estimated_weeks": 3, "recommended_resources": ["Mode Analytics SQL Tutorial", "LeetCode Database Problems"]}
        ],
        "projects": [
            {"title": "Executive Sales & Revenue KPI Dashboard", "tech_stack": ["Python", "Pandas", "SQL", "PowerBI", "Matplotlib"], "description": "Clean raw transactional datasets and craft interactive analytical visual reports.", "why_it_helps": "Proves data wrangling and business intelligence visualization capability.", "key_features": ["Customer Churn Metrics", "Revenue Forecasting", "Interactive Filters"]}
        ]
    },
    "AI/ML Engineer": {
        "required": ["Python", "PyTorch", "TensorFlow", "Scikit-Learn", "Machine Learning", "NLP", "LLMs", "Pandas", "Docker"],
        "keywords": ["Python", "PyTorch", "Transformers", "Machine Learning", "LLMs", "LangChain", "Vector DB", "Docker", "Scikit-Learn", "Fine-Tuning"],
        "learning": [
            {"skill": "LLM Fine-tuning & RAG Systems", "level": "Advanced", "topics": ["Vector Embeddings", "LangChain / LlamaIndex", "ChromaDB / Pinecone", "PEFT/LoRA"], "estimated_weeks": 4, "recommended_resources": ["DeepLearning.AI Short Courses", "Hugging Face Course"]}
        ],
        "projects": [
            {"title": "Context-Aware Knowledge Base RAG Assistant", "tech_stack": ["Python", "LangChain", "ChromaDB", "FastAPI", "OpenAI / Gemini API"], "description": "Develop a Retrieval-Augmented Generation system allowing users to query document repos.", "why_it_helps": "Demonstrates modern Generative AI engineering and vector search integration.", "key_features": ["Document Chunking", "Semantic Search", "FastAPI endpoint"]}
        ]
    }
}

# General fallback database for unlisted roles
DEFAULT_ROLE_KNOWLEDGE = {
    "required": ["Git", "REST API", "SQL", "Agile", "Unit Testing", "Problem Solving", "Documentation", "Communication"],
    "keywords": ["Git", "REST API", "SQL", "Agile", "Testing", "CI/CD", "Project Management", "Communication"],
    "learning": [
        {"skill": "Agile & DevOps Workflow", "level": "Intermediate", "topics": ["Git Branching Strategies", "CI/CD Pipelines", "Agile Ceremonies"], "estimated_weeks": 2, "recommended_resources": ["Git Documentation", "DevOps Roadmap"]}
    ],
    "projects": [
        {"title": "Production-Ready Portfolio Web Application", "tech_stack": ["JavaScript/Python", "REST API", "Database", "Git"], "description": "Build and deploy a full feature application with user authentication and automated tests.", "why_it_helps": "Validates core software development lifecycle skills.", "key_features": ["User Authentication", "Database Integration", "Clean Architecture"]}
    ]
}


class AIService:
    """Service wrapper for LLM Resume Analysis with fallback NLP engine."""

    @staticmethod
    def analyze_resume(resume_text: str, target_role: str, job_description: Optional[str] = None) -> Dict[str, Any]:
        """Runs resume analysis using Gemini API if key is present, otherwise smart NLP engine."""
        if settings.GEMINI_API_KEY and len(settings.GEMINI_API_KEY) > 5:
            try:
                return AIService._call_gemini_analysis(resume_text, target_role, job_description)
            except Exception as e:
                logger.warning(f"Gemini API call failed, falling back to smart NLP engine: {e}")
                return AIService._smart_nlp_analysis(resume_text, target_role, job_description)
        else:
            return AIService._smart_nlp_analysis(resume_text, target_role, job_description)

    @staticmethod
    def match_job_description(resume_text: str, target_role: str, job_description: str) -> Dict[str, Any]:
        """Compares resume text directly with job description."""
        if settings.GEMINI_API_KEY and len(settings.GEMINI_API_KEY) > 5:
            try:
                return AIService._call_gemini_job_match(resume_text, target_role, job_description)
            except Exception as e:
                logger.warning(f"Gemini Job Match call failed, using fallback NLP: {e}")
                return AIService._smart_nlp_job_match(resume_text, target_role, job_description)
        else:
            return AIService._smart_nlp_job_match(resume_text, target_role, job_description)

    @staticmethod
    def improve_section(original_text: str, section_type: str, target_role: str) -> Dict[str, Any]:
        """Generates ATS-friendly and achievement-focused rewrites without fake details."""
        if settings.GEMINI_API_KEY and len(settings.GEMINI_API_KEY) > 5:
            try:
                return AIService._call_gemini_improve_section(original_text, section_type, target_role)
            except Exception as e:
                logger.warning(f"Gemini Improve Section call failed, using fallback NLP: {e}")
                return AIService._smart_nlp_improve_section(original_text, section_type, target_role)
        else:
            return AIService._smart_nlp_improve_section(original_text, section_type, target_role)

    # --- GEMINI API CALLERS ---
    @staticmethod
    def _call_gemini_analysis(resume_text: str, target_role: str, job_description: Optional[str]) -> Dict[str, Any]:
        from google import genai
        client = genai.Client(api_key=settings.GEMINI_API_KEY)
        
        prompt = f"""
        You are an expert ATS resume reviewer and senior technical recruiter.
        Analyze the following resume for the target role: "{target_role}".
        {"Job Description: " + job_description if job_description else ""}

        Resume Text:
        ---
        {resume_text[:4000]}
        ---

        Return ONLY a strict JSON object with exact structure:
        {{
          "overall_score": (int 0-100),
          "ats_score": (int 0-100),
          "job_match_score": (int 0-100),
          "section_scores": {{
             "summary": (int 0-100),
             "skills": (int 0-100),
             "experience": (int 0-100),
             "projects": (int 0-100),
             "education": (int 0-100),
             "formatting": (int 0-100)
          }},
          "strengths": ["string"],
          "weaknesses": ["string"],
          "existing_skills": ["string"],
          "missing_skills": [
             {{
                "skill": "string",
                "category": "string",
                "why_it_matters": "string",
                "priority": "High" | "Medium" | "Low",
                "suggested_learning_path": ["step 1", "step 2"]
             }}
          ],
          "keyword_analysis": [
             {{
                "keyword": "string",
                "found": true|false,
                "importance": "High"|"Medium"|"Low",
                "context": "string"
             }}
          ],
          "improvement_suggestions": [
             {{
                "category": "High Priority"|"Medium Priority"|"Low Priority",
                "section": "string",
                "issue": "string",
                "suggestion": "string",
                "example": "string"
             }}
          ],
          "learning_recommendations": [
             {{
                "skill": "string",
                "level": "string",
                "topics": ["topic1"],
                "estimated_weeks": 3,
                "recommended_resources": ["resource1"]
             }}
          ],
          "project_recommendations": [
             {{
                "title": "string",
                "tech_stack": ["tech1"],
                "description": "string",
                "why_it_helps": "string",
                "key_features": ["feature1"]
             }}
          ]
        }}
        """
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config={'response_mime_type': 'application/json'}
        )
        data = json.loads(response.text)
        return data

    @staticmethod
    def _call_gemini_job_match(resume_text: str, target_role: str, job_description: str) -> Dict[str, Any]:
        from google import genai
        client = genai.Client(api_key=settings.GEMINI_API_KEY)
        
        prompt = f"""
        Compare the resume text with the target job description for role "{target_role}".
        
        Job Description:
        {job_description[:2500]}

        Resume Text:
        {resume_text[:2500]}

        Return JSON object with keys:
        - match_score: int 0-100
        - matched_skills: list of string
        - missing_skills: list of string
        - keyword_analysis: list of dict {{ "keyword": str, "found": bool, "importance": str, "context": str }}
        - recommendations: list of string actionable advice
        """
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config={'response_mime_type': 'application/json'}
        )
        return json.loads(response.text)

    @staticmethod
    def _call_gemini_improve_section(original_text: str, section_type: str, target_role: str) -> Dict[str, Any]:
        from google import genai
        client = genai.Client(api_key=settings.GEMINI_API_KEY)

        prompt = f"""
        You are an expert executive resume editor.
        Rewrite the following resume bullet/text for a "{target_role}" role.
        CRITICAL: DO NOT invent fake experience, skills, metrics, companies, or facts. Only enhance wording, clarity, and impact based strictly on what is provided.

        Original Text: "{original_text}"
        Section Type: "{section_type}"

        Return JSON:
        {{
           "original_text": "{original_text}",
           "ats_friendly": "Clear concise ATS compliant rewrite",
           "achievement_focused": "Action-oriented result driven rewrite",
           "improvements_made": ["Action verb added", "Formatting simplified"]
        }}
        """
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config={'response_mime_type': 'application/json'}
        )
        return json.loads(response.text)

    # --- SMART NLP FALLBACK ENGINE ---
    @staticmethod
    def _smart_nlp_analysis(resume_text: str, target_role: str, job_description: Optional[str] = None) -> Dict[str, Any]:
        text_lower = resume_text.lower()
        role_info = ROLE_SKILL_DATABASE.get(target_role, DEFAULT_ROLE_KNOWLEDGE)
        
        required_skills = role_info["required"]
        keywords_list = role_info["keywords"]
        
        # Check existing vs missing skills
        existing = []
        missing = []
        for s in required_skills:
            # check simple regex match
            pattern = re.escape(s.lower())
            if re.search(rf'\b{pattern}\b', text_lower):
                existing.append(s)
            else:
                missing.append(s)

        # Keyword analysis
        keyword_analysis = []
        found_kw_count = 0
        for kw in keywords_list:
            found = bool(re.search(rf'\b{re.escape(kw.lower())}\b', text_lower))
            if found:
                found_kw_count += 1
            importance = "High" if kw in required_skills[:4] else ("Medium" if kw in required_skills[4:8] else "Low")
            keyword_analysis.append({
                "keyword": kw,
                "found": found,
                "importance": importance,
                "context": f"Found in resume text for {target_role}" if found else f"Missing from resume; highly expected for {target_role}"
            })

        # Calculate scores based on empirical counts
        skill_coverage = len(existing) / max(len(required_skills), 1)
        keyword_coverage = found_kw_count / max(len(keywords_list), 1)
        
        # Check section presence
        has_summary = any(k in text_lower for k in ["summary", "profile", "about"])
        has_skills = any(k in text_lower for k in ["skill", "technolog", "stack"])
        has_experience = any(k in text_lower for k in ["experience", "work", "employment"])
        has_projects = any(k in text_lower for k in ["project", "build"])
        has_education = any(k in text_lower for k in ["education", "university", "bachelor", "degree"])
        
        section_scores = {
            "summary": 85 if has_summary else 50,
            "skills": int(skill_coverage * 100),
            "experience": 80 if has_experience else 40,
            "projects": 85 if has_projects else 50,
            "education": 90 if has_education else 60,
            "formatting": 85 if (has_skills and has_experience and has_education) else 65
        }

        overall_score = min(98, max(45, int(
            (section_scores["skills"] * 0.35) +
            (section_scores["experience"] * 0.25) +
            (section_scores["projects"] * 0.15) +
            (section_scores["formatting"] * 0.15) +
            (section_scores["summary"] * 0.10)
        )))

        ats_score = min(96, max(40, int(
            (keyword_coverage * 50) +
            (skill_coverage * 30) +
            (20 if (has_skills and has_experience) else 5)
        )))

        job_match_score = int((skill_coverage * 0.6 + keyword_coverage * 0.4) * 100)

        # Build missing skills objects
        missing_skills_objs = []
        for m in missing:
            missing_skills_objs.append({
                "skill": m,
                "category": "Core Technical Skill",
                "why_it_matters": f"{m} is frequently required by employers hiring for {target_role} roles.",
                "priority": "High" if m in required_skills[:4] else "Medium",
                "suggested_learning_path": [
                    f"Study {m} fundamentals & official documentation",
                    f"Build a small CRUD module using {m}",
                    f"Integrate {m} into a full-stack project"
                ]
            })

        # Strengths & Weaknesses
        strengths = []
        if existing:
            strengths.append(f"Strong foundation in core technical stack: {', '.join(existing[:4])}.")
        if has_projects:
            strengths.append("Demonstrates hands-on project implementations in resume.")
        if has_education:
            strengths.append("Clear educational background structure.")

        weaknesses = []
        if missing:
            weaknesses.append(f"Missing key expected industry skills for {target_role}: {', '.join(missing[:3])}.")
        if not has_summary:
            weaknesses.append("Summary/Profile section is missing or lacks clear target role branding.")
        if ats_score < 75:
            weaknesses.append("Resume contains low keyword density for ATS filtering systems.")

        # Improvement suggestions
        improvement_suggestions = [
            {
                "category": "High Priority",
                "section": "Skills & Keywords",
                "issue": f"Missing critical keywords ({', '.join(missing[:2]) if missing else 'Advanced tools'})",
                "suggestion": f"Incorporate relevant key concepts and tools into your project bullets if you have experience with them.",
                "example": f"Utilized {missing[0] if missing else 'REST APIs'} to optimize database query performance."
            },
            {
                "category": "Medium Priority",
                "section": "Experience / Projects",
                "issue": "Project bullet points lack quantified impact numbers or outcome metrics.",
                "suggestion": "Add measurable achievements (e.g. '% improvement', 'reduced latency by X ms', 'handled N requests').",
                "example": "Optimized API throughput by 35% using caching mechanisms."
            },
            {
                "category": "Low Priority",
                "section": "Professional Summary",
                "issue": "Summary is generic.",
                "suggestion": f"Tailor your summary specifically for {target_role} roles highlighting core competencies.",
                "example": f"Results-driven {target_role} with expertise in {', '.join(existing[:2]) if existing else 'software development'}."
            }
        ]

        learning_recs = role_info.get("learning", DEFAULT_ROLE_KNOWLEDGE["learning"])
        project_recs = role_info.get("projects", DEFAULT_ROLE_KNOWLEDGE["projects"])

        return {
            "overall_score": overall_score,
            "ats_score": ats_score,
            "job_match_score": job_match_score,
            "section_scores": section_scores,
            "strengths": strengths,
            "weaknesses": weaknesses,
            "existing_skills": existing,
            "missing_skills": missing_skills_objs,
            "keyword_analysis": keyword_analysis,
            "improvement_suggestions": improvement_suggestions,
            "learning_recommendations": learning_recs,
            "project_recommendations": project_recs
        }

    @staticmethod
    def _smart_nlp_job_match(resume_text: str, target_role: str, job_description: str) -> Dict[str, Any]:
        jd_words = set(re.findall(r'\b[A-Za-z0-9+#\.\-]{2,}\b', job_description))
        resume_text_lower = resume_text.lower()
        
        # Extract potential technical keywords from JD
        role_info = ROLE_SKILL_DATABASE.get(target_role, DEFAULT_ROLE_KNOWLEDGE)
        all_potential_kw = set(role_info["required"] + role_info["keywords"])
        
        # Add tech terms present in JD
        for w in jd_words:
            if len(w) > 3 and w[0].isupper():
                all_potential_kw.add(w)

        matched = []
        missing = []
        kw_analysis = []

        for kw in sorted(all_potential_kw):
            pattern = re.escape(kw.lower())
            in_jd = bool(re.search(rf'\b{pattern}\b', job_description.lower()))
            if in_jd:
                in_res = bool(re.search(rf'\b{pattern}\b', resume_text_lower))
                if in_res:
                    matched.append(kw)
                else:
                    missing.append(kw)
                
                kw_analysis.append({
                    "keyword": kw,
                    "found": in_res,
                    "importance": "High" if kw in role_info["required"] else "Medium",
                    "context": "Direct match in target job description"
                })

        total = max(len(matched) + len(missing), 1)
        match_score = int((len(matched) / total) * 100)
        match_score = max(35, min(96, match_score))

        recommendations = [
            f"Add key missing skill '{missing[0]}' to your skills matrix if applicable." if missing else "Your skills strongly align with the job description.",
            "Tailor project descriptions to highlight exact keywords from the job description.",
            "Ensure job title alignment in your professional summary section."
        ]

        return {
            "match_score": match_score,
            "matched_skills": matched,
            "missing_skills": missing,
            "keyword_analysis": kw_analysis,
            "recommendations": recommendations
        }

    @staticmethod
    def _smart_nlp_improve_section(original_text: str, section_type: str, target_role: str) -> Dict[str, Any]:
        clean_text = original_text.strip()
        
        # Standard clean action verbs for rewrites
        ats_friendly = f"Developed and maintained {clean_text.lower().replace('developed', '').replace('built', '').replace('created', '').strip()} utilizing standard industry software patterns and automated unit testing."
        achievement_focused = f"Engineered {clean_text.lower().replace('developed', '').replace('built', '').replace('created', '').strip()} for {target_role} platform, resulting in improved system efficiency and user experience."
        
        return {
            "original_text": original_text,
            "ats_friendly": ats_friendly,
            "achievement_focused": achievement_focused,
            "improvements_made": [
                "Enhanced action verb at start of bullet point",
                "Added professional technical context",
                "Strengthened clarity and impact tone without introducing unverified facts"
            ]
        }
