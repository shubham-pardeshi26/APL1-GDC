"""Gemini wrapper. Text + structured JSON modes."""
from __future__ import annotations

import json
import os
import re

import google.generativeai as genai

_MODEL_NAME = "gemini-2.5-flash"


def _configure() -> None:
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise RuntimeError("GEMINI_API_KEY not set")
    genai.configure(api_key=key)


def generate_text(system_prompt: str, user_message: str) -> str:
    _configure()
    model = genai.GenerativeModel(model_name=_MODEL_NAME, system_instruction=system_prompt)
    result = model.generate_content(user_message)
    return (result.text or "").strip()


_JSON_FENCE = re.compile(r"^```(?:json)?\s*|\s*```$", re.MULTILINE)


def generate_json(system_prompt: str, user_message: str) -> dict:
    """Ask Gemini for JSON. Strip markdown fences if present."""
    raw = generate_text(
        system_prompt + "\n\nReturn ONLY valid JSON. No prose. No markdown.",
        user_message,
    )
    cleaned = _JSON_FENCE.sub("", raw).strip()
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", cleaned, re.DOTALL)
        if match:
            return json.loads(match.group(0))
        raise
