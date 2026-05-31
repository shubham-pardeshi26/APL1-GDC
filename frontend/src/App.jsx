import { useState } from "react";
import PersonalitySelect from "./pages/PersonalitySelect.jsx";
import Conversation from "./pages/Conversation.jsx";

export default function App() {
  const [personality, setPersonality] = useState(null);

  return (
    <div className="app">
      <h1>Persona AI</h1>
      {personality === null ? (
        <PersonalitySelect onSelect={setPersonality} />
      ) : (
        <Conversation
          personality={personality}
          onChange={() => setPersonality(null)}
        />
      )}
    </div>
  );
}
