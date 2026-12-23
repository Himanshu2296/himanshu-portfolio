"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Widget = {
  render: (node: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export default function ContactChallenge({ onToken }: { onToken: (value: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const widget = (window as Window & { turnstile?: Widget }).turnstile;
    if (!ready || !widget || !container.current || !sitekey) return;
    let active = true;
    const id = widget.render(container.current, {
      sitekey, action: "contact", theme: "dark", size: "compact",
      callback: (value: string) => { if (active) { setError(false); onToken(value); } },
      "expired-callback": () => { if (active) onToken(""); },
      "error-callback": () => { if (active) { onToken(""); setError(true); } },
    });
    return () => { active = false; widget.remove(id); };
  }, [ready, retry, onToken]);
  if (!sitekey) return <p role="alert">Form unavailable. Please use the contact links below.</p>;
  return (
    <div>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)} onError={() => setError(true)} />
      <div ref={container} />
      {error && <p role="alert">Verification unavailable. {ready ?
        <button type="button" onClick={() => { setError(false); setRetry(n => n + 1); }}>Retry verification</button>
        : "Reload this page or use the contact links."}</p>}
    </div>
  );
}
