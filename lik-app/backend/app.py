"""LIK FastAPI app. Voice-first relationship OS."""
from __future__ import annotations

import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from . import memory_engine, scoring, store, tts_service
from .gemini_service import generate_text

load_dotenv()

app = FastAPI(title="LIK")

_origins = os.environ.get(
    "ALLOWED_ORIGINS",
    "http://localhost:5174,http://127.0.0.1:5174",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in _origins if o.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)


class ChatResponse(BaseModel):
    response: str
    extracted: dict


class TTSRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=4000)


@app.get("/")
def health() -> dict:
    data = store.load()
    return {
        "status": "ok",
        "people": len(data["people"]),
        "memories": len(data["memories"]),
        "sessions": len(data["sessions"]),
    }


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    system_prompt = memory_engine.build_context_prompt()
    response = generate_text(system_prompt, req.message)
    extracted = memory_engine.extract_and_store(req.message, response)
    return ChatResponse(response=response, extracted=extracted)


@app.post("/tts")
def tts(req: TTSRequest) -> Response:
    audio = tts_service.synthesize(req.text)
    return Response(content=audio, media_type="audio/mpeg")


@app.get("/people")
def people() -> dict:
    return {"people": store.get_people()}


@app.get("/memories")
def memories(personId: str | None = None, limit: int | None = None) -> dict:
    return {"memories": store.get_memories(person_id=personId, limit=limit)}


@app.get("/timeline")
def timeline(personId: str | None = None) -> dict:
    mems = store.get_memories(person_id=personId)
    sorted_asc = sorted(mems, key=lambda m: m["date"])
    return {"timeline": sorted_asc}


@app.get("/score/{person_id}")
def score(person_id: str) -> dict:
    try:
        return scoring.score_for_person(person_id)
    except ValueError:
        raise HTTPException(status_code=404, detail="person not found")


@app.get("/card/{person_id}")
def card(person_id: str) -> dict:
    person = store.get_person(person_id)
    if not person:
        raise HTTPException(status_code=404, detail="person not found")
    score_data = scoring.score_for_person(person_id)
    return {
        "person": person,
        "card": {
            "name": person["name"],
            "relationshipStatus": "Protected",
            **score_data,
        },
    }


@app.delete("/reset")
def reset() -> dict:
    store.reset()
    return {"status": "reset"}
