import requests
import io
import time

BASE_URL = "http://127.0.0.1:8000/api"

def run_tests():
    print("--- STARTING RESUMEIQ END-TO-END VERIFICATION ---")

    # 1. Health Check
    res = requests.get(f"{BASE_URL}/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    print("[PASS] Health Check Passed:", res.json())

    # 2. Register Unique User
    unique_email = f"candidate_{int(time.time())}@resumeiq.com"
    user_data = {
        "name": "ResumeIQ Test Candidate",
        "email": unique_email,
        "password": "securepassword123"
    }
    res = requests.post(f"{BASE_URL}/auth/register", json=user_data)
    assert res.status_code == 201, f"Registration failed: {res.text}"
    print("[PASS] Registration Passed:", res.json()["email"])

    # 3. Login User
    login_data = {
        "email": unique_email,
        "password": "securepassword123"
    }
    res = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    assert res.status_code == 200, f"Login failed: {res.text}"
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print("[PASS] Login Passed! JWT Token acquired.")

    # 4. Get Current User Profile
    res = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    assert res.status_code == 200, f"Get me failed: {res.text}"
    print("[PASS] Profile Fetch Passed:", res.json()["email"])

    # 5. Upload Resume File
    sample_resume_content = """
    JOHN DOE
    Email: john.doe@example.com | Phone: (555) 019-2834
    Summary: Dedicated Backend Software Engineer with experience in Java, REST APIs, SQL, and Git.

    TECHNICAL SKILLS:
    Languages: Java, SQL, JavaScript, HTML, CSS
    Frameworks & Tools: Git, REST API, MySQL, Maven, JUnit

    PROFESSIONAL EXPERIENCE:
    Software Developer | TechCorp Inc. (2022 - Present)
    • Developed responsive web applications and backend REST APIs using Java and MySQL.
    • Optimized database queries, reducing response times across key service endpoints.

    EDUCATION:
    B.S. in Computer Science | University of Engineering (2018 - 2022)
    """

    files = {
        'file': ('sample_resume.pdf', io.BytesIO(sample_resume_content.encode('utf-8')), 'application/pdf')
    }
    res = requests.post(f"{BASE_URL}/resumes/upload", headers=headers, files=files)
    assert res.status_code == 201, f"Upload failed: {res.text}"
    resume_id = res.json()["id"]
    print("[PASS] Resume Upload & Parsing Passed! Resume ID:", resume_id)

    # 6. Run AI Analysis
    analysis_req = {
        "target_role": "Java Developer",
        "job_description": "We are seeking a Java Developer with Spring Boot, Microservices, REST API, SQL, Docker, and Git experience."
    }
    res = requests.post(f"{BASE_URL}/resumes/{resume_id}/analyze", headers=headers, json=analysis_req)
    assert res.status_code == 201, f"Analyze failed: {res.text}"
    analysis = res.json()
    assert "overall_score" in analysis, "overall_score missing from analysis response"
    assert "ats_score" in analysis, "ats_score missing from analysis response"
    print(f"[PASS] AI Analysis Passed! Overall Score: {analysis['overall_score']}/100, ATS Score: {analysis['ats_score']}%")

    # 7. Run Job Match
    job_match_req = {
        "resume_id": resume_id,
        "target_role": "Java Developer",
        "job_description": "Looking for Java developer proficient in Spring Boot, Microservices, Docker, PostgreSQL."
    }
    res = requests.post(f"{BASE_URL}/job-match", headers=headers, json=job_match_req)
    assert res.status_code == 201, f"Job Match failed: {res.text}"
    job_match = res.json()
    print(f"[PASS] Job Match Passed! Match Score: {job_match['match_score']}%")

    # 8. AI Section Improvement
    improve_req = {
        "original_text": "Developed a website using HTML, CSS and JavaScript.",
        "section_type": "bullet_point",
        "target_role": "Software Engineer"
    }
    res = requests.post(f"{BASE_URL}/resume/improve", headers=headers, json=improve_req)
    assert res.status_code == 200, f"Section improvement failed: {res.text}"
    imp_res = res.json()
    print("[PASS] AI Section Improvement Passed!")
    print("  Original:", imp_res["original_text"])
    print("  ATS Rewrite:", imp_res["ats_friendly"])
    print("  Achievement Rewrite:", imp_res["achievement_focused"])

    # 9. Dashboard Stats
    res = requests.get(f"{BASE_URL}/dashboard/stats", headers=headers)
    assert res.status_code == 200, f"Dashboard stats failed: {res.text}"
    stats = res.json()
    print("[PASS] Dashboard Stats Passed! Total Analyses:", stats["total_analyses"])

    print("\n==============================================")
    print("ALL END-TO-END VERIFICATION TESTS PASSED 100%!")
    print("==============================================")

if __name__ == "__main__":
    run_tests()
