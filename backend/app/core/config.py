import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "ResumeIQ – AI Resume Analyzer & Career Assistant"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "resumeiq_super_secret_jwt_key_2026_change_in_production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./resumeiq.db")
    
    # AI API Configuration
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    
    # File Storage
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads"))
    MAX_FILE_SIZE_MB: int = 10  # 10 MB limit
    ALLOWED_EXTENSIONS: set = {".pdf", ".docx"}

settings = Settings()

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
