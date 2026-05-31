import { useEffect, useState } from "react";
import { getPeople, getCard } from "../services/api.js";

export default function Card() {
  const [people, setPeople] = useState([]);
  const [personId, setPersonId] = useState("");
  const [card, setCard] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getPeople()
      .then((r) => {
        setPeople(r.people);
        if (r.people[0]) setPersonId(r.people[0].id);
      })
      .catch((e) => setError(e.message));
  }, []);

  async function generate() {
    if (!personId) return;
    setBusy(true);
    setError("");
    setCard(null);
    try {
      const data = await getCard(personId);
      setCard(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      <div className="panel">
        <div className="row between">
          <div className="label">Person</div>
          <select value={personId} onChange={(e) => setPersonId(e.target.value)}>
            {people.length === 0 && <option value="">— none yet —</option>}
            {people.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div className="row" style={{ marginTop: 14, justifyContent: "flex-end" }}>
          <button className="btn" disabled={!personId || busy} onClick={generate}>
            {busy ? "Generating…" : "Generate card"}
          </button>
        </div>
      </div>

      {card && (
        <div className="card-insurance">
          <div className="tier">{card.card.insuranceTier?.toUpperCase() ?? "—"} TIER</div>
          <div className="name">{card.card.name}</div>
          <div className="subtle" style={{ marginTop: 6 }}>
            Status: {card.card.relationshipStatus}
          </div>

          <div className="grid" style={{ marginTop: 18 }}>
            <div className="metric">
              <h4>Love Score</h4>
              <div className="v">{card.card.loveScore}%</div>
            </div>
            <div className="metric">
              <h4>Compatibility</h4>
              <div className="v">{card.card.compatibility}</div>
            </div>
            <div className="metric">
              <h4>Stability</h4>
              <div className="v">{card.card.stability}</div>
            </div>
            <div className="metric">
              <h4>Risk</h4>
              <div className="v">{card.card.riskLevel}</div>
            </div>
          </div>

          <div className="bubble" style={{ marginTop: 18 }}>
            {card.card.summary}
          </div>
        </div>
      )}
    </>
  );
}
