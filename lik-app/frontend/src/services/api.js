const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8001";

async function asJson(r) {
  if (!r.ok) {
    const detail = await r.text().catch(() => "");
    throw new Error(`${r.status} ${r.statusText}: ${detail}`);
  }
  return r.json();
}

export async function postChat(message) {
  const r = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  return asJson(r);
}

export async function postTTS(text) {
  const r = await fetch(`${BASE}/tts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!r.ok) throw new Error(`tts failed: ${r.status}`);
  return r.blob();
}

export async function getPeople() {
  return asJson(await fetch(`${BASE}/people`));
}

export async function getMemories(personId) {
  const url = personId ? `${BASE}/memories?personId=${personId}` : `${BASE}/memories`;
  return asJson(await fetch(url));
}

export async function getTimeline(personId) {
  const url = personId ? `${BASE}/timeline?personId=${personId}` : `${BASE}/timeline`;
  return asJson(await fetch(url));
}

export async function getCard(personId) {
  return asJson(await fetch(`${BASE}/card/${personId}`));
}

export async function getHealth() {
  return asJson(await fetch(`${BASE}/`));
}

export async function resetStore() {
  return asJson(await fetch(`${BASE}/reset`, { method: "DELETE" }));
}
