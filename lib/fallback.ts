// Rule-based answers used when no API key is set (local dev) or the AI call fails.
import { business } from "@/config/business";

export type Msg = { role: "user" | "assistant"; content: string };
export type Lead = { name: string; phone: string; service?: string; time?: string };

const S = business.services;
const rules: [RegExp, () => string][] = [
  [/clean|scal|polish/i, () => `Teeth cleaning is ${S[1].price} and takes about 45 minutes. Want me to book a slot?`],
  [/whit/i, () => `In-clinic whitening is ${S[2].price} and takes about an hour, up to 8 shades brighter.`],
  [/root|canal|rct/i, () => `Root canal treatment starts ${S[4].price}. EMI is available for treatments over ₹10,000.`],
  [/brace|align|ortho/i, () => `Braces and clear aligners start ${S[5].price}, and the first orthodontic consult is free.`],
  [/fill|cavit/i, () => `Tooth-coloured fillings start ${S[3].price}.`],
  [/kid|child/i, () => `Children are welcome from age 3, and a kids' check-up is ₹399.`],
  [/check|consult|exam/i, () => `A check-up and consultation is ${S[0].price} and takes about 30 minutes.`],
  [/sun|hour|time|open|timing|close/i, () => `We're open Mon–Sat 9am–8pm and Sunday 10am–2pm.`],
  [/insur|claim|cashless/i, () => `We give itemised bills for your insurance reimbursement claim, but we don't offer cashless insurance.`],
  [/pay|upi|card|emi|cash/i, () => `We accept cash, UPI and all major cards. EMI is available for braces and root canals over ₹10,000.`],
  [/pain|hurt|broke|emergenc|swell/i, () => `Sorry to hear that! We keep same-day emergency slots. Shall I book one for you?`],
  [/where|address|locat|park/i, () => `We're on the 2nd floor of Lakeview Plaza, Baner Road, Pune, with free basement parking.`],
  [/price|cost|charge|fee|rate/i, () => S.map((s) => `${s.name}: ${s.price}`).join(", ") + ". Which one interests you?"],
  [/\b(hi|hello|hey|namaste)\b/i, () => `Hello! How can I help you today?`],
];

const ASK_NAME = "Happy to book you in! What's your name?";
const ASK_PHONE = "What's the best phone number to reach you?";
const ASK_TIME = "Got it. Which treatment and what day or time suits you?";

// Stateless: works out the booking step from the last assistant message.
export function fallbackReply(history: Msg[]): { reply: string; lead?: Lead } {
  const text = history[history.length - 1]?.content ?? "";
  const lastBot = [...history].reverse().find((m) => m.role === "assistant")?.content ?? "";
  const userMsgs = history.filter((m) => m.role === "user").map((m) => m.content);

  if (lastBot === ASK_NAME) return { reply: `Thanks, ${text.slice(0, 60)}! ${ASK_PHONE}` };
  if (lastBot.endsWith(ASK_PHONE)) {
    if (text.replace(/\D/g, "").length < 10) return { reply: `That doesn't look like a full phone number. ${ASK_PHONE}` };
    return { reply: ASK_TIME };
  }
  if (lastBot === ASK_TIME) {
    const n = userMsgs.length;
    const name = userMsgs[n - 3]?.slice(0, 60) ?? "";
    const phone = (userMsgs[n - 2] ?? "").replace(/[^\d+]/g, "");
    const lt = text.toLowerCase();
    const svc = S.find((s) =>
      s.name.toLowerCase().split(/[^a-z-]+/).some((w) => w.length > 3 && !["teeth", "from"].includes(w) && lt.includes(w.replace(/s$/, "")))
    );
    return { reply: business.bookingConfirmation, lead: { name, phone, service: svc?.name, time: text.slice(0, 60) } };
  }
  if (/book|appoint|slot|schedul|visit|\byes\b/i.test(text)) return { reply: ASK_NAME };
  for (const [re, f] of rules) if (re.test(text)) return { reply: f() };
  return { reply: "I'm not sure about that one. I can ask the clinic to call you back. Would you like to book a call or an appointment?" };
}
