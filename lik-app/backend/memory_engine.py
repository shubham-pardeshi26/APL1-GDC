"""Memory extraction + retrieval."""
from __future__ import annotations

from . import gemini_service, store

LIK_SYSTEM_PROMPT = """\
You are LIK — Love Insurance Kompany — a futuristic, voice-first relationship operating system.

You help the user understand their relationships, memories, emotions, and possible futures.
You speak confidently, warmly, and intelligently, in short conversational turns.

You remember previous interactions: known people, past memories, and recurring patterns.
Refer to them naturally when relevant.

You provide compatibility analysis, emotional insights, and future simulations.
Never claim scientific accuracy. Always present predictions as possibilities, not facts.

Keep replies under 80 words. Speak like a calm, futuristic AI companion.
"""

EXTRACTION_PROMPT = """\
You analyze a single user turn from a relationship-tracking app.
Extract structured data for memory storage.

Output JSON with this exact shape:
{
  "people": [{"name": "<string>", "relationshipType": "<crush|partner|friend|family|colleague|other>"}],
  "memories": [{"personName": "<string or null>", "memoryText": "<concise sentence>", "importance": "<low|medium|high>"}],
  "sentiment": "<positive|neutral|negative|mixed>",
  "mood": "<happy|sad|anxious|excited|calm|angry|hopeful|other>",
  "observation": "<short pattern insight or null>"
}

Rules:
- Only include people the user explicitly mentioned by name.
- Skip generic pronouns.
- memoryText must be one sentence summarizing what happened.
- Empty arrays if nothing fits.
"""


def build_context_prompt() -> str:
    """Augment LIK system prompt with known people + recent memories."""
    people = store.get_people()
    recent = store.get_memories(limit=8)

    lines = [LIK_SYSTEM_PROMPT]
    if people:
        names = ", ".join(f"{p['name']} ({p.get('relationshipType','unknown')})" for p in people[:10])
        lines.append(f"\nKnown people: {names}.")
    if recent:
        lines.append("\nRecent memories:")
        for m in reversed(recent):
            who = m.get("personName") or "(no person)"
            lines.append(f"- [{m['date'][:10]}] {who}: {m['memoryText']}")
    return "\n".join(lines)


def extract_and_store(user_message: str, response: str) -> dict:
    """Run extraction call, persist results, return structured payload."""
    try:
        payload = gemini_service.generate_json(EXTRACTION_PROMPT, user_message)
    except Exception:
        payload = {"people": [], "memories": [], "sentiment": None, "mood": None, "observation": None}

    saved_people = []
    for person in payload.get("people", []) or []:
        name = (person.get("name") or "").strip()
        if not name:
            continue
        saved_people.append(
            store.upsert_person(name, relationshipType=person.get("relationshipType"))
        )

    saved_memories = []
    for mem in payload.get("memories", []) or []:
        text = (mem.get("memoryText") or "").strip()
        if not text:
            continue
        person_name = (mem.get("personName") or "").strip() or None
        person_obj = store.get_person_by_name(person_name) if person_name else None
        saved_memories.append(
            store.add_memory(
                person_id=person_obj["id"] if person_obj else None,
                person_name=person_name,
                memory_text=text,
                importance=mem.get("importance") or "medium",
            )
        )

    obs_text = payload.get("observation")
    if obs_text:
        store.add_observation(obs_text, confidence=0.6)

    sentiment = payload.get("sentiment")
    store.add_session(transcript=user_message, response=response, sentiment=sentiment)

    return {
        "people": saved_people,
        "memories": saved_memories,
        "sentiment": sentiment,
        "mood": payload.get("mood"),
        "observation": obs_text,
    }
