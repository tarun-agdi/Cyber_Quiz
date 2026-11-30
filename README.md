# Operation Blackout — Cyber Security Challenge

An interactive, mission-based cybersecurity quiz web application built with vanilla HTML, CSS, JavaScript, and GSAP animations.

## Overview

Players progress through a sequence of timed cybersecurity missions (including scenarios, multiple-choice questions, decoding challenges, and matching tasks) with a tactical HUD, audio feedback, mission briefings, and final results reporting.

## Project Structure

```
Cyber_Quiz/
├── index.html
├── css/
│   ├── animations.css
│   ├── base.css
│   ├── components.css
│   ├── screens.css
│   └── variables.css
└── js/
    ├── app.js
    ├── core/
    │   ├── audio.js
    │   ├── icons.js
    │   ├── state.js
    │   └── timer.js
    ├── data/
    │   └── questions.js
    └── screens/
        ├── boot.js
        ├── briefing.js
        ├── failed.js
        ├── hud.js
        ├── intro.js
        ├── mission.js
        ├── missionSummary.js
        ├── results.js
        ├── rules.js
        └── teamEntry.js
```

## Getting Started

No build step is required. Open `index.html` directly in a modern web browser or serve the directory with any static file server:

```bash
# Example using Python's built-in HTTP server
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tech Stack

- HTML5 / CSS3
- Vanilla JavaScript
- [GSAP 3.12.5](https://gsap.com/) (loaded via CDN)
