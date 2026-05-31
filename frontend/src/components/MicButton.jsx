export default function MicButton({ recording, onClick, disabled }) {
  return (
    <button
      className={`mic ${recording ? "recording" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={recording ? "Stop recording" : "Start recording"}
    >
      {recording ? "Stop" : "Speak"}
    </button>
  );
}
