# Persona AI

Voice-first AI companion. Pick personality (Mother, Best Friend, Grandparent, Coach), speak, hear Gemini reply in that personality's voice.

Tagline: *"Choose who talks back."*

---

## Stack

| Layer    | Tech                                  |
|----------|---------------------------------------|
| Frontend | React + Vite, Firebase Hosting        |
| Backend  | FastAPI (Python 3.12), Cloud Run      |
| AI       | Gemini 2.5 Flash                      |
| STT      | Browser SpeechRecognition (Web Speech API) |
| TTS      | Google Cloud Text-to-Speech           |

Specs: `plan2.MD` (authoritative), `plan.MD` (historical), `BUILD_PLAN.md` (phased build), `CLAUDE.md` (Claude Code guide).

---

## Repo layout

```
lik/
├── backend/
│   ├── app.py                  FastAPI entry, /chat + /tts
│   ├── personality_engine.py   load JSON, build system prompt
│   ├── gemini_service.py       Gemini wrapper, 100-word cap
│   ├── tts_service.py          Google Cloud TTS wrapper
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx, App.jsx, styles.css
│       ├── personalities.js
│       ├── pages/
│       │   ├── PersonalitySelect.jsx
│       │   └── Conversation.jsx
│       ├── components/
│       │   ├── PersonalityCard.jsx
│       │   └── MicButton.jsx
│       └── services/
│           ├── api.js          chat + tts fetch
│           ├── speech.js       Web Speech API wrapper
│           └── audio.js        Blob playback
├── personalities/
│   ├── mother.json
│   ├── friend.json
│   ├── grandparent.json
│   └── coach.json
├── venv-lik/                   Python 3.12 venv (gitignored)
├── plan.MD, plan2.MD
├── BUILD_PLAN.md
├── CLAUDE.md
├── .env.example
└── .gitignore
```

---

## Prerequisites

- Python 3.12
- Node.js 18+ + npm
- Google Cloud project with:
  - Gemini API key (https://aistudio.google.com/app/apikey)
  - Service account JSON with `roles/texttospeech.user`
  - Cloud Run + Firebase Hosting enabled (deploy only)
- Chrome or Edge browser (Safari/Firefox lack Web Speech API)
- A microphone

---

## Setup

### 1. Clone / navigate

```bash
cd /path/to/lik
```

### 2. Backend env

Activate existing venv:

```bash
source venv-lik/bin/activate
```

Install deps:

```bash
pip install -r backend/requirements.txt
```

### 3. Configure secrets

Copy template:

```bash
cp .env.example .env
```

Edit `.env`:

```
GEMINI_API_KEY=<your_gemini_key>
GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json
```

> `.env` and `*-credentials.json` are gitignored. Never commit secrets.

### 4. Frontend env

```bash
cd frontend
cp .env.example .env.local
npm install
cd ..
```

Default `VITE_API_BASE_URL=http://localhost:8000` works for local dev.

---

## Run locally

Two terminals.

### Terminal A — backend

```bash
source venv-lik/bin/activate
uvicorn backend.app:app --reload --port 8000
```

Smoke test:

```bash
curl http://localhost:8000/
# {"status":"ok","personalities":["coach","friend","grandparent","mother"]}

curl -X POST http://localhost:8000/chat \
  -H 'Content-Type: application/json' \
  -d '{"personality":"mother","message":"I failed my interview."}'
```

### Terminal B — frontend

```bash
cd frontend
npm run dev
```

Open http://localhost:5173 in **Chrome**.

---

## User flow

1. Select personality card → click **Continue**
2. Click **Speak** (mic) — grant permission first time
3. Speak naturally, then stop talking
4. Browser transcribes → backend `/chat` (Gemini) → backend `/tts` (audio)
5. Response text appears, audio auto-plays
6. Click **Change** to switch personality

---

## API

### `GET /`

Health + personality list.

```json
{ "status": "ok", "personalities": ["coach","friend","grandparent","mother"] }
```

### `POST /chat`

```json
// Request
{ "personality": "mother", "message": "I am stressed." }

// Response
{ "response": "It's okay sweetheart..." }
```

400 on unknown personality.

### `POST /tts`

```json
// Request
{ "personality": "coach", "text": "Let's go!" }
```

Response: `audio/mpeg` MP3 bytes.

---

## Personalities

Defined as JSON in `personalities/<id>.json`. Schema:

```json
{
  "id": "mother",
  "name": "Mother",
  "tone": "Warm",
  "characteristics": ["caring", "warm", "protective", "gentle"],
  "prompt": "You are a caring, loving mother...",
  "voice": {
    "languageCode": "en-US",
    "name": "en-US-Neural2-F",
    "ssmlGender": "FEMALE"
  }
}
```

Add a new personality:

1. Drop new JSON into `personalities/`
2. Add entry to `frontend/src/personalities.js`
3. Restart backend (loader has `lru_cache`)

Voice catalog: https://cloud.google.com/text-to-speech/docs/voices

---

## Gemini prompt rules

Enforced in `personality_engine.build_system_prompt`:

- Stay in character
- Conversational, supportive
- ≤ 100 words (server also truncates)
- Never mention being AI

---

## Deploy

### Backend → Cloud Run

```bash
gcloud run deploy persona-api \
  --source backend \
  --region <region> \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=$GEMINI_API_KEY \
  --set-env-vars ALLOWED_ORIGINS=https://<your-firebase-domain>
```

TTS auth: attach a runtime service account with `roles/texttospeech.user`. No need to ship the JSON key.

Note URL printed by gcloud — used next step.

### Frontend → Firebase Hosting

```bash
cd frontend
echo "VITE_API_BASE_URL=https://persona-api-<hash>-<region>.a.run.app" > .env.production
npm run build
firebase init hosting       # public dir = dist, SPA = yes
firebase deploy --only hosting
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `Speech recognition not supported` | Use Chrome / Edge |
| `Mic error: not-allowed` | Browser blocked mic. Re-grant in site settings |
| `chat failed: 400 unknown personality` | JSON file missing in `personalities/` |
| `chat failed: 500` + `GEMINI_API_KEY not set` | Export key or check `.env` loaded |
| TTS 403 / `PERMISSION_DENIED` | Service account lacks `roles/texttospeech.user` |
| CORS error in browser | Add frontend origin to `ALLOWED_ORIGINS` env |
| Audio doesn't play | Browser autoplay block — interact with page first |

Backend logs: uvicorn terminal. Frontend logs: browser DevTools console.

---

## MVP non-goals

Skipped on purpose: auth, login, user profiles, database, long-term memory, multi-user, analytics, payments. Hackathon scope. Don't add infra for these.

---

## License

TBD.
