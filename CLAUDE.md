# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Persona AI

Voice-first companion. User picks 1 of 4 personalities (Mother, Best Friend, Grandparent, Coach), speaks, hears Gemini response in that personality's voice.

## Spec

- **Authoritative**: `plan2.MD`
- **Historical / earlier draft**: `plan.MD` (kept for reference; superseded where it conflicts)
- **Build steps**: `BUILD_PLAN.md`

When `plan.MD` and `plan2.MD` disagree, follow `plan2.MD`. Notable diffs:
- STT moved from Google Cloud STT → **Browser Speech Recognition API** (`plan2.MD:99-111`)
- Frontend host: **Firebase Hosting** (`plan2.MD:60`, `plan2.MD:381-387`)
- Personality config = **JSON files** under `personalities/` (`plan2.MD:234-256`, `plan2.MD:429-437`)

## Tech stack

- Frontend: React + Vite, Firebase Hosting
- Backend: FastAPI on Python 3.12 (venv at `venv-lik/`), Cloud Run
- AI: Gemini 2.5 Flash
- STT: Browser `SpeechRecognition` (Web Speech API) — runs in client, no server call
- TTS: Google Cloud Text-to-Speech (server-side, returns audio to frontend)

## Layout (`plan2.MD:403-437`)

```
frontend/         React + Vite
  src/
    components/
    pages/        PersonalitySelect, Conversation
    services/     api client, speechRecognition wrapper, audio playback
backend/
  app.py                 FastAPI entry, POST /chat
  gemini_service.py      Gemini call
  personality_engine.py  load JSON, build system prompt
  tts_service.py         Google Cloud TTS
  requirements.txt
personalities/
  mother.json
  friend.json
  grandparent.json
  coach.json
```

## Commands

Backend:
```
source venv-lik/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app:app --reload --port 8000
```

Frontend (after `npm create vite@latest` scaffold):
```
cd frontend && npm install && npm run dev
```

Deploy:
```
gcloud run deploy persona-api --source backend     # backend
firebase deploy --only hosting                      # frontend
```

Build / lint / test commands beyond above are not yet defined. Add here once tooling configured.

## API contract (`plan2.MD:281-296`)

```
POST /chat
req:  { "personality": "mother|friend|grandparent|coach", "message": "<text>" }
resp: { "response": "<text>" }
```

TTS: separate endpoint or inline audio bytes — decide during impl. Spec leaves open.

## Gemini prompt rules (`plan2.MD:258-277`)

- Stay in character
- Conversational
- Supportive
- ≤ 100 words
- Never mention being AI

Enforce in system prompt; do not strip safety in code.

## MVP boundaries

Hackathon scope. Skip: auth, login, user profiles, DB, long-term memory, multi-user, analytics, payments. Don't scaffold infra for them.

## Env

- `GEMINI_API_KEY` — Gemini API
- `GOOGLE_APPLICATION_CREDENTIALS` — path to service-account JSON for Cloud TTS
- Frontend talks to backend via `VITE_API_BASE_URL`

## Key references

- API: `plan2.MD:281-296`
- Personalities + traits: `plan2.MD:159-232`
- Prompt template: `plan2.MD:258-277`
- Architecture flow: `plan2.MD:125-155`
- Folder structure: `plan2.MD:403-437`
- 3-hour exec plan: `plan2.MD:441-466`
