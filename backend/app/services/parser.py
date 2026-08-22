import os
import re
from typing import Dict, Any
import pymupdf as fitz  # PyMuPDF
import docx

def extract_text_from_pdf(file_path: str) -> str:
    """Extract text content from PDF using PyMuPDF with UTF-8 text fallback."""
    text_chunks = []
    try:
        doc = fitz.open(file_path)
        for page in doc:
            text_chunks.append(page.get_text())
        doc.close()
        extracted = "\n".join(text_chunks).strip()
        if extracted:
            return extracted
    except Exception:
        pass
    
    # Fallback for plain text mock files
    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return f.read().strip()
    except Exception as e:
        raise ValueError(f"Failed to extract text from PDF: {str(e)}")

def extract_text_from_docx(file_path: str) -> str:
    """Extract text content from DOCX using python-docx with fallback."""
    try:
        doc = docx.Document(file_path)
        full_text = []
        for para in doc.paragraphs:
            if para.text.strip():
                full_text.append(para.text.strip())
        for table in doc.tables:
            for row in table.rows:
                row_text = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                if row_text:
                    full_text.append(" | ".join(row_text))
        extracted = "\n".join(full_text).strip()
        if extracted:
            return extracted
    except Exception:
        pass

    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return f.read().strip()
    except Exception as e:
        raise ValueError(f"Failed to extract text from DOCX: {str(e)}")

def parse_resume_sections(text: str) -> Dict[str, Any]:
    """
    Basic heuristic section parsing to split raw resume text into key sections:
    Contact, Summary, Skills, Experience, Education, Projects, Certifications.
    """
    sections = {
        "contact": "",
        "summary": "",
        "skills": [],
        "experience": [],
        "education": [],
        "projects": [],
        "certifications": []
    }
    
    email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text)
    phone_match = re.search(r'\(?\+?\d{1,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}', text)
    
    sections["contact"] = {
        "email": email_match.group(0) if email_match else "",
        "phone": phone_match.group(0) if phone_match else "",
    }

    header_keywords = {
        "summary": r'(?:summary|profile|about me|objective)',
        "skills": r'(?:skills|technical skills|technologies|expertise|core competencies)',
        "experience": r'(?:experience|work experience|employment history|work history|professional experience)',
        "projects": r'(?:projects|personal projects|key projects|academic projects)',
        "education": r'(?:education|academic background|qualification|degrees)',
        "certifications": r'(?:certifications|certificates|licenses|achievements)'
    }

    lines = text.splitlines()
    current_section = "summary"
    buffers = {k: [] for k in header_keywords.keys()}

    for line in lines:
        clean_line = line.strip()
        if not clean_line:
            continue
        
        matched_header = None
        for sec_name, pattern in header_keywords.items():
            if re.match(rf'^{pattern}\s*$', clean_line, re.IGNORECASE) or re.match(rf'^{pattern}:', clean_line, re.IGNORECASE):
                matched_header = sec_name
                break
        
        if matched_header:
            current_section = matched_header
        else:
            buffers[current_section].append(clean_line)

    sections["summary"] = " ".join(buffers["summary"][:5])
    sections["skills"] = [s.strip() for line in buffers["skills"] for s in re.split(r'[,|•·\n]', line) if len(s.strip()) > 1][:30]
    sections["experience"] = buffers["experience"]
    sections["education"] = buffers["education"]
    sections["projects"] = buffers["projects"]
    sections["certifications"] = buffers["certifications"]

    return sections
