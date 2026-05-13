# Tenang — Run It On Your Machine

Three commands. Then you're at `http://localhost:3000`.

## What you need

- **Node.js 18.17+** — check with `node -v`. If missing: https://nodejs.org (LTS).
- **A Claude API key** — get one at https://console.anthropic.com/settings/keys (it starts with `sk-ant-...`).

## Step 1 — Clean up the partial install

The sandbox left a partial `node_modules`. Wipe it. Open **PowerShell** in this folder (Shift + Right-click the folder → "Open in Terminal" / "Open PowerShell window here"), then:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json -ErrorAction SilentlyContinue
```

## Step 2 — Add your API key

```powershell
Copy-Item .env.local.example .env.local
notepad .env.local
```

Replace `sk-ant-paste-your-key-here` with your real key. Save. Close.

## Step 3 — Install and run

```powershell
npm install
npm run dev
```

Wait for the line that says `Local: http://localhost:3000`. Open that in your browser.

## What you'll see

| Route | What it does |
|---|---|
| `/` | Landing page (Kau tak sorang malam ni) |
| `/chat` | 3AM Mode — real Claude API conversation in BM |
| `/mood` | Daily mood check-in + 7-day garden |
| `/islamic` | 8 dua cards with Arabic, BM meaning, and context |

## Test the crisis flow

In `/chat`, type:
```
rasa nak give up je
```
The API will short-circuit Claude (this is on purpose — we don't want an AI handling a crisis) and return a hand-written warm response routing you to Befrienders 04-281 5161, plus pop the crisis modal automatically.

Then try anxiety, sadness, family stress — each triggers Claude with the Tenang system prompt and you'll get a BM response.

## If something breaks

- **`ANTHROPIC_API_KEY tak set`** in the chat → you skipped Step 2. Edit `.env.local`, restart `npm run dev`.
- **`Claude API error: 401`** → the key in `.env.local` is wrong. Double-check it on console.anthropic.com.
- **`npm install` fails with EACCES / EPERM** → close any open editors/terminals in this folder, then retry.

## Where the soul lives

The most important file is `lib/prompts.ts`. Open it. That's how Tenang talks to someone in pain. Every line was chosen carefully. Edit with care.

The second most important is `lib/crisis-detect.ts` — the regex patterns that decide when to bypass Claude and go straight to human help.
