// ─────────────────────────────────────────────────────────────
//  CLIENT CONFIG — for a new client, edit only this file.
// ─────────────────────────────────────────────────────────────

export type Service = { name: string; price: string; duration: string; description: string };

export const business = {
  name: "Bright Smile Dental",
  assistantName: "Bright Smile Assistant",
  isDemo: true, // shows the "fictional demo" banner; set false for real clients
  sellerLink: "https://www.fiverr.com/dipakpatil10/build-a-custom-ai-chatbot-for-your-website",

  brand: { primary: "#0b2545", accent: "#ff6b4a", accentText: "#1b0b05" },

  greeting:
    "Hi! 👋 I'm the Bright Smile assistant. Ask me about treatments, prices or timings, or I can book your visit.",
  quickQuestions: [
    "How much is teeth cleaning?",
    "Are you open on Sunday?",
    "Do you accept insurance?",
    "Book an appointment",
  ],

  services: [
    { name: "Check-up and consultation", price: "₹499", duration: "30 min", description: "Full exam, digital X-ray review and a treatment plan." },
    { name: "Teeth cleaning", price: "₹1,200", duration: "45 min", description: "Scaling and polishing by our hygienist." },
    { name: "Teeth whitening", price: "₹6,500", duration: "60 min", description: "In-clinic whitening, up to 8 shades brighter." },
    { name: "Fillings", price: "from ₹1,500", duration: "30–45 min", description: "Tooth-coloured composite fillings." },
    { name: "Root canal", price: "from ₹5,500", duration: "60–90 min", description: "Single or multi-sitting, with digital imaging." },
    { name: "Braces and aligners", price: "from ₹35,000", duration: "Consult 30 min", description: "Metal, ceramic or clear aligners. Free first consult." },
  ] as Service[],

  // Everything the bot is allowed to answer from. Paste the client's FAQs, policies, etc. here.
  knowledge: `
Address: 2nd floor, Lakeview Plaza, Baner Road, Pune. Phone: +91 20 0000 0000 (demo).
Hours: Mon–Sat 9:00am–8:00pm, Sunday 10:00am–2:00pm.
Payments: cash, UPI, all major cards. EMI available for braces and root canals over ₹10,000.
Insurance: we give itemised bills for reimbursement claims; we do not do cashless insurance.
Emergencies: same-day emergency slots for pain or broken teeth; call the clinic.
Kids: children welcome from age 3; kids' check-up ₹399.
Parking: free parking in the Lakeview Plaza basement.
Booking: the assistant collects name, phone and preferred day/time; the clinic confirms by phone within 2 hours.
`.trim(),

  bookingConfirmation: "You're all set! The clinic will call you within 2 hours to confirm. Anything else I can help with?",
};

export function knowledgeText() {
  const svc = business.services
    .map((s) => `- ${s.name}: ${s.price} (${s.duration}) – ${s.description}`)
    .join("\n");
  return `${business.name}\n\nSERVICES AND PRICES:\n${svc}\n\nOTHER INFO:\n${business.knowledge}`;
}
