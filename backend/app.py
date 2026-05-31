"""FastAPI app for Persona AI."""
from __future__ import annotations

import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .gemini_service import generate_response
from .personality_engine import (
    UnknownPersonalityError,
    build_system_prompt,
    list_personality_ids,
    load_personality,
)
from .tts_service import synthesize

load_dotenv()

app = FastAPI(title="Persona AI")

_allowed_origins = os.environ.get(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    # allow_origins=[o.strip() for o in _allowed_origins if o.strip()],
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    personality: str = Field(..., min_length=1, max_length=64)
    message: str = Field(..., min_length=1, max_length=2000)


class ChatResponse(BaseModel):
    response: str


class TTSRequest(BaseModel):
    personality: str = Field(..., min_length=1, max_length=64)
    text: str = Field(..., min_length=1, max_length=2000)


@app.get("/")
def health() -> dict[str, object]:
    return {"status": "ok", "personalities": list_personality_ids()}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    try:
        personality = load_personality(req.personality)
    except UnknownPersonalityError:
        raise HTTPException(status_code=400, detail="unknown personality")
    system_prompt = build_system_prompt(personality)
    text = generate_response(system_prompt, req.message)
    return ChatResponse(response=text)


@app.post("/tts")
def tts(req: TTSRequest) -> Response:
    try:
        personality = load_personality(req.personality)
    except UnknownPersonalityError:
        raise HTTPException(status_code=400, detail="unknown personality")
    audio = synthesize(req.text, personality)
    return Response(content=audio, media_type="audio/mpeg")
