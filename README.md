# The Serpent's Handbook — Interactive Study Edition

## Fitur utama
- Intro pembukaan buku: ular melingkari cover, berputar, cover membuka, dan tirai hijau terbuka.
- Menggunakan lambang Slytherin yang diberikan sebagai logo/crest.
- Audio player persisten saat berpindah halaman internal: navigasi halaman memakai fetch + History API sehingga elemen audio tidak dihancurkan saat pindah bab.
- Audio mulai setelah interaksi pertama pengguna untuk mematuhi kebijakan autoplay browser.
- Tujuh bab mata pelajaran, masing-masing berisi catatan materi dan 90 pertanyaan beserta jawaban (630 total).
- Pencarian pertanyaan, filter rentang 1–30/31–60/61–90, jawaban buka-tutup, dan pagination.
- Study Archive menjadi indeks ke seluruh materi. Tidak ada PDF eksternal yang perlu dibuka.
- Desain responsif dan animasi halaman ringan.

## Jalankan lokal
Buka `index.html` melalui local development server (disarankan), bukan `file://`, karena perpindahan halaman menggunakan `fetch`.
Contoh:
`python -m http.server 8000`
Lalu buka `http://localhost:8000`.

## Deploy Vercel
Upload seluruh isi folder ini ke repository/project Vercel. Tidak memerlukan build command atau framework.


## Readability refinement (V2)
- Removed duplicate placeholder introductions from all seven subject pages.
- Increased navigation, body copy, question, answer, and button text sizes.
- Improved muted-text contrast on dark backgrounds and parchment panels.
- Reorganized lesson notes into collapsible chapter sections.
- Simplified subject pages so the lesson notes and question bank are the main focus.
- Added the Study Archive link consistently to subject navigation.
- Improved mobile spacing, menu behavior, and the floating audio player.
- Replaced outdated copy that implied lesson content was still pending.


## Readability & Entrance refinement (V3)
- Replaced the rotating book intro with a custom animated stone serpent gate.
- The serpent's head rises first; its body uncoils and the two stone door leaves swing open.
- Emerald light spills through the doorway before the landing page is revealed.
- Added a clear "Awaken the Serpent" interaction and an instant skip option.
- Respects reduced-motion preferences.
- Kept the existing landing page, study content, 630 questions, and persistent music architecture.


## V4 — Book-first interaction
- Restored the book-centered opening layout from the earlier edition.
- Removed the stone gate concept.
- The serpent now coils around the book, lifts its head, then releases as the leather cover opens.
- The green velvet curtains part as the opening sequence completes.
- Chapter navigation now uses a 3D turning paper leaf instead of a flat wipe.
- The music player collapses to a small seal and expands on hover, keyboard focus, or tap.
- All site crests and the browser favicon use the supplied Slytherin crest asset.
- Removed visible references to PDF files and replaced outdated archive copy.


## V4 implementation notes
- Entrance returns to the original centered leather-book composition; the stone-gate concept is removed.
- A single continuous serpent SVG is layered around the book. Its head rises and the coil visually releases as the cover swings open.
- The curtain animation remains as a secondary stage reveal.
- Internal page navigation waits for a 3D parchment leaf flip; music/audio element remains persistent.
- Music UI is a small round sigil at rest; hover/focus expands it on desktop, tap expands it on touch screens.
- Supplied Slytherin crest is used in every page header, book cover, landing emblem, and favicon.
- Removed user-facing PDF references and outdated copy.
- Validation completed: JavaScript syntax, unique HTML IDs, crest/favicon references, music control markup, and 630 Q&A data count.


## V5 — Creator signature
- Added a prominent creator attribution for Sebastian Goldwyn - Kenta on the landing page.
- Added a handwritten/typewriter-style reveal animation, designed to feel like the creator's name is being inked onto the page.
- Added a featured creator credit to the home page and ensured attribution appears across the public HTML pages.
- Includes reduced-motion fallback for the signature animation.


## V7 — Cinematic opening feature
- Added the user-provided Slytherin cinematic video to the first landing screen.
- Video is embedded with native play/pause, seek, and volume controls; it does not autoplay.
- Added the requested visual credit: JUGGERF4DE.
- Optimized the supplied 1920×804, 27-second clip to a web-friendly 1280px / 30fps H.264 MP4 with AAC audio.
- Added a poster image so the video frame is visible before playback.
- Kept the Slytherin crest as a small seal beside the video rather than removing house branding.
- Fixed the Sebastian Goldwyn - Kenta landing signature so it wraps responsively instead of clipping.


## V8 — Crest consistency and cinematic scale
- Replaced the small generic symbol in the lower landing introduction with the supplied full Slytherin crest.
- Enlarged the opening video to a wider 16:9 cinematic presentation with responsive desktop/tablet/mobile sizing.
- Updated the attribution to the explicit label “VIDEO BY JUGGERF4DE”.
- Kept native video controls for play, pause, seek, and volume.
- Preserved the supplied creator credit and all study content.
- Validated JavaScript syntax and local media asset references. Browser screenshot testing was blocked by the execution environment.


## V9 — Guided book journey
- Opening sequence now proceeds: serpent-bound cover → cinematic Slytherin film → welcome letter for new students → OOC/RP rules → handbook home.
- The cinematic film is now the first landing page after the cover; its “Continue” control opens the welcome letter using the page-turn navigation.
- Welcome letter links directly to OOC/RP rules; the rules page ends with a clear entry into the handbook.
- Creator credits animate word by word like ink being written, including after internal page navigation.
- Content pages are constrained to a centered book-sheet width with dark outer gutters and fine side borders.


## V10 — Corrected onboarding and simplified navigation
- Corrected the opening order: serpent-bound book cover → Welcome Letter → one combined House Film & OOC/RP Rules page → main handbook.
- Removed the cinematic video from the post-cover landing step; it now lives only on the dedicated combined page.
- Added `cinematic-rules.html` combining the JUGGERF4DE video and the complete OOC/RP rules content.
- Simplified the top navigation across the site to two destinations only: Handbook and House Film & Rules. Learning chapters remain accessible from the handbook itself.
- Replaced remaining small inline serpent footer emblems with the supplied official Slytherin crest asset.
- Reworked creator attribution so “Sebastian Goldwyn - Kenta” is revealed word by word with a slower ink-writing animation. Animation is reinitialized after internal page navigation.
- Kept the music player outside the page-turning content so internal navigation does not destroy its audio element.
- JavaScript syntax, navigation destinations, and logo replacement coverage checked. Automated browser navigation test was blocked by the local browser environment.


## V11 — Performance and Welcome usability
- Added an in-memory page HTML cache and prefetch for the Welcome Letter during the book-cover opening animation.
- Reduced page-turn transition wait from 1.12s to 0.52s and moved the content swap earlier in the turn.
- Prefetches same-origin HTML pages on link hover/focus for faster follow-on navigation.
- Loads `study-data.js` only on the seven subject lesson pages instead of every page.
- Defers JavaScript execution until HTML parsing is complete.
- Sets background music to `preload="none"` so the 4 MB audio asset is not fetched until playback is requested.
- Reduced sticky-header blur and heavy welcome-paper/footer shadows.
- Added a clear Welcome Letter progress marker and shortened the next-step call to action.
- JavaScript syntax and page-level asset/script loading were checked. Automated browser testing was blocked by the local browser environment.


## V12 — Fix Welcome page requiring refresh
- Fixed SPA navigation replacing only the contents of `<main>` while retaining the previous page's root classes.
- Navigation now replaces the entire `<main>` element with a clone of the destination page's `<main>`, preserving destination classes, IDs, and layout attributes.
- This specifically fixes the Welcome Letter inheriting the cover page's `landing-main opening-transition` layout, which caused the page to look wrong until a manual refresh.
- JavaScript syntax checked successfully.


## V13 — SPA page initialization fix
- Fixed subject pages opened through internal navigation: `study-data.js` is now explicitly loaded on demand because scripts inserted through DOMParser do not execute.
- Lesson notes and the question bank render only after the shared study dataset has loaded.
- Added a small loading indicator while lesson data is fetched.
- If lesson data fails to load, navigation falls back to a normal page request instead of leaving a blank lesson.
- Kept study-data off Welcome, Handbook, and House Film & Rules pages.


## V14 — Remove fragile partial-page navigation
- Replaced the custom fetch/DOMParser page swap with native same-origin document navigation, retaining a short book-page transition.
- This ensures every destination HTML page initializes its own deferred scripts, lesson dataset, CSS, and controls normally; no page depends on a manual refresh or SPA rehydration.
- Back/forward navigation now uses the browser's native history lifecycle.
- Added explicit document-flow visibility/layout rules for regular content pages so they cannot inherit the cover's centered/hidden layout.
- Cover opening now navigates directly to Welcome after the opening animation.


## V15 — Music continuity and clearer lesson navigation
- Music playback state is saved per browser tab before document navigation: playing/paused, current playback position, mute state, and volume.
- On the next page, the player restores the track position and attempts to resume automatically. If browser autoplay policy blocks audio, the player visibly indicates “TAP PLAY TO RESUME”; one click resumes from the saved position. This is a browser security restriction, so uninterrupted autoplay cannot be guaranteed across full document loads.
- Every subject lesson now has a prominent “Back to Class Selection” button and a “Next Lesson” action near the top and bottom of the page.
- Added a consistent lesson sequence across all seven classes.
- Increased Welcome and page continuation button size, contrast, spacing, and hit area.
- Added a return-to-handbook action on the class selection page.
- Ensured creator credit remains present on every page, including the opening cover; existing footer credits are retained.
- JavaScript syntax and all 17 page-level music/credit/navigation elements checked.


## V16 — Persistent soundtrack and reading cue navigation
- Replaced full-document page navigation with a lightweight same-origin content swap that preserves the original `#musicPlayer` and its exact audio element for the entire browsing session. The soundtrack no longer needs autoplay to restart after every internal page click.
- The page header, main reading surface, and footer are replaced from fetched HTML; the audio player is retained and moved to the bottom of the document after each swap.
- Added History API support for browser Back/Forward while retaining the same audio element.
- Lesson data is still loaded on demand when a subject page is opened; lesson rendering runs after the dataset is ready.
- Converted inline rules-search scripts to delegated input handling so the rules filter works after in-page navigation too.
- Added a discreet fixed “SCROLL TO CONTINUE” reading cue on non-cover pages. Clicking it scrolls smoothly to the next relevant section; it hides near the bottom of the page.
- Kept the book page-turn transition and creator-credit word animation.
- JavaScript syntax and all 17 HTML pages' audio elements were checked. Automated browser navigation testing was blocked by the local environment.


## V17 — Explicit audio initialization and side navigation
- Reworked the soundtrack initialization to set a canonical root-relative MP3 URL directly on the persistent audio element, set preload=auto, and bind clear play/pause/mute/error state updates.
- Playback is started directly from a user gesture (pointer/keyboard) and from the music Play button; failed autoplay now expands the player and clearly exposes “CLICK PLAY TO START” instead of silently failing.
- Kept one exact audio element alive during same-origin in-app navigation; internal page changes replace reading content, not the audio node.
- Replaced the bottom “scroll to continue” chip with a fixed, high-contrast right-side vertical navigation rail containing “SEBELUMNYA” (up) and “BERIKUTNYA” (down) controls.
- Side controls scroll to previous/next visible section, stay fixed while reading, and remain accessible on narrow screens.
- Verified app.js syntax and MP3 asset validity with ffprobe (125.57 seconds). Browser automation remains blocked by the local environment, so the deployed site still needs a real browser check.


## V18 — Top/bottom page jump controls
- Corrected the fixed side navigation behavior per requested interaction.
- Up arrow now smoothly jumps to the absolute top of the current page.
- Down arrow now smoothly jumps to the absolute bottom of the current page.
- Labels now explicitly read “KE ATAS” and “KE BAWAH”; no intermediate-section navigation.


## V19 — Cinematic audio ducking and lightweight visual polish
- When the cinematic `<video>` starts playing, the handbook soundtrack pauses only if it was actively playing and was not muted.
- When the video ends, the soundtrack resumes automatically from its previous playback position, provided the user has not muted it.
- If the soundtrack was muted before the video started, it remains muted and is not auto-started after the film.
- If the user mutes the soundtrack during the film, it stays muted after the film.
- If the visitor navigates away while the film is playing, the film is paused and the soundtrack resumes when appropriate.
- Audio/video coordination uses delegated capture listeners, so it also works when the video page is loaded through the in-app page transition.
- Changed the cinematic video to 960×402 H.264/AAC with fast-start MP4 metadata. File size reduced from 8.15 MB to 3.31 MB (~59% smaller) while preserving the 27.2-second duration.
- Changed video preload from metadata to none so the large video file is fetched only when the visitor presses Play.
- Refined film frame, rules cards, and fixed controls with subtle emerald/gold styling; removed backdrop blur from fixed controls to reduce rendering work.
- JavaScript syntax and optimized MP4 metadata were checked. Browser playback testing was blocked by the environment's local browser network restriction.


## V20 — Music intent/resume fix and readable rule cards
- Fixed the underlying race: the previous version inferred whether to resume from `audio.paused` at the instant the video `play` event fired. The first click can trigger the initial soundtrack play promise and the video play event in the same gesture, so the soundtrack may still report paused at that instant and the resume flag was incorrectly left false.
- V20 tracks the visitor's soundtrack intent separately (`serpentsHandbookMusicEnabled`). When the video begins, it pauses the soundtrack and records whether the visitor wants music enabled. When the video ends, it resumes from the existing playback position if music remains enabled and is not muted.
- If the visitor muted from the beginning, the mute preference prevents automatic restart. If the visitor manually pauses the soundtrack while the film plays, the soundtrack remains off after the film.
- Corrected rule-card contrast. The cards use warm parchment backgrounds with dark ink text, instead of pale text on pale cards. Headings, descriptions, numbers, and sanctions now have explicit high-contrast colors.
- Added responsive spacing and text sizing for small screens.
- JavaScript syntax verified with `node --check`. Browser playback automation remains blocked by the environment's local browser network restriction; test on the deployed site after updating.


## V21 — Simplified home page
- Removed the unused “The Study Archive” section from the home page, including the “Study Notes & Summary” and “Question Bank” cards.
- Removed the duplicate “Library & Archives” card from the Student Life section to avoid directing visitors to a redundant area.
- Kept the subject-specific notes, exercises, and answer keys inside each individual subject page.
- Kept the underlying library and question-bank files in the project for safety; they are simply no longer promoted from the home page.
- Renumbered Student Life from Chapter III to Chapter II.


## V22 — Paper chapter separators and end-of-rules popup
- Replaced the full-width “Ready to begin?” block at the bottom of the cinematic/rules page with a centered modal popup.
- The popup appears when the reader reaches the end of the rules page; it can be dismissed with the close button, backdrop click, or Escape. It no longer occupies document space as a large bottom section.
- Added a parchment-inspired chapter separator between Chapter I (Classes & Lessons) and Chapter II (Student Life) on the handbook home page.
- Added the same separator between the cinematic video introduction and the rules section.
- Styled the separator with fine gold paper lines, small ornamental marks, and a subtle “TURN THE PAGE” label; responsive on mobile.
- JavaScript syntax and expected markup placement verified.


## V23 — Interactive welcome letter and book-like page progression
- Removed the separate lower “Your Journey Begins Here” CTA from the welcome page. The welcome letter itself is now the interaction surface.
- Added a visible instruction above the letter: “KLIK SURAT UNTUK MELANJUTKAN”.
- Clicking or keyboard-activating the letter triggers an ink-reveal animation and a subtle page-lift, then automatically turns to `cinematic-rules.html` using the existing book page-turn transition.
- Added parchment separators between each OOC/rules chapter and before the server information, in addition to the existing video-to-rules separator and the home page chapter divider.
- Fixed the “Ready to begin?” popup initialization so it is set up on initial load and after SPA page navigation; it no longer depends on a subject-study page being open.
- Kept the bottom-of-rules content as a centered popup rather than a full-width bottom section.
- Verified JavaScript syntax and key markup: welcome letter trigger, removal of lower welcome CTA, modal setup, and all eight rule chapters with page separators.


## V24 — Hybrid Realistic + Lightweight
Design direction: realistic book-cover and chapter-turn moments, with fast, restrained reading pages.

### Experience updates
- Reworked the page-turn overlay into a single 3D parchment leaf with a visible spine, paper grain, inner shadow, and a measured 760ms turn.
- Added a subtle content-arrival transition to the incoming reading page. The reading content itself remains static and crisp.
- Added intent-based prefetching on pointer hover and keyboard focus. Navigation now consumes the same cached HTML request, reducing perceived delay between pages.
- Added reduced-motion handling for page turns and content transitions.
- Refined paper surfaces, card hover/focus feedback, chapter dividers, and the right-side reading rail without introducing large animation libraries or external dependencies.
- Removed backdrop blur from the reading rail to reduce unnecessary compositing work.
- Background music now also resumes if a visitor manually pauses the house film, provided the visitor has not muted/disabled the soundtrack. Existing end-of-video resume behavior remains.
- Kept video lazy-loaded (`preload="none"`) and retained its poster image for a lighter initial page load.

### Verification
- `node --check app.js` passed.
- Checked local `.html` links across the project; no missing local page targets found.
- Verified SPA cache/prefetch hooks, page-arrival animation, welcome-letter interaction, chapter divider, and video soundtrack resume listeners.
- Browser/device testing is still required after deployment for actual playback, responsiveness, and animation feel.


## V33 — Classic Handbook Reading Flow + Visible Continue Actions

### Design decision
Restored the V24 classic handbook baseline. No magazine/flipbook rebuild is included.

### Welcome letter
- Replaced the small, easy-to-miss "KLIK SURAT UNTUK MELANJUTKAN" line with a large, high-contrast, animated button.
- The CTA explicitly says to open the welcome letter; clicking either the CTA or letter starts the same page-turn animation and opens the next section.
- The letter remains keyboard-accessible.

### House introduction and video sequence
- Added a dedicated Slytherin introduction section before the film.
- Explains ambition, ingenuity, determination, and responsibility in Indonesian.
- Placed the JUGGERF4DE cinematic video in its own distinct section, with a larger 16:9 player.
- Added visible next-section links between introduction → film → rules.
- Kept the rules in their existing content structure after the film, separated with chapter dividers.

### Replacing the unreliable automatic popup
- Removed the scroll/IntersectionObserver auto-trigger, which was unreliable on SPA page changes and dynamic page heights.
- Added a visible "Ready to Begin?" panel at the end of the rules.
- Its large "OPEN THE NEXT PAGE" button opens the popup immediately on click.
- Popup close button, backdrop click, and Escape remain supported.
- This is intentionally user-triggered instead of unexpectedly interrupting reading.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no parse errors.
- All HTML pages checked for duplicate IDs and missing local asset references.
- Browser-level click/video testing is still required after deployment; no live production interaction is claimed.


## V34 — Separate House Film and Rules Pages

### Main correction
The V33 end-of-rules popup was removed completely. The previous screenshot showed the page darkened without a visible dialog, so this flow no longer relies on a modal, overlay, or click-triggered popup.

### New navigation flow
1. Welcome letter → House introduction / film page.
2. Slytherin introduction → House film (same page, separate readable section).
3. A large "NEXT CHAPTER — READ THE HOUSE RULES" link opens `ooc-rules.html` as a genuinely separate page.
4. Rules page offers "BACK TO HOUSE FILM" and "ENTER THE HANDBOOK" actions.
5. Header navigation exposes "House Film" and "House Rules" separately.

### Technical changes
- Removed the popup markup and its JavaScript setup function from the page flow.
- Removed unused popup CSS.
- Kept existing 34 community rules and the existing video asset/source.
- Added clear chapter navigation panels styled to match the dark green / parchment / antique-gold design.
- Existing site-wide music player and creator credit are retained.

### Validation
- JavaScript syntax checks pass.
- CSS parses without errors.
- HTML checked for duplicate IDs and missing local asset references.
- Page flow and destination links verified in source.
- Browser interaction and deployed hosting behavior still need a live test after deployment.


## V35 — Visible next page after the video
- Removed the misleading in-page `#rules-start` link that had no matching target.
- The video chapter now ends with one clear, prominent `NEXT PAGE · CHAPTER III — OOC & ROLEPLAY RULES` button.
- The button opens `ooc-rules.html` as a separate page.
- The rules page retains its `BACK TO HOUSE FILM` navigation.
