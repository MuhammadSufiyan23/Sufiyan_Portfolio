"""
Quiz engine – scoring, shuffling, progress tracking.
"""

import random
from typing import Any


# ---------------------------------------------------------------------------
# Multiple-choice option generation
# ---------------------------------------------------------------------------

def generate_choices(
    correct_answer: str,
    all_cards: list[dict],
    num_choices: int = 4,
) -> list[str]:
    """
    Return a shuffled list of *num_choices* answer strings that includes
    *correct_answer* and distractors pulled from the other flashcards.
    """
    distractors = [
        c["answer"]
        for c in all_cards
        if c["answer"] != correct_answer
    ]
    random.shuffle(distractors)
    choices = [correct_answer] + distractors[: num_choices - 1]
    # Pad if not enough distractors
    while len(choices) < num_choices:
        choices.append("None of the above")
    random.shuffle(choices)
    return choices


# ---------------------------------------------------------------------------
# Quiz session helpers
# ---------------------------------------------------------------------------

def init_quiz_session(cards: list[dict], shuffle: bool = True) -> dict:
    """
    Create a fresh quiz session dict.

    Returns:
        {
            "cards": [...],          # ordered list of cards for this quiz
            "current_index": 0,
            "answers": {},           # card_index -> user_answer (str)
            "scores": {},            # card_index -> True/False
            "total": int,
            "completed": False,
        }
    """
    ordered = list(cards)
    if shuffle:
        random.shuffle(ordered)
    return {
        "cards": ordered,
        "current_index": 0,
        "answers": {},
        "scores": {},
        "total": len(ordered),
        "completed": False,
    }


def submit_answer(session: dict, user_answer: str) -> bool:
    """
    Record the user's answer for the current card, advance the index,
    and return True if the answer was correct.
    """
    idx = session["current_index"]
    if idx >= session["total"]:
        return False

    correct = session["cards"][idx]["answer"].strip().lower()
    given = user_answer.strip().lower()
    is_correct = correct == given

    session["answers"][idx] = user_answer
    session["scores"][idx] = is_correct

    session["current_index"] += 1
    if session["current_index"] >= session["total"]:
        session["completed"] = True

    return is_correct


def get_score(session: dict) -> dict:
    """
    Return a score summary dict.

    Returns:
        {
            "correct": int,
            "total": int,
            "percentage": float,
            "grade": str,        # A+, A, B, C, D, F
            "by_difficulty": {...},
        }
    """
    correct = sum(1 for v in session["scores"].values() if v)
    total = session["total"]
    pct = (correct / total * 100) if total else 0.0

    grade = (
        "A+" if pct == 100 else
        "A"  if pct >= 90 else
        "B"  if pct >= 80 else
        "C"  if pct >= 70 else
        "D"  if pct >= 60 else
        "F"
    )

    # Breakdown by difficulty
    by_diff: dict[str, Any] = {}
    for i, card in enumerate(session["cards"]):
        diff = card.get("difficulty", "medium")
        if diff not in by_diff:
            by_diff[diff] = {"correct": 0, "total": 0}
        by_diff[diff]["total"] += 1
        if session["scores"].get(i):
            by_diff[diff]["correct"] += 1

    return {
        "correct": correct,
        "total": total,
        "percentage": round(pct, 1),
        "grade": grade,
        "by_difficulty": by_diff,
    }


def get_progress(session: dict) -> dict:
    """Return lightweight progress info for display."""
    answered = session["current_index"]
    total = session["total"]
    return {
        "answered": answered,
        "remaining": total - answered,
        "total": total,
        "fraction": answered / total if total else 0.0,
    }
