# The Serpent's Handbook — Slytherin Edition

Static, multi-page handbook for a Hogwarts roleplay community. No build step or framework is required.

## Run locally

Serve this folder with any static web server (do not open `index.html` as a `file://` URL if you want the searchable question archive to load):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Included

- Animated, staged welcome and book-opening experience.
- Slytherin-themed dark green, antique gold, and parchment visual system.
- Responsive chapter navigation and page-turn transitions.
- Persistent in-page audio player while moving between handbook chapters; playback starts after a visitor gesture because browsers restrict autoplay.
- Reading progress indicator and back-to-top control.
- Seven subject chapters, student guide, Slytherin information, library, and searchable OOC/RP rules.
- Searchable question archive with 630 Q&A items across seven subjects, stored in `data/questions.json`.

## Audio

The soundtrack is stored at `assets/the-serpents-handbook.mp3`. The audio element and shared script are deliberately placed in the correct order on every page. The browser may still require a click/tap before sound can begin.

## Question source note

The question archive was transcribed from the user-provided 630-question PDF, whose original cover identifies it as a Gryffindor edition. The website identity remains Slytherin. Questions about Gryffindor are retained only where they form part of Hogwarts history or inter-house comparison. Review the material against the live roleplay curriculum before using it as an official exam key.

## Deploy to Vercel

Import this folder as a static project. No framework preset or build command is needed; the site files can be served directly. Keep the `assets/` and `data/` folders in the deployment.
