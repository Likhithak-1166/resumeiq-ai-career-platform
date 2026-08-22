from datetime import datetime
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, EmailStr, Field

# --- AUTH SCHEMAS ---
class UserRegister(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    user_id: Optional[int] = None

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime

    class Config:
        from_attributes = True

# --- RESUME SCHEMAS ---
class ResumeOut(BaseModel):
    id: int
    user_id: int
    filename: str
    file_type: str
    parsed_sections: Optional[Dict[str, Any]] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ResumeDetailOut(ResumeOut):
    raw_text: str

# --- AI ANALYSIS SCHEMAS ---
class SectionScores(BaseModel):
    summary: int = 0
    skills: int = 0
    experience: int = 0
    projects: int = 0
    education: int = 0
    formatting: int = 0

class KeywordItem(BaseModel):
    keyword: str
    found: bool
    importance: str  # "High", "Medium", "Low"
    context: Optional[str] = None

class ImprovementSuggestion(BaseModel):
    category: str  # "High Priority", "Medium Priority", "Low Priority"
    section: str
    issue: str
    suggestion: str
    example: Optional[str] = None

class SkillGapItem(BaseModel):
    skill: str
    category: str
    why_it_matters: str
    priority: str  # "High", "Medium", "Low"
    suggested_learning_path: List[str] = []

class LearningRecommendation(BaseModel):
    skill: str
    level: str
    topics: List[str]
    estimated_weeks: int
    recommended_resources: List[str] = []

class ProjectRecommendation(BaseModel):
    title: str
    tech_stack: List[str]
    description: str
    why_it_helps: str
    key_features: List[str]

class AnalysisCreateRequest(BaseModel):
    target_role: str
    job_description: Optional[str] = None

class AnalysisResponse(BaseModel):
    id: int
    resume_id: int
    target_role: str
    overall_score: int
    ats_score: int
    job_match_score: int
    section_scores: SectionScores
    strengths: List[str]
    weaknesses: List[str]
    missing_skills: List[SkillGapItem]
    existing_skills: List[str]
    keyword_analysis: List[KeywordItem]
    improvement_suggestions: List[ImprovementSuggestion]
    learning_recommendations: List[LearningRecommendation]
    project_recommendations: List[ProjectRecommendation]
    created_at: datetime

    class Config:
        from_attributes = True

# --- JOB MATCH SCHEMAS ---
class JobMatchRequest(BaseModel):
    resume_id: int
    target_role: str
    job_title: Optional[str] = None
    job_description: str

class JobMatchResponse(BaseModel):
    id: int
    resume_id: int
    target_role: str
    job_title: Optional[str]
    match_score: int
    matched_skills: List[str]
    missing_skills: List[str]
    keyword_analysis: List[KeywordItem]
    recommendations: List[str]
    created_at: datetime

    class Config:
        from_attributes = True

# --- SECTION IMPROVEMENT SCHEMAS ---
class ImproveSectionRequest(BaseModel):
    original_text: str
    section_type: str = "bullet_point"  # summary, experience, bullet_point, project
    target_role: Optional[str] = "Software Engineer"

class ImproveSectionResponse(BaseModel):
    original_text: str
    ats_friendly: str
    achievement_focused: str
    improvements_made: List[str]

# --- DASHBOARD SCHEMAS ---
class DashboardStats(BaseModel):
    latest_resume_score: Optional[int] = 0
    latest_ats_score: Optional[int] = 0
    latest_job_match: Optional[int] = 0
    total_skill_gaps: int = 0
    total_projects_recommended: int = 0
    total_resumes: int = 0
    total_analyses: int = 0
    score_history: List[Dict[str, Any]] = []
    recent_analyses: List[Dict[str, Any]] = []
