export default function MicButton({ recording, onClick, disabled }) {
  return (
    <button
      className={`mic ${recording ? "recording" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={recording ? "Stop" : "Speak"}
    >
      {recording ? "Listening…" : "Tap to speak"}
    </button>
  );
}
