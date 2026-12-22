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


## V25 — Interaction Bugfix & Source Audit

### Critical interaction fix
- Removed a duplicate delegated `document.click` handler from `app.js`.
- The previous duplicate handler toggled the mobile/desktop menu a second time, making the menu appear to immediately close.
- The duplicate handler also advanced/rewound study pagination a second time, causing Next/Previous to skip an extra page.
- The primary delegated click handler remains responsible for menu, study pagination, internal SPA navigation, reading rail, and cover actions.

### Source checks
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- Stylesheet parser: no top-level CSS parse errors.
- All 17 HTML files checked for duplicate element IDs: none found.
- All local HTML, script, stylesheet, image, and CSS URL references checked: no missing local targets found.
- Verified one delegated menu handler and one delegated study-pagination handler remain.

### Testing limitation
The live Vercel deployment was inspected for page structure and routes. The web text inspection does not execute the site's browser JavaScript. A full browser runtime test against the live deployment and browser console inspection could not be completed in this environment. Deploy this V25 build and verify menu, study pagination, SPA page turns, and audio/video behavior in a real browser.


## V26 — Modal Visibility & Real Page-Turn Fix

### Popup
- Fixed the root visibility conflict: `.journey-modal { display:grid }` overrode the browser's default `[hidden]` behavior, leaving a dark backdrop visible while the dialog itself remained hidden.
- Added a global `[hidden] { display:none !important }` rule and an explicit modal hidden-state rule.
- Reinitialized the modal observer only after the incoming SPA page is inserted.
- Added an immediate sentinel position check and an initial fallback scroll check so short pages or already-visible sentinels do not wait for a manual refresh/scroll event.

### Book-like page transitions
- The old page now remains visible while the leaf begins turning.
- The reading surface swaps at the midpoint of the 3D leaf animation, rather than before the animation begins.
- The leaf turn runs for approximately 820ms, with a parchment spread, spine, inner shadows, and a lighter overlay so the page underneath remains visible.
- Reduced-motion preferences remain respected.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- Stylesheet parser: no CSS parse errors.
- All 17 HTML pages checked: no duplicate IDs and no missing local references found.
- Live Vercel browser execution could not be verified from this environment; deploy and test popup timing and page turns in the actual browser.


## V27 — Reliable End-of-Page Popup + Route Flipbook Controls

### Popup reliability
- Replaced the IntersectionObserver-only trigger with a deterministic end-of-page check based on document scroll position.
- Retained IntersectionObserver as a secondary signal, not the only trigger.
- Re-checks after DOM insertion, layout, font/media sizing, scroll, resize, and touch interactions.
- Explicitly toggles the modal `hidden` attribute and removes the `hidden` state only when the dialog opens.
- Prevents clicks inside the popup/backdrop from also triggering a book-page turn.

### Flipbook navigation
- Added a defined sequence of separate HTML leaves covering the cover, welcome, house film/rules, handbook, lessons, study archive, and library.
- Added persistent previous/next page controls and a visible page counter.
- Clicking the left or right half of the reading surface turns to the previous/next HTML leaf, excluding interactive controls, links, forms, video/audio, and the popup.
- Added horizontal swipe and keyboard ArrowLeft/ArrowRight navigation.
- Kept the existing 3D page-turn overlay and swaps the incoming document at the middle of the leaf rotation.
- Prevents a swipe from also firing a second click-based page turn.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no parse errors.
- All 17 HTML documents: no duplicate IDs or missing local references.
- A local Playwright browser smoke test was attempted but the runtime blocked navigation to both local HTTP and file URLs (`ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore the modal and flipbook interactions still require a real-browser check after deployment.

### Scope note
- V27 treats each existing HTML document as a separate book leaf. Long lesson documents still scroll vertically inside their own page; converting every lesson subsection and question-bank state into individual two-page magazine spreads is a larger content-layout migration and is not silently claimed as completed here.


## V28 — Full Digital Magazine Rebuild

### Experience architecture
- Kept `index.html` and its Slytherin serpent/book opening untouched.
- Rebuilt all inner HTML routes into a two-page magazine spread with a visible center gutter, parchment paper texture, page folios, book edge, and physical page proportions.
- Each major content section on a route becomes an individual paper leaf. Existing content nodes are moved rather than cloned, preserving form controls, study-bank interactions, video, anchors, and delegated events.
- Clicking the left or right paper turns backward or forward. Horizontal touch swipes and ArrowLeft/ArrowRight keyboard navigation are supported.
- A route selected from the CONTENTS menu uses a page-turn overlay and opens the selected chapter as a new magazine spread.
- The mobile layout switches to one-page reading with page-by-page controls.
- The old popup/modal mechanism is retired. Chapter navigation and page turning replace it; no end-of-page popup is needed.
- Legacy V27 route-as-book controls and gestures are no longer invoked to avoid duplicate navigation.

### Navigation
- CONTENTS menu now lists the welcome letter, film/rules, handbook, house, all seven lessons, student guide, question bank, and library.
- Each selected chapter loads through the existing same-origin SPA navigation and is rendered as a magazine spread.
- Existing landing cover and serpent-opening sequence remain the entry experience.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no parse errors.
- All 17 HTML files: no duplicate IDs and no missing local references.
- Live browser interaction could not be verified in this runtime because browser navigation is blocked by the environment. Deploy and test desktop + mobile in the actual browser.

### Scope note
- This is a genuine two-page spread shell. Existing major sections become individual leaves; particularly long individual sections can still scroll within their paper leaf. Further editorial pagination of long lesson notes and question-bank content can be added in a later content-layout pass without changing this magazine architecture.


## V29 — Interactive Magazine / Realistic Page Curl Reader

### Reading experience
- Preserved the original Slytherin cover/opening route (`index.html`) and the existing assets/content.
- Replaced the previous two-card/stacked-page illusion with a full-width two-page spread: continuous content surface across the left and right pages, visible center binding, parchment texture, and edge depth.
- Every major content section becomes its own magazine spread. This uses the full spread width instead of squeezing content into a narrow half-page column.
- Replaced click-to-flip behavior with corner drag: drag the outer top/bottom corner of a page inward to pull the sheet; releasing past the threshold completes the turn, otherwise it returns.
- The curl uses a printed-page clone, perspective rotation, paper-back shading, directional light, and moving fold shadow.
- Previous/next toolbar controls remain available as accessible alternatives to drag.
- The CONTENTS navigation still opens each chapter through the existing SPA route transition, now with a full-sheet turn overlay.

### Modern reader tools
- Zoom in / zoom out buttons.
- Fit-to-page reset.
- Double-click toggles zoom.
- Fullscreen reader mode.
- Escape resets zoom.
- Arrow keys and touch swipe remain supported.
- Mobile layout switches to one-page mode.

### Popup and navigation
- Retired the old unreliable end-of-page popup mechanism.
- Chapter selection is available from the CONTENTS menu.
- No external flipbook library is required; the interaction is implemented in the project's own JavaScript and CSS.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no parse errors.
- All 17 HTML files: no duplicate IDs and no missing local asset references.
- Browser interaction still requires final testing after deployment; the browser sandbox previously blocked local navigation, so I do not claim live mouse-drag verification here.

### Scope note
- Major top-level sections are full-width magazine spreads. Very long content within one section may still scroll inside that spread; automatic editorial pagination of every long note/question list is a separate content pagination pass.


## V30 — Blank Spread / Editorial Pagination Fix

### Root cause of the V29 screenshot
- `buildMagazineContents()` treated every direct child of `<main>` as a separate magazine page.
- On `cinematic-rules.html`, the second direct child was only a decorative `paper-chapter-divider` containing the words "TURN THE PAGE".
- This created a mostly empty spread counted as page 02, exactly matching the uploaded screenshot. The actual rules content was grouped into one oversized page afterward.
- The page counter was therefore technically working, but the content-to-page mapping was wrong.

### Fixes
- Decorative chapter dividers are no longer promoted to standalone pages.
- The rules introduction and search tools now receive meaningful pages.
- Each of the eight semantic rules groups becomes its own page.
- The server information note gets its own final page.
- Search now scans rule cards across all magazine page objects, including detached pages, and navigates to the first matching page.
- Rules cards and search tools use parchment-compatible colors and spacing.
- Existing cinematic video, search field, and rule data are preserved by moving original DOM nodes rather than cloning interactive content.

### Expected cinematic-rules reading order
1. House film / JUGGERF4DE credit
2. OOC & Roleplay Rules introduction
3. Rule search index
4. Etika Komunitas
5. Roleplay
6. Roleplay Terlarang
7. Kehidupan Sekolah
8. Konsekuensi
9. Pertarungan
10. Bermain Jujur
11. Penegakan Aturan
12. About the Server

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no parse errors.
- All 17 HTML pages: no duplicate IDs and no missing local references.
- Browser-level testing is still required after deployment; this runtime cannot verify the deployed site's pointer and video interactions.

## V31 — Rebuilt Magazine Pagination (True Left/Right Leaves)

### Design correction
V30 still placed a single full-width content container over the two decorative paper halves. That preserved the old website's wide layout and caused content to cross the center fold or clip at the outer edge. V31 changes the underlying page model rather than styling the old one further.

### New magazine architecture
- Every content unit is now a physical leaf, not a full-spread website section.
- Desktop renders two independent paper leaves side-by-side, each with its own parchment surface, scroll boundary, and folio number.
- Mobile renders one leaf at a time and advances one page per turn.
- The spread counter reports the actual leaf range (for example, 03–04 / 18).
- Page-turn and drag-curl interactions operate on the visible leaf at the outside corner.
- The cover remains the original Slytherin serpent book opening; after opening, all routes mount inside the same magazine reader.
- Contents navigation and internal HTML routes continue through the animated sheet transition rather than a conventional page reload when SPA navigation is available.

### Content rebuilt for editorial pages
- Legacy decorative `TURN THE PAGE` separators are discarded, not rendered as content.
- The OOC / roleplay rule chapter is split into individual editorial leaves with two readable rule cards per page, including the original search index and server note.
- Subject and archive card grids with more than four items are divided into smaller page-sized groups.
- Lesson data is rendered into its mount point before the magazine pagination step, preventing the study archive from being detached before its dynamic content is created.
- Original DOM nodes are moved instead of cloned for interactive content such as video, links, and rule cards.
- Every route (welcome, film/rules, handbook, subjects, individual lessons, guide, question bank, and library) uses the same reader shell.

### Responsive behavior
- Desktop: two visible pages per spread.
- Narrow screens: one visible page per spread; no skipping every other page.
- Zoom and fullscreen controls remain available.

### Validation
- `node --check app.js`: passed.
- `node --check study-data.js`: passed.
- CSS parser: no syntax errors.
- All 17 HTML files checked for duplicate IDs and broken local asset references.
- Browser automation is not installed in this runtime, so actual deployed mouse-curl, audio, and video behavior must still be checked after publishing.
