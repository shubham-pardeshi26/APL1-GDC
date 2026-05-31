import { useRef, useState } from "react";
import { PERSONALITIES } from "../personalities.js";
import MicButton from "../components/MicButton.jsx";
import { createRecognizer, isSupported } from "../services/speech.js";
import { postChat, postTTS } from "../services/api.js";
import { playBlob } from "../services/audio.js";

export default function Conversation({ personality, onChange }) {
  const meta = PERSONALITIES.find((p) => p.id === personality);
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");
  const recognizerRef = useRef(null);

  function handleMic() {
    setError("");
    if (!isSupported()) {
      setError("Speech recognition not supported. Try Chrome.");
      return;
    }
    if (recording) {
      recognizerRef.current?.stop();
      return;
    }
    setTranscript("");
    setResponse("");
    const rec = createRecognizer({
      onResult: (text) => {
        setTranscript(text);
        sendMessage(text);
      },
      onError: (err) => {
        setError(`Mic error: ${err}`);
        setRecording(false);
      },
      onEnd: () => setRecording(false),
    });
    recognizerRef.current = rec;
    rec.start();
    setRecording(true);
  }

  async function sendMessage(message) {
    setBusy(true);
    try {
      const { response: text } = await postChat(personality, message);
      setResponse(text);
      try {
        const blob = await postTTS(personality, text);
        playBlob(blob);
      } catch (ttsErr) {
        setError(`Audio failed: ${ttsErr.message}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <p className="label">Talking to</p>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2 style={{ margin: 0 }}>{meta?.name ?? personality}</h2>
        <button className="btn" onClick={onChange}>
          Change
        </button>
      </div>

      <div className="row">
        <MicButton recording={recording} onClick={handleMic} disabled={busy} />
      </div>

      {error && <div className="error">{error}</div>}

      {transcript && (
        <div className="bubble">
          <div className="label">You said</div>
          <div>{transcript}</div>
        </div>
      )}

      {(busy || response) && (
        <div className="bubble">
          <div className="label">{meta?.name ?? "Response"}</div>
          <div>{busy && !response ? "..." : response}</div>
        </div>
      )}
    </>
  );
}
