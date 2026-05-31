"""Gemini 2.5 Flash wrapper."""
from __future__ import annotations

import os

import google.generativeai as genai

_MODEL_NAME = "gemini-2.5-flash"
_MAX_WORDS = 100


def _configure() -> None:
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY not set")
    genai.configure(api_key=api_key)


def _truncate_words(text: str, max_words: int = _MAX_WORDS) -> str:
    words = text.split()
    if len(words) <= max_words:
        return text
    return " ".join(words[:max_words]).rstrip(",;:") + "."


def generate_response(system_prompt: str, user_message: str) -> str:
    _configure()
    model = genai.GenerativeModel(
        model_name=_MODEL_NAME,
        system_instruction=system_prompt,
    )
    result = model.generate_content(user_message)
    text = (result.text or "").strip()
    return _truncate_words(text)
