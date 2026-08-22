from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.resume import Resume
from app.models.job_match import JobMatch
from app.schemas.schemas import JobMatchRequest, JobMatchResponse
from app.services.ai_service import AIService

router = APIRouter(prefix="/job-match", tags=["Job Match"])

@router.post("", response_model=JobMatchResponse, status_code=status.HTTP_201_CREATED)
def match_job_description(
    request: JobMatchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == request.resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    if not request.job_description.strip():
        raise HTTPException(status_code=400, detail="Job description text cannot be empty.")

    raw_result = AIService.match_job_description(
        resume_text=resume.raw_text,
        target_role=request.target_role,
        job_description=request.job_description
    )

    new_match = JobMatch(
        resume_id=resume.id,
        user_id=current_user.id,
        target_role=request.target_role,
        job_title=request.job_title,
        job_description=request.job_description,
        match_score=raw_result.get("match_score", 0),
        matched_skills=raw_result.get("matched_skills", []),
        missing_skills=raw_result.get("missing_skills", []),
        keyword_analysis=raw_result.get("keyword_analysis", []),
        recommendations=raw_result.get("recommendations", [])
    )
    db.add(new_match)
    db.commit()
    db.refresh(new_match)
    return new_match

@router.get("/{match_id}", response_model=JobMatchResponse)
def get_job_match(
    match_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    match = db.query(JobMatch).filter(JobMatch.id == match_id, JobMatch.user_id == current_user.id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Job match record not found")
    return match
