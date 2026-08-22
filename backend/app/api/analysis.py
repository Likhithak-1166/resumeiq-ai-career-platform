from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.resume import Resume
from app.models.analysis import ResumeAnalysis
from app.schemas.schemas import (
    AnalysisCreateRequest, AnalysisResponse, ImproveSectionRequest, ImproveSectionResponse
)
from app.services.ai_service import AIService

router = APIRouter(tags=["Analysis"])

@router.post("/resumes/{resume_id}/analyze", response_model=AnalysisResponse, status_code=status.HTTP_201_CREATED)
def analyze_resume(
    resume_id: int,
    request: AnalysisCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    # Run AI Analysis Engine
    try:
        raw_result = AIService.analyze_resume(
            resume_text=resume.raw_text,
            target_role=request.target_role,
            job_description=request.job_description
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Analysis failed: {str(e)}")

    # Store analysis record
    new_analysis = ResumeAnalysis(
        resume_id=resume.id,
        user_id=current_user.id,
        target_role=request.target_role,
        overall_score=raw_result.get("overall_score", 75),
        ats_score=raw_result.get("ats_score", 70),
        job_match_score=raw_result.get("job_match_score", 0),
        section_scores=raw_result.get("section_scores", {}),
        strengths=raw_result.get("strengths", []),
        weaknesses=raw_result.get("weaknesses", []),
        missing_skills=raw_result.get("missing_skills", []),
        existing_skills=raw_result.get("existing_skills", []),
        keyword_analysis=raw_result.get("keyword_analysis", []),
        improvement_suggestions=raw_result.get("improvement_suggestions", []),
        learning_recommendations=raw_result.get("learning_recommendations", []),
        project_recommendations=raw_result.get("project_recommendations", [])
    )
    db.add(new_analysis)
    db.commit()
    db.refresh(new_analysis)
    return new_analysis

@router.get("/analyses", response_model=List[AnalysisResponse])
def get_user_analyses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(ResumeAnalysis).filter(ResumeAnalysis.user_id == current_user.id).order_by(ResumeAnalysis.created_at.desc()).all()

@router.get("/analyses/{analysis_id}", response_model=AnalysisResponse)
def get_analysis_by_id(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    analysis = db.query(ResumeAnalysis).filter(
        ResumeAnalysis.id == analysis_id,
        ResumeAnalysis.user_id == current_user.id
    ).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis record not found")
    return analysis

@router.post("/resume/improve", response_model=ImproveSectionResponse)
def improve_section(
    request: ImproveSectionRequest,
    current_user: User = Depends(get_current_user)
):
    if not request.original_text.strip():
        raise HTTPException(status_code=400, detail="Original text cannot be empty.")
    
    result = AIService.improve_section(
        original_text=request.original_text,
        section_type=request.section_type,
        target_role=request.target_role or "Software Engineer"
    )
    return result
