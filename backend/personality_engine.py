"""Load personality JSON and build Gemini system prompt."""
from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import TypedDict

PERSONALITIES_DIR = Path(__file__).resolve().parent.parent / "personalities"


class Voice(TypedDict):
    languageCode: str
    name: str
    ssmlGender: str


class Personality(TypedDict):
    id: str
    name: str
    tone: str
    characteristics: list[str]
    prompt: str
    voice: Voice


class UnknownPersonalityError(Exception):
    pass


@lru_cache(maxsize=16)
def load_personality(personality_id: str) -> Personality:
    path = PERSONALITIES_DIR / f"{personality_id}.json"
    if not path.is_file():
        raise UnknownPersonalityError(personality_id)
    with path.open() as f:
        return json.load(f)


def list_personality_ids() -> list[str]:
    return sorted(p.stem for p in PERSONALITIES_DIR.glob("*.json"))


def build_system_prompt(personality: Personality) -> str:
    traits = ", ".join(personality["characteristics"])
    return (
        f"{personality['prompt']}\n\n"
        f"Characteristics: {traits}.\n\n"
        "Rules:\n"
        "- Stay in character at all times.\n"
        "- Be conversational and supportive.\n"
        "- Keep responses under 100 words.\n"
        "- Never mention being an AI, model, or assistant.\n"
    )
