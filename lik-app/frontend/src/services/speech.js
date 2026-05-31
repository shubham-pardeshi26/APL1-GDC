const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

export function isSupported() { return Boolean(SR); }

export function createRecognizer({ onResult, onError, onEnd }) {
  if (!SR) throw new Error("SpeechRecognition not supported. Use Chrome.");
  const r = new SR();
  r.lang = "en-US";
  r.interimResults = false;
  r.maxAlternatives = 1;
  r.continuous = false;
  r.onresult = (e) => onResult?.(e.results[0][0].transcript.trim());
  r.onerror = (e) => onError?.(e.error);
  r.onend = () => onEnd?.();
  return { start: () => r.start(), stop: () => r.stop() };
}
