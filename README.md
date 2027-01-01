# NewYearCountDown

Minimal, projector-ready New Year countdown for **Bloomington, Indiana (EST / UTC−5)** — built as a single zero-dependency HTML page with Web Audio sound design, cinematic final-10s effects, and continuous confetti & fireworks.

## Highlights

- **Exact EST Timing:** Tracks `America/Indiana/Indianapolis` with jitter-free tabular numerals and Screen Wake Lock.
- **Zero Dependencies:** Pure HTML/CSS/Canvas/Web Audio — runs 100% offline with no external fonts, audio, or CDNs.
- **Cinematic Countdown & Celebration:** Escalating final-30s pulses, full-screen `10…1` countdown with shockwaves and sub-bass, followed by multi-cannon confetti, fireworks, and a celebratory fanfare.
- **Live Name Config (`/config`):** Update displayed celebration names without reloading the projector tab.

## Requirements & Tested Versions

No `npm install` or external packages are required. Verified with:

| Component | Tested Version | Minimum / Notes |
| --- | --- | --- |
| Node.js | `v22.22.3` | `v18+` (built-in `http`, `fs`, `path` only) |
| npm | `11.16.0` | Not required (zero dependencies) |
| Git | `2.50.1` | Any recent version |
| Browser | Modern Chrome / Safari / Firefox | Requires Canvas 2D, Web Audio API, `Intl.DateTimeFormat` (optional: Screen Wake Lock API) |

## Quick Start

```bash
node server.js
```

| Route | Purpose |
| --- | --- |
| `http://localhost:2027/` | Live Bloomington, IN (EST) countdown |
| `http://localhost:2027/test` | 30-second countdown & celebration preview |
| `http://localhost:2027/config` | Edit celebration names (saved to `config.json`) |

*(Set a custom port with `PORT=8080 node server.js`. When opened directly or hosted statically on GitHub Pages, use `?test=1` and `?config=1`.)*

## Controls

- **Click anywhere:** Unlock audio (and trigger extra confetti & fireworks during celebration)
- `F` — Fullscreen
- `M` — Toggle sound
- `R` — Restart 30s preview (in test mode)
- `Space` — Extra confetti & fireworks burst (during celebration)

## Files

- `index.html` — Complete single-page app (`/`, `/test`, `/config`)
- `server.js` — Zero-dependency Node server for routes, `/api/time`, and `/api/config`
- `config.json` — Persisted celebration names
