import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class ResumeAnalysis(Base):
    __tablename__ = "resume_analyses"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    target_role = Column(String, nullable=False)
    
    overall_score = Column(Integer, nullable=False)
    ats_score = Column(Integer, nullable=False)
    job_match_score = Column(Integer, nullable=False, default=0)
    
    section_scores = Column(JSON, nullable=False)  # summary, skills, experience, projects, education, formatting
    strengths = Column(JSON, nullable=False)
    weaknesses = Column(JSON, nullable=False)
    missing_skills = Column(JSON, nullable=False)
    existing_skills = Column(JSON, nullable=False)
    keyword_analysis = Column(JSON, nullable=False)
    improvement_suggestions = Column(JSON, nullable=False)
    learning_recommendations = Column(JSON, nullable=False)
    project_recommendations = Column(JSON, nullable=False)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="analyses")
    resume = relationship("Resume", back_populates="analyses")
