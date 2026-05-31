import { useEffect, useState } from "react";
import { getPeople, getTimeline } from "../services/api.js";

export default function Timeline() {
  const [people, setPeople] = useState([]);
  const [personId, setPersonId] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getPeople().then((r) => setPeople(r.people)).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    getTimeline(personId || undefined)
      .then((r) => setItems(r.timeline))
      .catch((e) => setError(e.message));
  }, [personId]);

  return (
    <>
      {error && <div className="error">{error}</div>}
      <div className="panel">
        <div className="row between">
          <div className="label">Filter</div>
          <select value={personId} onChange={(e) => setPersonId(e.target.value)}>
            <option value="">All people</option>
            {people.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="panel">
        {items.length === 0 && <div className="subtle">No memories yet.</div>}
        <div className="timeline">
          {items.map((m) => (
            <div key={m.id} className="timeline-item">
              <div className="date">{m.date?.slice(0, 10)} · {m.personName || "—"} · {m.importance}</div>
              <div>{m.memoryText}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
