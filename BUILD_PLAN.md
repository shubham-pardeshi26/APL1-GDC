# BUILD_PLAN.md

Concrete execution plan for Persona AI. Source spec: `plan2.MD`. Companion to `CLAUDE.md`.

---

## Phase 0 — Repo prep

1. Create `.gitignore` (root): `venv-lik/`, `node_modules/`, `dist/`, `__pycache__/`, `*.pyc`, `.env`, `.env.local`, `*.serviceaccount.json`, `.DS_Store`, `.firebase/`.
2. Create `.env.example` (root) listing required vars (no values):
   - `GEMINI_API_KEY`
   - `GOOGLE_APPLICATION_CREDENTIALS`
   - `VITE_API_BASE_URL` (frontend reads this — duplicate at `frontend/.env.example`)
3. `git init` (when ready). No commits until user requests.

---

## Phase 1 — Backend skeleton

Activate venv:
```
source venv-lik/bin/activate
```

Create `backend/requirements.txt`:
```
fastapi
uvicorn[standard]
pydantic
python-dotenv
google-generativeai
google-cloud-texttospeech
```

Install:
```
pip install -r backend/requirements.txt
```

### Files

- `backend/app.py` — FastAPI app, CORS for frontend dev origin, `POST /chat`, optional `POST /tts`, health `GET /`.
- `backend/personality_engine.py` — load JSON from `personalities/<id>.json`, build system prompt from `name`, `tone`, `prompt`, `characteristics`. Reject unknown id with 400.
- `backend/gemini_service.py` — wrap `google.generativeai`, model `gemini-2.5-flash`, take `system_prompt + user_message`, return text. Hard cap output post-process to 100 words.
- `backend/tts_service.py` — wrap Google Cloud TTS, return audio bytes (mp3). Voice config picked per personality (e.g., warm female for Mother, energetic male for Coach — tweak later).

### Personality JSONs (`personalities/`)

Schema:
```json
{
  "id": "mother",
  "name": "Mother",
  "tone": "Warm",
  "characteristics": ["caring", "warm", "protective", "gentle"],
  "prompt": "You are a caring mother. Speak warmly...",
  "voice": { "languageCode": "en-US", "name": "en-US-Neural2-F" }
}
```

Create 4 files: `mother.json`, `friend.json`, `grandparent.json`, `coach.json`. Traits from `plan2.MD:159-232`.

### Run + smoke test

```
uvicorn backend.app:app --reload --port 8000
curl -X POST localhost:8000/chat -H 'Content-Type: application/json' \
  -d '{"personality":"mother","message":"I failed my interview."}'
```

Expect `{"response":"..."}` short, in-character.

---

## Phase 2 — Frontend skeleton

```
npm create vite@latest frontend -- --template react
cd frontend && npm install
```

Add deps:
```
npm install
```
(No router needed for 2 screens — local state toggle.)

### Files

- `frontend/src/services/api.js` — `postChat(personality, message)` → fetch `${VITE_API_BASE_URL}/chat`.
- `frontend/src/services/speech.js` — wrap `window.SpeechRecognition || window.webkitSpeechRecognition`. Expose `start()`, `stop()`, `onResult(cb)`, `onError(cb)`. Browser-only; gate with capability check.
- `frontend/src/services/audio.js` — play TTS bytes (Blob → ObjectURL → `<audio>`).
- `frontend/src/pages/PersonalitySelect.jsx` — 4 cards, sets selected personality in parent state.
- `frontend/src/pages/Conversation.jsx` — selected personality header, mic button (toggle record), live transcript, AI response text, audio playback.
- `frontend/src/components/PersonalityCard.jsx`, `MicButton.jsx`, `Transcript.jsx`, `ResponseBubble.jsx`.
- `frontend/src/App.jsx` — switch between two pages by local state.
- `frontend/.env.example` — `VITE_API_BASE_URL=http://localhost:8000`.

### Run

```
npm run dev   # http://localhost:5173
```

Smoke: select Mother → mic → say "I failed my interview" → see transcript → see response → hear audio.

---

## Phase 3 — Wire-up + polish

- Backend CORS allow `http://localhost:5173` and the deployed frontend origin.
- Error states: STT permission denied, no mic, network failure, Gemini error. Show toast or inline error.
- Loading states: recording, generating, speaking.
- Constraint enforcement: server-side word count guard.

---

## Phase 4 — Deploy

### Backend → Cloud Run

```
gcloud run deploy persona-api \
  --source backend \
  --region <region> \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=...
```

Service-account JSON for TTS: mount via secret or use Cloud Run runtime SA with `roles/texttospeech.user`.

### Frontend → Firebase Hosting

```
cd frontend
npm run build
firebase init hosting   # public dir = dist
firebase deploy --only hosting
```

Set `VITE_API_BASE_URL` to Cloud Run URL before build.

---

## Phase 5 — Demo verification (`plan2.MD:333-374`)

Run all 3 demos. Same input "I failed my interview." across Mother / Coach / Grandparent. Confirm responses differ in tone and stay ≤ 100 words.

---

## Open decisions (resolve during impl)

- TTS delivery: separate `POST /tts` endpoint vs inline base64 in `/chat` response. Default: separate endpoint, called after `/chat` returns text. Less coupling, easier retry.
- Voice mapping: which Google TTS voice per personality. Stub now, tune in Phase 3.
- Streaming Gemini: skip for MVP, add in Phase 2 future.
