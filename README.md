# BriefReady
Turns a vague client request into an editable brief with Confirmed, Unclear and Missing points.

Live: https://briefready-theta-three.vercel.app

## Run it
1. `git clone https://github.com/Knightcodess/briefready && cd briefready`
2. `node test.js` (Node 18 or newer, no install needed)
3. `npx vercel dev`, or open `index.html` for rule-only mode

## Environment variables (optional)
- `GEMINI_API_KEY`: Google AI Studio key
- `GEMINI_MODEL`: for example `gemini-3.5-flash-lite`

## Files
- `index.html`: interface, with an inline copy of the engine
- `engine.js`: rules, quote check, AI guard, reply matching
- `api/review.js`: serverless Gemini call
- `test.js`: logic tests

## Known limitations
English only. Keyword rules can miss or mislabel points. A quote check proves words exist, not that the reading is right. Mixed sentences such as "no X but add Y" may be listed wholly as not included. Rate limiting is per server instance.

## Roadmap
1. Hindi and Marathi requests
2. Shareable client answer form
3. Brief version history

Code and documentation were written with AI assistance (Claude).
