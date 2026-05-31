# LIK — Love Insurance Kompany

Voice-first AI relationship operating system. Speak naturally; LIK remembers people, builds timelines, generates a love-score insurance card.

Sibling project to **Persona AI** (lives in `../backend`, `../frontend`). LIK is fully isolated under `lik-app/` — separate ports, separate venv requirements, separate local store.

> Storage: **local JSON file at `lik-app/data/store.json`**. No Firestore, no Cloud SQL. Single-user demo. Wipe via Dashboard → "Wipe local store" or `DELETE /reset`.

---

## Stack

| Layer    | Tech                                  |
|----------|---------------------------------------|
| Frontend | React + Vite (port 5174)              |
| Backend  | FastAPI (port 8001)                   |
| AI       | Gemini 2.5 Flash                      |
| STT      | Browser SpeechRecognition (Web Speech API) |
| TTS      | Google Cloud Text-to-Speech           |
| Storage  | Local JSON file (`data/store.json`)   |

---

## Layout

```
lik-app/
├── backend/
│   ├── app.py              FastAPI: /chat /tts /people /memories /timeline /card /score /reset
│   ├── store.py            JSON-file persistence (thread-safe, atomic write)
│   ├── memory_engine.py    extract memories from each turn, inject context next turn
│   ├── gemini_service.py   text + structured JSON Gemini calls
│   ├── scoring.py          love score + insurance card via Gemini
│   ├── tts_service.py      Google Cloud TTS
│   └── requirements.txt
├── frontend/
│   ├── package.json        port 5174
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx, App.jsx, styles.css
│       ├── pages/Voice, Dashboard, Timeline, Card
│       ├── components/MicButton
│       └── services/api, speech, audio
├── data/                   created at runtime; gitignored
│   └── store.json
└── README.md
```

---

## Setup

### 1. Backend env (reuse root venv)

```bash
cd ..                       # repo root
source venv-lik/bin/activate
pip install -r lik-app/backend/requirements.txt
```

### 2. Configure secrets

Create `lik-app/.env`:

```
GEMINI_API_KEY=<your_key>
GOOGLE_APPLICATION_CREDENTIALS=/abs/path/to/sa.json
```

Or export inline before running uvicorn.

### 3. Frontend deps

```bash
cd lik-app/frontend
cp .env.example .env.local
npm install
```

---

## Run locally

### Terminal A — backend

```bash
cd /path/to/lik
source venv-lik/bin/activate
cd lik-app
uvicorn backend.app:app --reload --port 8001
```

Smoke test:

```bash
curl http://localhost:8001/
# {"status":"ok","people":0,"memories":0,"sessions":0}
```

### Terminal B — frontend

```bash
cd lik-app/frontend
npm run dev
```

Open http://localhost:5174 in **Chrome**.

---

## User flow

1. Voice tab → tap mic → say *"Hey LIK, I met Shruti today and we had coffee."*
2. LIK replies in voice. Backend extracts: person `Shruti`, memory `met today / had coffee`, sentiment.
3. Dashboard tab → see counts, known people, recent memories.
4. Timeline tab → chronological memories, filter by person.
5. Insurance Card tab → pick a person → **Generate card** → Gemini-built love-score card with tier, compatibility, stability, risk.
6. Wipe everything: Dashboard → "Wipe local store" or `curl -X DELETE localhost:8001/reset`.

---

## API

| Method | Path                   | Purpose                                   |
|--------|------------------------|-------------------------------------------|
| GET    | `/`                    | Health + counts                           |
| POST   | `/chat`                | `{message}` → `{response, extracted}`     |
| POST   | `/tts`                 | `{text}` → MP3 bytes                      |
| GET    | `/people`              | All people                                |
| GET    | `/memories`            | `?personId=&limit=`                       |
| GET    | `/timeline`            | `?personId=` (chronological asc)          |
| GET    | `/score/{personId}`    | Love-score JSON                           |
| GET    | `/card/{personId}`     | Person + insurance card                   |
| DELETE | `/reset`               | Wipe local store                          |

---

## Memory model (`data/store.json`)

```json
{
  "people":       [{"id","name","relationshipType","createdAt"}],
  "memories":     [{"id","personId","personName","memoryText","date","importance"}],
  "sessions":     [{"id","timestamp","transcript","response","sentiment"}],
  "observations": [{"id","observation","confidence","date"}]
}
```

Each `/chat` call:

1. Build system prompt = LIK identity + known people + last 8 memories.
2. Call Gemini → reply.
3. Second Gemini call extracts structured JSON (people, memories, sentiment, mood, observation).
4. Persist atomically (`store.json.tmp` → rename).

---

## Deploy

### Frontend → Firebase Hosting

```bash
cd lik-app/frontend
echo "VITE_API_BASE_URL=https://lik-api-<hash>-<region>.a.run.app" > .env.production
npm run build

# first time only
cd ..
firebase init hosting       # public dir = frontend/dist; SPA = yes
firebase deploy --only hosting
```

`firebase.json` should target `frontend/dist`. If you already use Firebase Hosting for Persona AI, set up a **separate Firebase project** for LIK to keep domains clean.

### Backend → Cloud Run

Firebase Hosting can't run FastAPI. Backend deploys to Cloud Run, Hosting rewrites point at it.

```bash
cd lik-app
gcloud run deploy lik-api \
  --source backend \
  --region <region> \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=$GEMINI_API_KEY \
  --set-env-vars ALLOWED_ORIGINS=https://<lik-firebase-domain>
```

> ⚠ Local JSON store on Cloud Run is **ephemeral** — every container instance has its own filesystem and dies on cold start. For real persistence in prod, swap `store.py` for Firestore later. Local dev is fine.

To persist across Cloud Run instances without changing code, mount a Cloud Storage bucket via Cloud Run volume mounts and set `LIK_STORE_PATH=/mnt/store/store.json`. Optional.

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `403 Lightning dunning decision is deny` | Gemini billing block on project — use a fresh API key from AI Studio in a new project, or fix billing on the original |
| `Speech recognition not supported` | Use Chrome / Edge (Safari & Firefox lack Web Speech API) |
| `GEMINI_API_KEY not set` | Export key or place in `lik-app/.env` |
| TTS 403 / `PERMISSION_DENIED` | Service account needs `roles/texttospeech.user` |
| CORS error | Add frontend origin to `ALLOWED_ORIGINS` |
| Empty extraction every turn | Gemini returned non-JSON. Check uvicorn logs; refine `EXTRACTION_PROMPT` |
| Port already in use | Persona AI runs on 8000/5173; LIK uses 8001/5174. Don't swap |

---

## Ports cheat sheet

| Service          | Port |
|------------------|------|
| Persona AI back  | 8000 |
| Persona AI front | 5173 |
| **LIK back**     | **8001** |
| **LIK front**    | **5174** |

---

## Disclaimer

LIK's love score, compatibility, and future simulations are **entertainment**. Do not present as scientific or actionable. Already enforced in the system prompt (`backend/memory_engine.py`).
