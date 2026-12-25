"use client";

import { feedback, secondsLeft } from "./contactFeedback";
import dynamic from "next/dynamic";
import { useCallback,useEffect, useRef, useState, type FormEvent } from "react";
import { blank, messageLimit, minimum, validate, type Field } from "./contactValidation";

import "./contact-form.css";
import { Copy, Mail } from "lucide-react";
import { contactTopics, emailLink } from "@/data/contactTopics";

const ContactChallenge = dynamic(() => import("./ContactChallenge"), { ssr: false });

export default function ContactActions({ email, available }: {
  email: string; available: boolean;
}) {
  const topics = contactTopics(available);
  const formRef = useRef<HTMLFormElement>(null);
  const [verificationReady, setVerificationReady] = useState(false);
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => {
      setVerificationReady(true);
      }, 0);

      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setVerificationReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);
  const [selected, setSelected] = useState("");
  const [notice, setNotice] = useState("");
  const [values, setValues] = useState(blank);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const errors = validate(values);
  const invalid = Object.keys(errors).length > 0;
  const remaining = messageLimit - values.message.length;

  function field(key: Field) {
    return {
      disabled: sending,
      id: "hj-" + key,
      value: values[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.target.value;
        setValues(prev => ({ ...prev, [key]: value }));
      },
      onBlur: () => setTouched(prev => ({ ...prev, [key]: true })),
      "aria-invalid": Boolean((attempted || touched[key]) && errors[key]),
      "aria-describedby": (key === "message" ? "contact-hint hj-count " : "") + "error-" + key,
    };
  }

  function fieldFeedback(key: Field) {
    return <span className="hj-error" aria-live="polite" id={"error-" + key}>
      {(attempted || touched[key]) && errors[key]}
    </span>;
  }
  const [sending, setSending] = useState(false);
  const [delivery, setDelivery] = useState<{
    kind: "success" | "error"; title: string; detail: string;
  } | null>(null);
  const requestId = useRef("");
  const [token, setToken] = useState("");
  const [wait, setWait] = useState(0);
  const trap = useRef<HTMLInputElement>(null);
  const deadline = useRef(0);

const cooldown = useCallback((seconds: number) => {
  deadline.current = Date.now() + seconds * 1000;
  setWait(seconds);
}, []);
  useEffect(() => {
    if (!wait) return;
    const update = () => setWait(secondsLeft(deadline.current, Date.now()));
    const timer = window.setTimeout(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [wait]);
  const busy = useRef(false);
  const current = topics.find(topic => topic.id === selected) ?? topics[0];
  if (!current) return null;
  const href = emailLink(email, current.subject);


  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current || busy.current || !token || wait) return;
    setAttempted(true);
    const first = Object.keys(errors)[0];
    if (first) {
      document.getElementById("hj-" + first)?.focus();
      return;
    }
    busy.current = true;
    setSending(true);
    setDelivery(null);
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, token, website: trap.current?.value ?? "", topic: current.id, id: requestId.current }),
        signal: AbortSignal.timeout(25000),
      });
      if (response.ok && (await response.json()).accepted === true) {
        cooldown(60);
        setDelivery({ kind: "success", title: "Thanks for reaching out!", detail: "Your message was accepted for delivery." });
        setValues(blank);
        setTouched({});
        setAttempted(false);
        requestId.current = "";
      } else {
        const result = feedback(response.status, response.headers.get("Retry-After"));
        if (result.delay) cooldown(result.delay);
        setDelivery({ kind: "error", ...result });
      }
    } catch {
      setDelivery({ kind: "error", ...feedback(0) });
    } finally {
      setToken("");
      busy.current = false;
      setSending(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email.trim());
      setNotice("Email address copied.");
    } catch {
      setNotice("Select the email address above to copy it manually.");
    }
  }

  return (
    <div className="hj-inquiry">
      <form ref={formRef} onFocusCapture={() => setVerificationReady(true)} noValidate className="hj-compose" aria-label="Contact Himanshu" aria-busy={sending} onSubmit={prepare}
        onChange={() => { requestId.current = ""; setDelivery(null); setNotice(""); }}>
      <fieldset disabled={sending} aria-describedby="contact-hint">
        <legend>What would you like to discuss?</legend>
        <div className="hj-topics-contact">
          {topics.map(topic => (
            <label key={topic.id}>
              <input type="radio" name="contact-topic" value={topic.id}
                checked={current.id === topic.id} onChange={() => setSelected(topic.id)} />
              <span>{topic.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p id="contact-hint" aria-live="polite">{current.hint}</p>
      <div className="hj-fields">
        <div className="hj-control">
          <label htmlFor="hj-name">Full name</label>
          <input {...field("name")} autoComplete="name" required maxLength={80} />
          {fieldFeedback("name")}
        </div>
        <div className="hj-control">
          <label htmlFor="hj-reply">Email address</label>
          <input {...field("reply")} type="email" autoComplete="email" required maxLength={254} />
          {fieldFeedback("reply")}
        </div>
      </div>
      <label htmlFor="hj-company">Company or organization (optional)</label>
      <input {...field("company")} autoComplete="organization" maxLength={100} />
      {fieldFeedback("company")}
      <label htmlFor="hj-message">Message</label>
      <textarea {...field("message")} required rows={5} maxLength={messageLimit} />
      {fieldFeedback("message")}
      <div id="hj-count" data-warning={remaining <= 100}>
        {remaining <= 100 ? remaining + " characters left" : `Minimum ${minimum} · ${values.message.length} / ${messageLimit}`}
      </div>
      <span role="status" className="sr-only">
        {remaining === 0 ? "Message limit reached" : remaining <= 100 ? "100 or fewer characters remaining" : ""}
      </span>
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <input aria-label="Leave empty" name="website" autoComplete="off" tabIndex={-1} ref={trap} />
      </div>
      {verificationReady && !sending && !wait && <ContactChallenge onToken={setToken} />}
      <button className="hj-compose-button" type="submit" disabled={!token || wait > 0 || sending || (attempted && invalid)}>
        {sending ? <span className="hj-spinner" aria-hidden="true" /> : <Mail size={18} aria-hidden="true"/>}
        {sending ? "Sending…" : wait ? `Try again in ${wait}s` : token ? "Send message" : verificationReady ? "Waiting for verification" : "Verification starts near the form"}
      </button>
      {attempted && invalid && <p role="alert">Correct the highlighted fields to send your message.</p>}
      <p className="hj-mail-note">Your details and message go to Himanshu by email through Resend.</p>
      </form>
      <div role="status" aria-atomic="true">
        {sending && <span className="sr-only">Sending your message</span>}
        {delivery && (
          <div className="hj-result" data-kind={delivery.kind}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path pathLength="1" d={delivery.kind === "success" ? "M7 12l3 3 7-7" : "M12 7v6M12 17h.01"} />
            </svg>
            <div><strong>{delivery.title}</strong><span>{delivery.detail}</span></div>
          </div>
        )}
      </div>
      {href && <div className="hj-address">
        <a href={href}><Mail aria-hidden="true" size={17}/>{email.trim()}</a>
        <button type="button" onClick={copyEmail}><Copy aria-hidden="true" size={15}/> Copy email</button>
      </div>}
      <div role="status">{notice}</div>
    </div>
  );
}
