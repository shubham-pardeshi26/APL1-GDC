import { useState } from "react";
import { PERSONALITIES } from "../personalities.js";
import PersonalityCard from "../components/PersonalityCard.jsx";

export default function PersonalitySelect({ onSelect }) {
  const [chosen, setChosen] = useState(null);

  return (
    <>
      <p className="label">Choose who talks back</p>
      <div className="cards">
        {PERSONALITIES.map((p) => (
          <PersonalityCard
            key={p.id}
            personality={p}
            selected={chosen === p.id}
            onClick={() => setChosen(p.id)}
          />
        ))}
      </div>
      <div className="row">
        <button
          className="btn"
          disabled={!chosen}
          onClick={() => onSelect(chosen)}
        >
          Continue
        </button>
      </div>
    </>
  );
}
