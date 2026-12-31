# BriefReady
Turns one pasted project request into an editable brief with Confirmed, Unclear and Missing points.

## Run
`node test.js` runs the tests. `npx vercel dev` starts the app. Opening `index.html` directly uses rule-only mode.

## Environment variables (optional)
`GEMINI_API_KEY` and `GEMINI_MODEL`. Without them the built-in rules are used.

## Architecture
`index.html` (interface, with an inline copy of the engine so it runs on its own) -> `api/review.js` (Gemini) -> `engine.js` (quote check, rules, reply matching).

## Changes from the Round 1 plan
Plain JavaScript replaces React, TypeScript, Tailwind, Zod and Vitest, to keep setup simple.

## Known limitations
English only. Keyword rules can miss or mislabel points, so review every one. A quote check proves the words exist, not that the reading is right. Reply matching is by topic. Rate limiting is per server instance.

## Roadmap
1. Hindi and Marathi requests. 2. Shareable client answer form. 3. Brief version history.

## Disclosure
Code and documentation were written with AI assistance (Claude).
