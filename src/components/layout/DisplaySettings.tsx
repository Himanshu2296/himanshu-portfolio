"use client";

import { useRef } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { changePreferences, usePreferences } from "./preferences";
import "./display-settings.css";

export default function DisplaySettings({ onOpen }: { onOpen?: () => void } = {}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const prefs = usePreferences();
  return (
    <>
      <button type="button" className="hj-settings-button" aria-haspopup="dialog"
        aria-label="Display settings and privacy" title="Display settings and privacy"
        onClick={() => { onOpen?.(); dialog.current?.showModal(); }}>
        <SlidersHorizontal size={19} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="hj-settings" aria-labelledby="hj-settings-title">
        <div className="hj-settings-head">
          <h2 id="hj-settings-title">Display settings</h2>
          <button type="button" aria-label="Close settings" onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <label>Text size
          <select value={prefs.size} onChange={e => changePreferences({size:Number(e.target.value)})}>
            <option value={100}>Default</option><option value={112}>112%</option><option value={125}>125%</option>
          </select>
        </label>
        <label>High contrast<input type="checkbox" checked={prefs.contrast}
          onChange={e => changePreferences({contrast:e.target.checked})} /></label>
        <label>Reduce motion<input type="checkbox" checked={prefs.still}
          onChange={e => changePreferences({still:e.target.checked})} /></label>
        <p>When off, motion follows your device settings.</p>
        <button className="hj-reset" type="button" onClick={() => changePreferences("reset")}>Reset preferences</button>
        <p role="status">{prefs.temporary ? "Browser storage unavailable. Changes apply to this page only." : "This browser remembers your display choices. Reset clears them."}</p>
        <details>
          <summary>Privacy and contact data</summary>
          <p>The contact form loads Cloudflare Turnstile to check for bots. On Vercel, the server uses a coded version of your IP address for temporary rate limits in Upstash Redis.</p>
          <p>When you submit the form, Resend processes your name, email, optional company and message for delivery to Himanshu. Please leave out sensitive details.</p>
          <p>Profile and sharing links open external services. The spoken introduction uses your browser’s speech service.</p>
        </details>
      </dialog>
    </>
  );
}
