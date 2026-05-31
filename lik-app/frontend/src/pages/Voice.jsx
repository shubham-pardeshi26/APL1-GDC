import { useRef, useState } from "react";
import MicButton from "../components/MicButton.jsx";
import { createRecognizer, isSupported } from "../services/speech.js";
import { postChat, postTTS } from "../services/api.js";
import { playBlob } from "../services/audio.js";

export default function Voice() {
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [extracted, setExtracted] = useState(null);
  const [error, setError] = useState("");
  const recRef = useRef(null);

  function handleMic() {
    setError("");
    if (!isSupported()) {
      setError("Speech recognition not supported. Use Chrome.");
      return;
    }
    if (recording) {
      recRef.current?.stop();
      return;
    }
    setTranscript("");
    setResponse("");
    setExtracted(null);
    const rec = createRecognizer({
      onResult: (text) => {
        setTranscript(text);
        send(text);
      },
      onError: (err) => {
        setError(`Mic error: ${err}`);
        setRecording(false);
      },
      onEnd: () => setRecording(false),
    });
    recRef.current = rec;
    rec.start();
    setRecording(true);
  }

  async function send(message) {
    setBusy(true);
    try {
      const { response: text, extracted: ext } = await postChat(message);
      setResponse(text);
      setExtracted(ext);
      try {
        const blob = await postTTS(text);
        playBlob(blob);
      } catch (e) {
        setError(`Audio: ${e.message}`);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="panel">
        <div className="row center" style={{ flexDirection: "column", padding: "20px 0" }}>
          <MicButton recording={recording} onClick={handleMic} disabled={busy} />
          <div className="subtle" style={{ marginTop: 14 }}>
            Try: "Hey LIK, I met Shruti today and we had coffee."
          </div>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {transcript && (
        <div className="bubble">
          <div className="label">You</div>
          <div>{transcript}</div>
        </div>
      )}

      {(busy || response) && (
        <div className="bubble">
          <div className="label">LIK</div>
          <div>{busy && !response ? "thinking…" : response}</div>
        </div>
      )}

      {extracted && (extracted.people?.length || extracted.memories?.length || extracted.observation) && (
        <div className="panel">
          <div className="label">Captured</div>
          {extracted.people?.length > 0 && (
            <div style={{ marginTop: 8 }}>
              <strong>People:</strong>{" "}
              {extracted.people.map((p) => p.name).join(", ")}
            </div>
          )}
          {extracted.memories?.length > 0 && (
            <ul style={{ marginTop: 8, paddingLeft: 18 }}>
              {extracted.memories.map((m) => (
                <li key={m.id}>
                  {m.personName ? <strong>{m.personName}: </strong> : null}
                  {m.memoryText}
                </li>
              ))}
            </ul>
          )}
          {extracted.observation && (
            <div className="bubble" style={{ marginTop: 10 }}>
              <div className="label">Observation</div>
              <div>{extracted.observation}</div>
            </div>
          )}
          {(extracted.sentiment || extracted.mood) && (
            <div className="subtle" style={{ marginTop: 8 }}>
              Sentiment: {extracted.sentiment || "—"} · Mood: {extracted.mood || "—"}
            </div>
          )}
        </div>
      )}
    </>
  );
}
