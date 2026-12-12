# Sadhvi's Butterfly Garden 🦋

A birthday website for Sadhvi's 18th. Plain HTML, CSS and JS, with no build step.

## What's inside

```
index.html          page structure (you shouldn't need to touch it)
styles.css          colours, fonts, layout
app.js              all the interactive bits
content.js          ← EVERYTHING you'd want to edit: text, photos, quiz, letter, music, unlock time
assets/photos/      the call / Roblox screenshots (already cropped)
assets/childhood/   her childhood photos (11 already in, add more here)
assets/stickers/    cut-out stickers of her, plus the one of you two
music/              ← drop perfect.mp3 and pretty-little-baby.mp3 here
```

## What she goes through

1. **Countdown**: until 13 Dec 2026, 00:00 Nepal time, she only sees a glowing cocoon and a countdown.
2. **The gate**: she answers "When did a certain someone first confess he'd caught feelings?" (6-10). After two wrong tries she gets a hint. Once she's in, her phone remembers it.
3. **The garden**: hero, the "Little Sadhvi" childhood chapter, then the golden path timeline. Folded "open me" notes and cut-out stickers of her are scattered along the way. Tap a sticker and it wiggles and says something.
4. **The Cheek Ownership Declaration**: with an "I object" button that always gets overruled.
5. **Catch 18 butterflies**: each one opens a little note or photo.
6. **The Sadhvi Board Exam**: 5 questions. The wrong answers run away when she tries to tap them.
7. **The cake**: 18 candles. She blows at the mic (or taps the flames). Then fireworks, gold butterflies, "Perfect" plays.
8. **The letter**: a sealed envelope that opens into your long letter.

## Editing content

Open `content.js` in any text editor. Every section is numbered and commented.

- **Gate answer**: section 2, `answers`. Matching is loose, so "6-10", "6/10" and "6 oct" all work.
- **Unlock time**: section 1. Set `enabled: false` to switch off the countdown.
- **Childhood photos**: put files in `assets/childhood/`, then list them in section 4 with a caption. Missing files are hidden automatically.
- **Stickers**: section 4b. Choose which section each one sits in, which side, and what it says when tapped. The photo of you two is `usPhoto`, shown at the very bottom.
- **Music**: put your mp3 files in `music/` (see `music/README.txt`). The site works fine without them.
- **Letter**: section 11. Each item in `paragraphs` is one paragraph.

## Previewing

- Open it locally with any static server, e.g. `npx serve .` inside this folder, then go to `http://localhost:3000/?preview`.
  (Double-clicking index.html mostly works too, but the mic needs http/https.)
- `?preview` skips the countdown, so you can test before midnight.
- `?gate` shows the gate again even if you already unlocked it on that browser.
- `?letter` shows the envelope without blowing out the candles.

## Deploying to Vercel (by hand)

1. Create a new **private** GitHub repo and upload everything in this folder (keep the folder structure; `index.html` should be at the repo root).
2. Go to vercel.com → **Add New… → Project** → import that repo.
3. Framework preset: **Other**. Leave the build command and output directory empty. Click **Deploy**.
4. Optional: in **Settings → Domains**, rename it to something like `sadhvi-garden.vercel.app`.
5. Open the link on your phone with `?preview` and check the gate, game, quiz and cake once.

Note: the Vercel link itself is public, so anyone who has the link can open it. The gate question and the `noindex` tag keep it out of search engines and away from strangers, but don't post the link anywhere public.

Every time you push a change to the repo, Vercel redeploys automatically.

## Tips

- The mic needs her permission. If she says no, the candles can just be tapped.
- On iPhone, music only starts after a tap, which is why it starts when she opens the gate.
- Best viewed on a phone, in portrait.
