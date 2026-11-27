"""
PDF Text Extraction Utility
Handles extracting text content from uploaded PDF resumes.
"""

import io
import re
from typing import Tuple

try:
    import PyPDF2
    PYPDF2_AVAILABLE = True
except ImportError:
    PYPDF2_AVAILABLE = False


def extract_text_from_pdf(file_bytes: bytes) -> Tuple[str, int]:
    """
    Extract text from a PDF file given its raw bytes.

    Args:
        file_bytes: Raw bytes of the PDF file.

    Returns:
        A tuple of (extracted_text, page_count).
        Returns ("", 0) on failure.
    """
    if not PYPDF2_AVAILABLE:
        raise ImportError(
            "PyPDF2 is not installed. Run: pip install PyPDF2"
        )

    extracted_text = ""
    page_count = 0

    try:
        pdf_stream = io.BytesIO(file_bytes)
        reader = PyPDF2.PdfReader(pdf_stream)
        page_count = len(reader.pages)

        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                extracted_text += page_text + "\n"

    except PyPDF2.errors.PdfReadError as e:
        raise ValueError(f"Could not read PDF — file may be corrupted or encrypted: {e}")
    except Exception as e:
        raise RuntimeError(f"Unexpected error while extracting PDF text: {e}")

    return extracted_text.strip(), page_count


def clean_resume_text(raw_text: str) -> str:
    """
    Clean extracted PDF text for better AI analysis.
    - Normalise whitespace
    - Remove non-printable characters
    - Collapse multiple blank lines

    Args:
        raw_text: The raw text extracted from the PDF.

    Returns:
        Cleaned text string.
    """
    # Remove non-printable / control characters (keep newlines & tabs)
    text = re.sub(r"[^\x09\x0A\x0D\x20-\x7E]", " ", raw_text)

    # Collapse multiple spaces into one
    text = re.sub(r"[ \t]+", " ", text)

    # Collapse more than two consecutive newlines
    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()


def get_resume_stats(text: str, page_count: int) -> dict:
    """
    Return basic statistics about the extracted resume text.

    Args:
        text: Cleaned resume text.
        page_count: Number of pages in the PDF.

    Returns:
        Dictionary with word_count, char_count, page_count.
    """
    words = text.split()
    return {
        "word_count": len(words),
        "char_count": len(text),
        "page_count": page_count,
    }
