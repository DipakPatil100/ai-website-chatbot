# AI Website Chatbot (Next.js + Claude)

A ready-to-sell AI chatbot template:

- **Demo site** (`/`): a sample dental clinic with the chatbot and a "Leads captured" panel. Send this link to Fiverr buyers.
- **Embeddable widget** (`/embed.js`): one script tag adds the chatbot to any website.
- **AI answers** from the business info in `config/business.ts`, using the Claude API.
- **Lead capture**: the bot collects name, phone, service and time, then posts it to a webhook (Zapier, Make, n8n, Google Sheets).
- **Fallback mode**: with no API key, it still answers from fixed rules (good for local testing).
- **Rate limit** per visitor, to protect your API bill.

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Get an API key at https://console.anthropic.com (add a few dollars of credit; set a monthly spend limit there).

## 2. Deploy free on Vercel (live demo link)

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. Under **Environment Variables** add `ANTHROPIC_API_KEY` (and optionally `LEAD_WEBHOOK_URL`).
4. Click **Deploy**. You'll get a link like `https://ai-chatbot-demo.vercel.app`.
5. Put that link in your Fiverr replies and your gig FAQ ("Can I see a demo?").

## 3. Deliver it to a client

1. Copy the project (or make a new branch per client).
2. Edit **only** `config/business.ts`: name, colors, services, prices, FAQs (`knowledge`), greeting, quick questions. Set `isDemo: false`.
3. Set the client's own `ANTHROPIC_API_KEY` (so they pay their own usage) and `LEAD_WEBHOOK_URL`.
4. Deploy to Vercel (their account or yours).
5. Give them this line to paste before `</body>` on their website:

```html
<script src="https://THEIR-APP.vercel.app/embed.js" data-color="#ff6b4a" defer></script>
```

- **WordPress:** a plugin like "WPCode" → Footer.
- **Shopify:** Online Store → Themes → Edit code → `theme.liquid`, before `</body>`.
- **Wix / Webflow / Squarespace:** Settings → Custom code → Body end.

## Lead webhook (Google Sheets in 5 minutes)

In a Google Sheet: **Extensions → Apps Script**, paste:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.name, d.phone, d.service || "", d.time || "", d.business]);
  return ContentService.createTextOutput("ok");
}
```

**Deploy → New deployment → Web app → Anyone**, copy the URL into `LEAD_WEBHOOK_URL`.
For WhatsApp/email/CRM, point the webhook at a Zapier, Make or n8n flow instead.

## Files

| File | What it does |
|---|---|
| `config/business.ts` | All client-specific content. The only file to edit per client. |
| `app/api/chat/route.ts` | Calls Claude, runs the `save_lead` tool, rate limit, webhook. |
| `lib/fallback.ts` | Rule-based answers when no API key is set. Tailored to the demo clinic; update or ignore for clients. |
| `components/ChatWidget.tsx` | The chat UI (used on the demo page and in the embed). |
| `app/page.tsx` | Demo clinic website. |
| `app/widget/page.tsx` | Chat-only page loaded by `embed.js` in an iframe. |
| `public/embed.js` | One-line installer for any website. |

## Costs

With `claude-haiku-5-5` a typical chat costs a fraction of a cent. The rate limit (`RATE_LIMIT_PER_10_MIN`) and a monthly spend limit in the Anthropic console keep a public demo safe.
