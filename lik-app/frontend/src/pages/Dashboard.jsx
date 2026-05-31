import { useEffect, useState } from "react";
import { getHealth, getPeople, getMemories, resetStore } from "../services/api.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [people, setPeople] = useState([]);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      const [h, p, m] = await Promise.all([getHealth(), getPeople(), getMemories()]);
      setStats(h);
      setPeople(p.people);
      setRecent(m.memories.slice(0, 5));
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleReset() {
    if (!confirm("Wipe all local memories? This is irreversible.")) return;
    await resetStore();
    load();
  }

  return (
    <>
      {error && <div className="error">{error}</div>}

      <div className="grid">
        <div className="metric">
          <h4>People</h4>
          <div className="v">{stats?.people ?? "—"}</div>
        </div>
        <div className="metric">
          <h4>Memories</h4>
          <div className="v">{stats?.memories ?? "—"}</div>
        </div>
        <div className="metric">
          <h4>Sessions</h4>
          <div className="v">{stats?.sessions ?? "—"}</div>
        </div>
      </div>

      <div className="panel">
        <div className="row between">
          <div className="label">Known People</div>
          <button className="btn ghost" onClick={load}>Refresh</button>
        </div>
        {people.length === 0 && <div className="subtle" style={{ marginTop: 10 }}>No one yet. Speak to LIK.</div>}
        {people.map((p) => (
          <div key={p.id} className="bubble">
            <strong>{p.name}</strong>
            <div className="subtle">
              {p.relationshipType || "unknown"} · added {p.createdAt?.slice(0, 10)}
            </div>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="label">Recent Memories</div>
        {recent.length === 0 && <div className="subtle" style={{ marginTop: 10 }}>Nothing yet.</div>}
        {recent.map((m) => (
          <div key={m.id} className="bubble">
            <div className="subtle">{m.date?.slice(0, 10)} · {m.personName || "—"}</div>
            <div>{m.memoryText}</div>
          </div>
        ))}
      </div>

      <div className="row" style={{ justifyContent: "flex-end" }}>
        <button className="btn ghost" onClick={handleReset}>Wipe local store</button>
      </div>
    </>
  );
}
