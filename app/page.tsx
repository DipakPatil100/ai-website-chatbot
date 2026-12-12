"use client";

import { useState } from "react";
import ChatWidget from "@/components/ChatWidget";
import { business } from "@/config/business";
import type { Lead } from "@/lib/fallback";

const openChat = (text?: string) => window.dispatchEvent(new CustomEvent("chatbot:open", { detail: text }));

export default function Home() {
  const [leads, setLeads] = useState<(Lead & { at: string })[]>([]);

  return (
    <>
      {business.isDemo && (
        <div className="bar">
          <div className="wrap">
            <span>Live demo: the chatbot in the corner was built by Dipak P. This clinic is fictional.</span>
            <a href={business.sellerLink}>Get one for your website on Fiverr →</a>
          </div>
        </div>
      )}

      <nav>
        <div className="wrap">
          <div className="logo">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <circle cx="17" cy="17" r="17" fill="#ff6b4a" />
              <path d="M10 12c0-3 3-4 7-2 4-2 7-1 7 2 0 4-2 6-2 11 0 2-2 2-2 0l-1-5c0-1-3-1-3 0l-1 5c0 2-2 2-2 0 0-5-3-7-3-11z" fill="#fff" />
            </svg>
            {business.name}
          </div>
          <div className="links">
            <span>Services</span>
            <span>Prices</span>
            <span>Our team</span>
            <span>Contact</span>
          </div>
          <button className="cta" onClick={() => openChat("I want to book an appointment")}>
            Book a visit
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Gentle dental care for the whole family</h1>
            <p>
              Check-ups, cleaning, whitening and braces in one calm, modern clinic. Questions at midnight? Our assistant
              answers instantly and books your visit.
            </p>
            <div className="row">
              <button className="go" onClick={() => openChat()}>
                Ask our assistant
              </button>
              <button className="ghost" onClick={() => document.getElementById("prices")?.scrollIntoView({ behavior: "smooth" })}>
                See prices
              </button>
            </div>
            <div className="facts">
              <div><b>7 days</b><span>open every week</span></div>
              <div><b>₹499</b><span>check-up from</span></div>
              <div><b>24/7</b><span>chat answers</span></div>
            </div>
          </div>
          <svg className="art" viewBox="0 0 460 460" aria-label="Illustration of a tooth with a sparkle and a chat bubble">
            <circle cx="230" cy="230" r="210" fill="#13355f" />
            <circle cx="230" cy="230" r="150" fill="#1c4578" />
            <path d="M150 170c0-48 45-62 80-38 35-24 80-10 80 38 0 58-22 80-26 150-2 26-30 26-34 0l-8-60c-3-14-21-14-24 0l-8 60c-4 26-32 26-34 0-4-70-26-92-26-150z" fill="#fff" />
            <path d="M178 160c6-14 22-20 36-14" stroke="#cfe0f5" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M340 110l8 20 20 8-20 8-8 20-8-20-20-8 20-8z" fill="#ff6b4a" />
            <path d="M110 300l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#ffd2c6" />
            <rect x="270" y="300" width="150" height="70" rx="20" fill="#ff6b4a" />
            <path d="M300 370l-14 22 34-22z" fill="#ff6b4a" />
            <circle cx="315" cy="335" r="7" fill="#1b0b05" />
            <circle cx="345" cy="335" r="7" fill="#1b0b05" />
            <circle cx="375" cy="335" r="7" fill="#1b0b05" />
          </svg>
        </div>
      </section>

      <section className="svc" id="prices">
        <div className="wrap">
          <h2>Services and prices</h2>
          <p className="sub">Clear prices, no surprises. Ask the assistant anything about them.</p>
          <div className="grid">
            {business.services.map((s) => (
              <div className="card" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <b>{s.price}</b>
              </div>
            ))}
          </div>
          {business.isDemo && <p className="note">Sample business and prices for this demo.</p>}
        </div>
      </section>

      <section className="how">
        <div className="wrap">
          <div>
            <h2>What this chatbot does for a business</h2>
            <p style={{ color: "var(--mute)", margin: 0 }}>
              Try it in the corner. Ask about prices, hours or insurance, then book an appointment.
            </p>
            <div className="steps">
              <div className="step"><i>1</i><div><b>Answers from your own content.</b> FAQs, prices and policies, in seconds, day and night.</div></div>
              <div className="step"><i>2</i><div><b>Turns visitors into leads.</b> It asks for a name, phone and preferred time when someone wants to book.</div></div>
              <div className="step"><i>3</i><div><b>Sends leads to you.</b> Email, Google Sheets, WhatsApp or your CRM. Here they appear in the panel.</div></div>
            </div>
          </div>
          <div className="leads">
            <h3>Leads captured</h3>
            <p>What the business owner would receive. Book through the chat to see one appear.</p>
            {leads.length === 0 ? (
              <div className="empty">No leads yet. Ask the assistant to book an appointment.</div>
            ) : (
              leads.map((l, i) => (
                <div className="lead" key={i}>
                  <b>{l.name} · {l.phone}</b>
                  <span>{l.service || "Appointment"} · {l.time || "time to confirm"} · {l.at}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>{business.isDemo ? `${business.name} is a fictional business used to demo the chatbot.` : business.name}</span>
          <span>
            Chatbot by Dipak P. · <a href={business.sellerLink}>Hire me on Fiverr</a>
          </span>
        </div>
      </footer>

      <ChatWidget
        autoOpen
        onLead={(lead) =>
          setLeads((ls) => [{ ...lead, at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...ls])
        }
      />
    </>
  );
}
