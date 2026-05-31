"""Love score + insurance card generation via Gemini."""
from __future__ import annotations

from . import gemini_service, store

SCORE_PROMPT = """\
You are LIK's compatibility analyzer. Given the user's relationship history with one person,
output a JSON love-score card. This is entertainment — never claim scientific accuracy.

Output JSON exactly:
{
  "loveScore": <int 0-100>,
  "compatibility": "<Low|Medium|High|Very High>",
  "stability": "<Low|Medium|High>",
  "riskLevel": "<Low|Medium|High>",
  "insuranceTier": "<Bronze|Silver|Gold|Platinum>",
  "summary": "<one short warm sentence>"
}
"""


def score_for_person(person_id: str) -> dict:
    person = store.get_person(person_id)
    if not person:
        raise ValueError("unknown person")
    memories = store.get_memories(person_id=person_id, limit=20)
    history = "\n".join(f"- {m['memoryText']}" for m in memories) or "(no memories yet)"
    user_message = (
        f"Person: {person['name']}\n"
        f"Relationship type: {person.get('relationshipType','unknown')}\n"
        f"Memories:\n{history}\n"
    )
    return gemini_service.generate_json(SCORE_PROMPT, user_message)
