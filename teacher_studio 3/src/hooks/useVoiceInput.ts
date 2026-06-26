// ──────────────────────────────────────────────────────────────────────────
// useVoiceInput — voice-to-text via the Web Speech API.
// Returns isSupported so the UI can hide the mic button where unavailable
// (e.g. some mobile browsers). Manual typing is always the fallback.
// ──────────────────────────────────────────────────────────────────────────
import { useCallback, useEffect, useRef, useState } from "react";

// Minimal typing for the vendor-prefixed API
type SpeechRecognitionType = any;

export function useVoiceInput(onResult: (text: string) => void) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionType | null>(null);

  useEffect(() => {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (SR) {
      setIsSupported(true);
      const rec = new SR();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-AU";
      rec.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join(" ")
          .trim();
        if (transcript) onResult(transcript);
      };
      rec.onend = () => setIsListening(false);
      rec.onerror = () => setIsListening(false);
      recognitionRef.current = rec;
    }
    return () => {
      try { recognitionRef.current?.stop(); } catch (_e) { /* noop */ }
    };
  }, [onResult]);

  const start = useCallback(() => {
    if (!recognitionRef.current || isListening) return;
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch (_e) {
      setIsListening(false);
    }
  }, [isListening]);

  const stop = useCallback(() => {
    try { recognitionRef.current?.stop(); } catch (_e) { /* noop */ }
    setIsListening(false);
  }, []);

  return { isListening, isSupported, start, stop };
}
