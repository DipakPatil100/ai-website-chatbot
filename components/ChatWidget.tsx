"use client";

import { useEffect, useRef, useState } from "react";
import { business } from "@/config/business";
import type { Lead, Msg } from "@/lib/fallback";

type Line = { role: "user" | "assistant" | "system"; content: string };

export default function ChatWidget({
  embedded = false,
  autoOpen = false,
  onLead,
}: {
  embedded?: boolean;
  autoOpen?: boolean;
  onLead?: (lead: Lead) => void;
}) {
  const [open, setOpen] = useState(embedded);
  const [lines, setLines] = useState<Line[]>([{ role: "assistant", content: business.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showChips, setShowChips] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoOpen && !embedded && window.innerWidth > 700) {
      const t = setTimeout(() => setOpen(true), 900);
      return () => clearTimeout(t);
    }
  }, [autoOpen, embedded]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [lines, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Expose open() so buttons on the page can open the chat.
  useEffect(() => {
    const h = (e: Event) => {
      setOpen(true);
      const text = (e as CustomEvent<string>).detail;
      if (text) send(text);
    };
    window.addEventListener("chatbot:open", h);
    return () => window.removeEventListener("chatbot:open", h);
  });

  async function send(text: string) {
    if (busy || !text.trim()) return;
    setShowChips(false);
    const next: Line[] = [...lines, { role: "user", content: text.trim() }];
    setLines(next);
    setInput("");
    setBusy(true);
    try {
      const history: Msg[] = next
        .filter((l) => l.role !== "system")
        .map((l) => ({ role: l.role as Msg["role"], content: l.content }));
      // The greeting is UI only; the API wants the conversation to start with the visitor.
      if (history[0]?.role === "assistant") history.shift();
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      const add: Line[] = [{ role: "assistant", content: data.reply || "Sorry, something went wrong. Please try again." }];
      if (data.lead) {
        add.push({ role: "system", content: `✓ Lead sent to ${business.name}: ${data.lead.name}, ${data.lead.phone}` });
        onLead?.(data.lead);
        if (embedded) window.parent?.postMessage({ type: "chatbot:lead", lead: data.lead }, "*");
      }
      setLines((l) => [...l, ...add]);
    } catch {
      setLines((l) => [...l, { role: "assistant", content: "Sorry, I couldn't connect. Please check your internet and try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!embedded && (
        <button className="cw-fab" aria-label={open ? "Close chat" : "Open chat"} onClick={() => setOpen((o) => !o)}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4z" fill="currentColor" />
          </svg>
        </button>
      )}
      {open && (
        <section className={embedded ? "cw cw-embedded" : "cw"} aria-label={`Chat with ${business.assistantName}`}>
          <div className="cw-head">
            <div className="cw-av">AI</div>
            <div>
              <b>{business.assistantName}</b>
              <small>Typically replies instantly</small>
            </div>
            {!embedded && (
              <button className="cw-x" aria-label="Close chat" onClick={() => setOpen(false)}>
                ×
              </button>
            )}
          </div>
          <div className="cw-msgs" ref={listRef} aria-live="polite">
            {lines.map((l, i) => (
              <div key={i} className={`cw-m cw-${l.role}`}>
                {l.content}
              </div>
            ))}
            {busy && (
              <div className="cw-m cw-assistant">
                <span className="cw-dots">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}
          </div>
          {showChips && (
            <div className="cw-chips">
              {business.quickQuestions.map((q) => (
                <button key={q} type="button" onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
          <form
            className="cw-in"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              maxLength={500}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              aria-label="Your message"
              autoComplete="off"
            />
            <button aria-label="Send" disabled={busy}>
              ➤
            </button>
          </form>
        </section>
      )}
    </>
  );
}
