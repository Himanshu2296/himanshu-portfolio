"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyCode({ source }: { source: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(source);
      setMessage("Copied");
    } catch {
      setMessage("Select the code and copy manually");
    }
    timer.current = window.setTimeout(() => setMessage(""), 4000);
  }

  return (
    <div>
      <span role="status">{message}</span>
      <button type="button" onClick={copy}>Copy code</button>
    </div>
  );
}
