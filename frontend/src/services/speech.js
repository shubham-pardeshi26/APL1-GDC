const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

export function isSupported() {
  return Boolean(SR);
}

export function createRecognizer({ onResult, onError, onEnd }) {
  if (!SR) throw new Error("SpeechRecognition not supported in this browser");
  const recognition = new SR();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    onResult?.(transcript);
  };
  recognition.onerror = (event) => onError?.(event.error);
  recognition.onend = () => onEnd?.();

  return {
    start: () => recognition.start(),
    stop: () => recognition.stop(),
  };
}
