"""
Gemini API wrapper for generating flashcards.
Falls back to mock data when no API key is provided.
"""

import json
import os
import re
from typing import Optional

# ---------------------------------------------------------------------------
# Mock fallback data – 10 real Python flashcards
# ---------------------------------------------------------------------------
MOCK_FLASHCARDS = [
    {
        "question": "What is a Python list comprehension?",
        "answer": "A concise way to create lists using the syntax `[expression for item in iterable if condition]`. "
                  "Example: `squares = [x**2 for x in range(10)]`",
        "difficulty": "easy",
    },
    {
        "question": "What is the difference between `is` and `==` in Python?",
        "answer": "`==` checks value equality (whether two objects have the same value), while `is` checks identity "
                  "(whether two variables point to the exact same object in memory).",
        "difficulty": "medium",
    },
    {
        "question": "What is a Python decorator?",
        "answer": "A decorator is a function that wraps another function to extend its behavior without modifying it. "
                  "Decorators are applied with the `@decorator_name` syntax above a function definition.",
        "difficulty": "medium",
    },
    {
        "question": "Explain Python's GIL (Global Interpreter Lock).",
        "answer": "The GIL is a mutex that protects access to Python objects, preventing multiple native threads from "
                  "executing Python bytecode at once. It simplifies memory management but limits CPU-bound multi-threading.",
        "difficulty": "hard",
    },
    {
        "question": "What are *args and **kwargs in Python?",
        "answer": "`*args` collects extra positional arguments into a tuple. `**kwargs` collects extra keyword arguments "
                  "into a dictionary. They allow functions to accept a variable number of arguments.",
        "difficulty": "medium",
    },
    {
        "question": "What is the difference between a shallow copy and a deep copy?",
        "answer": "A shallow copy (`copy.copy()`) creates a new object but references the same nested objects. "
                  "A deep copy (`copy.deepcopy()`) recursively copies all nested objects, creating fully independent data.",
        "difficulty": "medium",
    },
    {
        "question": "What are Python generators and when would you use them?",
        "answer": "Generators are functions that use `yield` to lazily produce values one at a time, saving memory. "
                  "Use them when iterating over large datasets or infinite sequences where loading everything at once is impractical.",
        "difficulty": "hard",
    },
    {
        "question": "What is `__init__` vs `__new__` in Python classes?",
        "answer": "`__new__` is called to create the instance (allocates memory). `__init__` is called to initialise it "
                  "(sets attributes). Override `__new__` for singletons or immutable types; override `__init__` for normal setup.",
        "difficulty": "hard",
    },
    {
        "question": "What is the purpose of Python's `with` statement?",
        "answer": "The `with` statement is used for context management. It ensures that setup and teardown code "
                  "(like opening/closing files or acquiring/releasing locks) is executed reliably, even if an exception occurs.",
        "difficulty": "easy",
    },
    {
        "question": "What is the difference between `@staticmethod` and `@classmethod`?",
        "answer": "`@staticmethod` defines a method with no implicit first argument — it doesn't receive `self` or `cls`. "
                  "`@classmethod` receives the class (`cls`) as the first argument and can access/modify class state.",
        "difficulty": "medium",
    },
]


# ---------------------------------------------------------------------------
# Gemini client
# ---------------------------------------------------------------------------

def _build_prompt(topic: str, count: int) -> str:
    return f"""You are a helpful educational assistant. Generate exactly {count} flashcards about the following topic or text:

---
{topic}
---

Return ONLY a valid JSON object (no markdown, no explanation) in this exact format:
{{
  "flashcards": [
    {{
      "question": "Clear, concise question",
      "answer": "Thorough but digestible answer",
      "difficulty": "easy"
    }}
  ]
}}

Rules:
- difficulty must be one of: easy, medium, hard
- Questions should be distinct and cover different aspects of the topic
- Answers should be 1-3 sentences — informative but not overwhelming
- Return between {count} flashcards total
"""


def generate_flashcards(
    topic: str,
    count: int = 10,
    api_key: Optional[str] = None,
) -> dict:
    """
    Generate flashcards for *topic* using the Gemini API.

    Returns a dict:
        {"flashcards": [...], "source": "gemini" | "mock", "error": str | None}
    """
    key = api_key or os.getenv("GEMINI_API_KEY", "")

    if not key:
        # ── No API key → return mock data ──
        import random
        mocked = random.sample(MOCK_FLASHCARDS, min(count, len(MOCK_FLASHCARDS)))
        return {"flashcards": mocked, "source": "mock", "error": None}

    try:
        import google.generativeai as genai  # type: ignore

        genai.configure(api_key=key)
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = _build_prompt(topic, count)
        response = model.generate_content(prompt)
        raw = response.text.strip()

        # Strip markdown code fences if present
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

        data = json.loads(raw)
        cards = data.get("flashcards", [])

        # Validate / sanitise each card
        cleaned = []
        for card in cards:
            if isinstance(card, dict) and "question" in card and "answer" in card:
                cleaned.append(
                    {
                        "question": str(card["question"]),
                        "answer": str(card["answer"]),
                        "difficulty": card.get("difficulty", "medium").lower()
                        if card.get("difficulty", "medium").lower() in {"easy", "medium", "hard"}
                        else "medium",
                    }
                )

        return {"flashcards": cleaned, "source": "gemini", "error": None}

    except Exception as exc:  # noqa: BLE001
        # Fallback to mock on any error
        import random

        mocked = random.sample(MOCK_FLASHCARDS, min(count, len(MOCK_FLASHCARDS)))
        return {
            "flashcards": mocked,
            "source": "mock",
            "error": f"Gemini error – showing sample data. Details: {exc}",
        }
