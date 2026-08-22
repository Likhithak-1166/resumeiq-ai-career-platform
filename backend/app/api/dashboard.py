from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.resume import Resume
from app.models.analysis import ResumeAnalysis
from app.models.job_match import JobMatch
from app.schemas.schemas import DashboardStats

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resumes_count = db.query(Resume).filter(Resume.user_id == current_user.id).count()
    analyses = db.query(ResumeAnalysis).filter(ResumeAnalysis.user_id == current_user.id).order_by(ResumeAnalysis.created_at.asc()).all()
    latest_job_match = db.query(JobMatch).filter(JobMatch.user_id == current_user.id).order_by(JobMatch.created_at.desc()).first()

    latest_analysis = analyses[-1] if analyses else None

    # Score progression timeline
    score_history = []
    for idx, a in enumerate(analyses, 1):
        score_history.append({
            "version": f"v{idx}",
            "date": a.created_at.strftime("%b %d, %Y"),
            "overall_score": a.overall_score,
            "ats_score": a.ats_score,
            "job_match_score": a.job_match_score,
            "target_role": a.target_role
        })

    recent_analyses = []
    for a in reversed(analyses[-5:]):
        recent_analyses.append({
            "id": a.id,
            "resume_id": a.resume_id,
            "target_role": a.target_role,
            "overall_score": a.overall_score,
            "ats_score": a.ats_score,
            "job_match_score": a.job_match_score,
            "created_at": a.created_at.isoformat()
        })

    total_skill_gaps = len(latest_analysis.missing_skills) if latest_analysis and latest_analysis.missing_skills else 0
    total_projects_rec = len(latest_analysis.project_recommendations) if latest_analysis and latest_analysis.project_recommendations else 0

    return DashboardStats(
        latest_resume_score=latest_analysis.overall_score if latest_analysis else 0,
        latest_ats_score=latest_analysis.ats_score if latest_analysis else 0,
        latest_job_match=latest_job_match.match_score if latest_job_match else (latest_analysis.job_match_score if latest_analysis else 0),
        total_skill_gaps=total_skill_gaps,
        total_projects_recommended=total_projects_rec,
        total_resumes=resumes_count,
        total_analyses=len(analyses),
        score_history=score_history,
        recent_analyses=recent_analyses
    )
