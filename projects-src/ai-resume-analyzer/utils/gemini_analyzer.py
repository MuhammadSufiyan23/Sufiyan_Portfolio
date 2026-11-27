"""
Google Gemini API Integration for Resume Analysis.
Falls back to a realistic mock response when no API key is configured.
"""

import json
import os
import random
from typing import Any

try:
    import google.generativeai as genai
    GENAI_AVAILABLE = True
except ImportError:
    GENAI_AVAILABLE = False


# ---------------------------------------------------------------------------
# Prompt template
# ---------------------------------------------------------------------------

ANALYSIS_PROMPT = """
You are an expert ATS (Applicant Tracking System) resume analyst and career coach.
Analyse the following resume text and return a JSON object with EXACTLY this structure:

{{
  "ats_score": <integer 0–100>,
  "key_skills": [<list of skill strings found in the resume>],
  "missing_keywords": [<list of important keywords/skills commonly expected but missing>],
  "improvements": [<list of specific, actionable improvement suggestions as strings>],
  "summary": "<overall 2-3 sentence summary of the candidate's profile>"
}}

Resume Text:
---
{resume_text}
---

Rules:
- ats_score must reflect formatting quality, keyword density, and clarity (0 = terrible, 100 = perfect).
- key_skills: list up to 15 skills.
- missing_keywords: list up to 10 important keywords absent from the resume.
- improvements: provide 5–7 concrete, actionable suggestions.
- summary: concise professional evaluation.
- Return ONLY valid JSON — no markdown fences, no extra text.
"""


# ---------------------------------------------------------------------------
# Mock response (used when API key is absent)
# ---------------------------------------------------------------------------

def _mock_analysis_response() -> dict:
    """Return a realistic-looking mock analysis for demo purposes."""
    score = random.randint(62, 78)
    return {
        "ats_score": score,
        "key_skills": [
            "Python", "Machine Learning", "Data Analysis",
            "SQL", "Git", "REST APIs", "Pandas", "NumPy",
            "Communication", "Problem Solving",
        ],
        "missing_keywords": [
            "Docker", "Kubernetes", "CI/CD",
            "Cloud (AWS/GCP/Azure)", "Unit Testing",
            "Agile / Scrum", "TypeScript",
        ],
        "improvements": [
            "Add measurable achievements (e.g. 'Reduced inference time by 30%') instead of vague duty descriptions.",
            "Include a concise professional summary at the top tailored to the target role.",
            "List cloud platform certifications or experience (AWS, GCP, Azure) as these are heavily ATS-weighted.",
            "Incorporate relevant keywords from the job description — many ATS scanners match exact phrases.",
            "Quantify project impact: users served, accuracy metrics, performance gains.",
            "Ensure consistent date formatting (Month Year) across all experience entries.",
            "Add a dedicated 'Technical Skills' section near the top for fast ATS parsing.",
        ],
        "summary": (
            "The candidate shows a solid foundation in Python-based data science and "
            "analytical roles. While core technical skills are present, the resume lacks "
            "DevOps/cloud keywords and quantified impact statements, which limits its ATS "
            f"score to {score}/100. Targeted improvements could push this above 85."
        ),
        "_is_mock": True,
    }


# ---------------------------------------------------------------------------
# Real Gemini analysis
# ---------------------------------------------------------------------------

def _call_gemini(resume_text: str, api_key: str) -> dict:
    """
    Call the Gemini API and parse the JSON response.

    Args:
        resume_text: Cleaned resume text to analyse.
        api_key: Google Generative AI API key.

    Returns:
        Parsed analysis dict.

    Raises:
        RuntimeError: If the API call or JSON parsing fails.
    """
    if not GENAI_AVAILABLE:
        raise ImportError(
            "google-generativeai package is not installed. "
            "Run: pip install google-generativeai"
        )

    genai.configure(api_key=api_key)

    # Truncate very long resumes to stay within token limits
    max_chars = 12_000
    truncated_text = resume_text[:max_chars]
    if len(resume_text) > max_chars:
        truncated_text += "\n[... truncated for length ...]"

    prompt = ANALYSIS_PROMPT.format(resume_text=truncated_text)

    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        generation_config={
            "temperature": 0.3,
            "top_p": 0.95,
            "max_output_tokens": 2048,
        },
    )

    response = model.generate_content(prompt)
    raw_text = response.text.strip()

    # Strip accidental markdown fences if the model wraps in ```json … ```
    if raw_text.startswith("```"):
        raw_text = raw_text.split("```")[1]
        if raw_text.startswith("json"):
            raw_text = raw_text[4:]
    raw_text = raw_text.strip()

    try:
        result = json.loads(raw_text)
    except json.JSONDecodeError as exc:
        raise RuntimeError(
            f"Gemini returned non-JSON output. Raw response:\n{raw_text}\n\nError: {exc}"
        )

    result["_is_mock"] = False
    return result


# ---------------------------------------------------------------------------
# Public entry point
# ---------------------------------------------------------------------------

def analyse_resume(resume_text: str, api_key: str | None = None) -> dict[str, Any]:
    """
    Analyse a resume and return structured feedback.

    Tries to use the Gemini API if `api_key` is provided (or set via the
    GEMINI_API_KEY environment variable). Falls back to a mock response
    otherwise — useful for demo / offline use.

    Args:
        resume_text: Cleaned plain-text content of the resume.
        api_key: Optional Google AI API key. Reads GEMINI_API_KEY env var
                 if not supplied.

    Returns:
        dict with keys: ats_score, key_skills, missing_keywords,
                        improvements, summary, _is_mock.
    """
    resolved_key = api_key or os.getenv("GEMINI_API_KEY", "").strip()

    if not resolved_key:
        # No API key — return mock data so the app still works as a demo
        return _mock_analysis_response()

    try:
        return _call_gemini(resume_text, resolved_key)
    except Exception as exc:
        # On any API failure, fall back to mock but surface the error message
        mock = _mock_analysis_response()
        mock["_api_error"] = str(exc)
        mock["_is_mock"] = True
        return mock
