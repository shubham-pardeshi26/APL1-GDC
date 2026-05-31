const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function postChat(personality, message) {
  const r = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ personality, message }),
  });
  if (!r.ok) throw new Error(`chat failed: ${r.status}`);
  return r.json();
}

export async function postTTS(personality, text) {
  const r = await fetch(`${BASE}/tts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ personality, text }),
  });
  if (!r.ok) throw new Error(`tts failed: ${r.status}`);
  return r.blob();
}
