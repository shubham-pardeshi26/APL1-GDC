import { useState } from "react";
import Voice from "./pages/Voice.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Timeline from "./pages/Timeline.jsx";
import Card from "./pages/Card.jsx";

const TABS = [
  { id: "voice", label: "Voice" },
  { id: "dashboard", label: "Dashboard" },
  { id: "timeline", label: "Timeline" },
  { id: "card", label: "Insurance Card" },
];

export default function App() {
  const [tab, setTab] = useState("voice");

  return (
    <div className="app">
      <div className="header">
        <div className="brand">LIK</div>
        <div className="subtle">Love Insurance Kompany</div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "voice" && <Voice />}
      {tab === "dashboard" && <Dashboard />}
      {tab === "timeline" && <Timeline />}
      {tab === "card" && <Card />}
    </div>
  );
}
