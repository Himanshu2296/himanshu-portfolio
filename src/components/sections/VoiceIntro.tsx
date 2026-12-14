"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import "./voice.css";

const introduction = "Hi, I’m Himanshu Jaiswal. I study computer science in Lucknow, with a focus on artificial intelligence and machine learning. I’m building JARVIS, a personal assistant that runs on my laptop, and TrafficGuard, a computer vision project that analyzes traffic video. Thanks for visiting my portfolio.";

type State = "idle" | "loading" | "playing" | "paused" | "error";

export default function VoiceIntro() {
  const [state, setState] = useState<State>("idle");
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const timeout = useRef<number | undefined>(undefined);
  const playing = state === "playing";
  const paused = state === "paused";
  const loading = state === "loading";

  function release() {
    window.clearTimeout(timeout.current);
    if (!current.current) return;
    current.current = null;
    window.speechSynthesis.cancel();
  }

  useEffect(() => {
    function stop() {
      release();
      setState("idle");
    }
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      release();
    };
  }, []);

  function toggle() {
    try {
      const engine = window.speechSynthesis;
      if (!engine || !window.SpeechSynthesisUtterance) {
        setState("error");
        return;
      }
      if (current.current) {
        if (loading) return;
        if (paused) engine.resume();
        else engine.pause();
        setState(paused ? "playing" : "paused");
        return;
      }
      const speech = new SpeechSynthesisUtterance(introduction);
      const voices = engine.getVoices();
      const voice = voices.find(v => /^en[-_]IN$/i.test(v.lang))
        ?? voices.find(v => /^en\b/i.test(v.lang) && v.localService);
      if (voice) speech.voice = voice;
      speech.lang = voice?.lang ?? "en-IN";
      speech.rate = 0.96;
      current.current = speech;
      setState("loading");
      speech.onstart = () => {
        if (current.current !== speech) return;
        window.clearTimeout(timeout.current);
        setState("playing");
      };
      speech.onend = () => {
        if (current.current !== speech) return;
        window.clearTimeout(timeout.current);
        current.current = null;
        setState("idle");
      };
      const fail = () => {
        if (current.current !== speech) return;
        release();
        setState("error");
      };
      speech.onerror = fail;
      timeout.current = window.setTimeout(fail, 10000);
      if (engine.paused) engine.resume();
      engine.speak(speech);
    } catch {
      release();
      setState("error");
    }
  }

  return (
    <div className="hj-voice">
      <div className="hj-controls">
        <button type="button" onClick={toggle} aria-disabled={loading}>
          {playing ? <Pause size={16}/> : paused ? <Play size={16}/> : <Volume2 size={17}/>}
          {loading ? "Starting…" : playing ? "Pause intro" : paused ? "Resume intro" : "Listen to intro"}
          <span aria-hidden="true" className="hj-wave" data-playing={playing}>
            {[6,12,18,10,15,7].map((height,i) => (
              <i key={height} style={{height,animationDelay: -i * 0.17 + "s"}} />
            ))}
          </span>
        </button>
        {(playing || paused || loading) && (
          <button type="button" aria-label="Stop introduction" onClick={() => {
            release();
            setState("idle");
          }}><Square size={14}/></button>
        )}
      </div>
      <div role="status">{state === "error" && "Audio unavailable. Read the introduction below."}</div>
      <details>
        <summary>Read introduction</summary>
        <p>{introduction}</p>
      </details>
    </div>
  );
}
