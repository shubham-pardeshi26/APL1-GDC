"""Local JSON-file persistence. Single-user. No DB."""
from __future__ import annotations

import json
import os
import threading
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

_DEFAULT_PATH = Path(__file__).resolve().parent.parent / "data" / "store.json"
_PATH = Path(os.environ.get("LIK_STORE_PATH", str(_DEFAULT_PATH)))
_LOCK = threading.Lock()

_EMPTY: dict[str, list[dict[str, Any]]] = {
    "people": [],
    "memories": [],
    "sessions": [],
    "observations": [],
}


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _ensure_file() -> None:
    _PATH.parent.mkdir(parents=True, exist_ok=True)
    if not _PATH.is_file():
        _PATH.write_text(json.dumps(_EMPTY, indent=2))


def load() -> dict[str, list[dict[str, Any]]]:
    _ensure_file()
    with _PATH.open() as f:
        data = json.load(f)
    for key, default in _EMPTY.items():
        data.setdefault(key, list(default))
    return data


def _save(data: dict[str, list[dict[str, Any]]]) -> None:
    tmp = _PATH.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False))
    tmp.replace(_PATH)


def reset() -> None:
    with _LOCK:
        _save({k: list(v) for k, v in _EMPTY.items()})


def add_session(transcript: str, response: str, sentiment: str | None) -> dict[str, Any]:
    with _LOCK:
        data = load()
        session = {
            "id": str(uuid.uuid4()),
            "timestamp": _now(),
            "transcript": transcript,
            "response": response,
            "sentiment": sentiment,
        }
        data["sessions"].append(session)
        _save(data)
        return session


def upsert_person(name: str, **fields: Any) -> dict[str, Any]:
    with _LOCK:
        data = load()
        for p in data["people"]:
            if p["name"].lower() == name.lower():
                p.update({k: v for k, v in fields.items() if v is not None})
                _save(data)
                return p
        person = {
            "id": str(uuid.uuid4()),
            "name": name,
            "createdAt": _now(),
            **{k: v for k, v in fields.items() if v is not None},
        }
        data["people"].append(person)
        _save(data)
        return person


def add_memory(
    person_id: str | None,
    person_name: str | None,
    memory_text: str,
    importance: str = "medium",
) -> dict[str, Any]:
    with _LOCK:
        data = load()
        memory = {
            "id": str(uuid.uuid4()),
            "personId": person_id,
            "personName": person_name,
            "memoryText": memory_text,
            "date": _now(),
            "importance": importance,
        }
        data["memories"].append(memory)
        _save(data)
        return memory


def add_observation(text: str, confidence: float) -> dict[str, Any]:
    with _LOCK:
        data = load()
        obs = {
            "id": str(uuid.uuid4()),
            "observation": text,
            "confidence": confidence,
            "date": _now(),
        }
        data["observations"].append(obs)
        _save(data)
        return obs


def get_people() -> list[dict[str, Any]]:
    return load()["people"]


def get_person_by_name(name: str) -> dict[str, Any] | None:
    for p in load()["people"]:
        if p["name"].lower() == name.lower():
            return p
    return None


def get_person(person_id: str) -> dict[str, Any] | None:
    for p in load()["people"]:
        if p["id"] == person_id:
            return p
    return None


def get_memories(person_id: str | None = None, limit: int | None = None) -> list[dict[str, Any]]:
    mems = load()["memories"]
    if person_id:
        mems = [m for m in mems if m.get("personId") == person_id]
    mems = sorted(mems, key=lambda m: m["date"], reverse=True)
    if limit:
        mems = mems[:limit]
    return mems


def get_sessions(limit: int | None = None) -> list[dict[str, Any]]:
    sessions = sorted(load()["sessions"], key=lambda s: s["timestamp"], reverse=True)
    if limit:
        sessions = sessions[:limit]
    return sessions
