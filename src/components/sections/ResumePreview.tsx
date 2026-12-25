"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText, Maximize, Minimize, X } from "lucide-react";
import "./resume-preview.css";

const pdf = "/resume.pdf";

export default function ResumePreview({ name }: { name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
  if (!open) return;

  function sync() {
    setExpanded(
      !!document.fullscreenElement &&
      document.fullscreenElement === panel.current
    );
  }

  document.addEventListener("fullscreenchange", sync);

  return () => {
    document.removeEventListener("fullscreenchange", sync);
  };
}, [open]);

  async function toggleSize() {
    if (document.fullscreenElement && document.fullscreenElement === panel.current) {
      await document.exitFullscreen().catch(() => undefined);
    } else if (expanded) {
      setExpanded(false);
    } else {
      setExpanded(true);
      if (document.fullscreenEnabled && panel.current?.requestFullscreen) {
        // The viewport-sized dialog remains usable if native fullscreen is blocked.
        await panel.current.requestFullscreen().catch(() => undefined);
      }
    }
  }

  async function close() {
    if (document.fullscreenElement && document.fullscreenElement === panel.current) {
      await document.exitFullscreen().catch(() => undefined);
    }
    dialog.current?.close();
  }

  return (
    <div className="cv-showcase">
      <div>
        <h3>Résumé</h3>
        <p>{name} · PDF</p>
      </div>
      <div className="cv-actions">
        <button ref={trigger} type="button" aria-haspopup="dialog" onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}><FileText size={17}/> Preview résumé</button>
        <a href={pdf} download><Download size={17}/> Download PDF</a>
      </div>
      <dialog ref={dialog} aria-labelledby="cv-title" className="cv-dialog"
        data-expanded={expanded} onClose={() => {
          setOpen(false);
          setExpanded(false);
          trigger.current?.focus();
        }}>
        <div ref={panel} className="cv-panel">
          <div className="cv-header">
            <h3 id="cv-title">{name} · Résumé</h3>
            <button type="button" onClick={close} aria-label="Close résumé preview"><X size={19}/></button>
          </div>
          <div className="cv-toolbar">
            <button type="button" onClick={toggleSize}>
              {expanded ? <Minimize size={16}/> : <Maximize size={16}/>}
              {expanded ? "Restore" : "Fullscreen"}
            </button>
            <a href={pdf} target="_blank" rel="noopener noreferrer"><ExternalLink size={16}/> Open PDF</a>
            <a href={pdf} download><Download size={16}/> Download</a>
          </div>
          {open && <iframe src={pdf} title={name + " résumé PDF"} />}
        </div>
      </dialog>
    </div>
  );
}
