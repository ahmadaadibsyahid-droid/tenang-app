# Tenang 🌙

> Untuk semua yang menangis sorang pukul 3 pagi.

A real, working Next.js mental health companion for Malaysian youth.

## ⚡ Quick start

```bash
# 1. Install dependencies
npm install

# 2. Add your Claude API key
#    Open .env.local.example, copy it to .env.local, paste your key
cp .env.local.example .env.local
# then edit .env.local in your editor

# 3. Run
npm run dev
```

Then open **http://localhost:3000**.

## Get a Claude API key

1. Go to https://console.anthropic.com/settings/keys
2. Create a key (starts with `sk-ant-...`)
3. Paste it into `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-your-real-key-here
```

## Pages

| Route | What |
|---|---|
| `/` | Landing — the emotional welcome |
| `/chat` | 3AM Mode — Claude-powered conversation, in BM |
| `/mood` | Daily mood check-in + 7-day garden |
| `/islamic` | Dua cards matched to feelings |

## The soul

The most important file in this project is `lib/prompts.ts` — the system prompt that defines how Tenang talks to people in pain. Every word was chosen carefully. Edit with care.

## Safety

- **Crisis detection runs before every Claude call.** See `lib/crisis-detect.ts`. If a user types something matching high-risk patterns (in BM or English), the API short-circuits Claude entirely and returns a hard-coded warm response routing them to Befrienders.
- **The "Manusia sebenar" button is always visible** in the top nav. One tap → real Malaysian hotlines.
- **No data leaves the browser** in this starter — there's no database wired up yet. Add Supabase when you're ready (see schema in the parent `codebase/` folder).

## Crisis hotlines

- **Befrienders Malaysia (KL)** — 04-281 5161 — 24/7
- **MIASA** — 1-800-180-066
- **Talian Kasih** — 15999 — 24/7

## Tech

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Anthropic SDK (model: `claude-sonnet-4-20250514`)

## License

MIT. Free forever. Always.

— Built with the soul of someone who has been the 17-year-old at 3am.
