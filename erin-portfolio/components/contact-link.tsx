"use client";

import { useRef } from "react";
import { portfolio } from "@/lib/portfolio";
import { Arrow } from "./icons";

export function ContactLink() {
  const dialog = useRef<HTMLDialogElement>(null);
  if (portfolio.email) return <a className="contact-link" href={`mailto:${portfolio.email}`}>Start a conversation <Arrow diagonal /></a>;
  return <>
    <button className="contact-link" onClick={() => dialog.current?.showModal()}>Start a conversation <Arrow diagonal /></button>
    <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-dialog-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="dialog-topline"><span>Erin / Bangkok</span><button className="close-button" onClick={() => dialog.current?.close()} aria-label="Close contact">Close <span aria-hidden="true">×</span></button></div>
      <h2 id="contact-dialog-title">Good things<br />start with hello.</h2>
      <p>Erin’s direct contact details are coming soon. Check back to chat about a project, a collaboration, or an idea you can’t stop thinking about.</p>
      <button className="text-link" onClick={() => dialog.current?.close()}>Got it <Arrow /></button>
    </dialog>
  </>;
}
