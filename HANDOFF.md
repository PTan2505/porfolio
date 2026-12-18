# Handoff — state as of 2026-10-26

Built across one long Claude Code session (desktop app, local). This file is the memory of that conversation for a new session or account. Read it with `CLAUDE.md` (rules) and `DESIGN.md` (design system). Nothing here is aspirational — it describes what exists.

## Where things stand
- **Live site:** https://ptan2505.github.io/porfolio/ (GitHub Pages, auto-deploys on every push to `main`).
- **Repo:** https://github.com/PTan2505/porfolio — **public** (made public so Pages works on the free plan). `main` is the only branch; PR #1 (fonts, buttons, Figma capture mode) and PR #2 (Pages deploy) are merged.
- **Figma:** https://www.figma.com/design/rv1QSPxqMWpsQziuO7TssZ — **outdated** (captured before the Astravolt/centred titles and SpecularButton changes). See "Figma export".
- **Latest review:** Impeccable audit 13/20 and critique 21/32, both "Acceptable". Prioritised backlog below. Snapshot: `.impeccable/critique/2026-10-25T16-57-13Z__src-pages-home-jsx.md` (not committed).
- Dev server is **not** running by default: `npm run dev` → http://localhost:5173.

## What was asked
"Build me a portfolio website, my role is frontend developer", inspired by the owner's reference screenshots (a UI/UX designer portfolio: giant name + cut-out portrait hero, `/SELECTED WORK` grid with ghost words, Service accordion, dark Experience list, "Have a project in mind?" CTA) but in the owner's colours, using React Bits components. Content comes from the CV `/Users/phuctan/Documents/CV-Frontend-Nguyễn Phúc Tần.pdf` (copied to `public/cv/Nguyen-Phuc-Tan-CV.pdf`).

## Decisions, in the order they were made
1. **Palette:** black & white only, no accents, no theme toggle. Later **inverted** to black canvas / white ink (done by swapping tokens only).
2. **Content:** all CV projects + **The Pulse API** (owner's current job, not in CV — details unknown). About, tech stack, education, English level. Public contact: email, GitHub, phone, **city only** on the page. Socials: GitHub + Email + Download CV. "Available for new project" badge removed.
3. **Pages:** Home, `/work`, `/work/:slug`, `/about`, 404.
4. **Scroll:** native. Lenis was added then removed ("seems delayed").
5. **Hero name:** React Bits TechText. Owner previewed 5 intros (assemble, typewriter, metrics, curtain rise, focus pull) and chose **metrics**; reveal **letter** (not area); "PHUC" made **solid** (was outlined). Letters can be dragged anywhere in the hero (`layoutRef`). Font: **Apexor**.
6. **Hero photo:** chest-up crop, enlarged twice. A full re-cut with Apple Vision was **rejected** ("still mistakes") — the owner's own `no_background.png` mask is kept and only upgraded in resolution (see pipeline). Removing the photo and centring the name was tried, then **reverted** at the owner's request.
7. **Section titles:** slash prefix removed; **centred**; font Brace → replaced by **Astravolt** (TTF primary, OTF fallback); **bold** (synthetic); **+10 px** (now 46–82 px). Ghost words behind titles use **Apexor** and auto-fit the content width.
8. **Hero role "Frontend Developer":** Astravolt, **normal case** (an `uppercase` added for caps-only Brace was removed).
9. **Sub-heading size:** hero role and Service item titles share one token, `--text-subheading` = **32 px**. The owner explicitly rejected a shared JS className constant ("no, undo it") and asked for **no inline custom values** → it is a CSS token used as `text-subheading`.
10. **Buttons:** custom `PillButton` was replaced by React Bits **SpecularButton (Glass preset)**, then the owner asked to **use the React Bits component directly — no wrapper** → `PillButton.jsx` deleted. **Magnet** (buttons following the cursor) **removed** and its file deleted. The ↗ arrow icon was put back as button content.
11. **Deploy:** GitHub Pages; repo made public; owner chose to **publish the CV as is** (it contains street address + phone).
12. **PIVOT project (2026-12-09):** the owner's open-source PIVOT (github.com/PTan2505/pivot, npm `pivot-studio`) added as a Personal project, second on the grid (home shows it in place of the Pulse TODO card). Facts come from the PIVOT repo (first commit 2026-10-27, MIT, npm 2026-11-18, v0.6–v0.8). Its image is the owner's own Library screenshot `public/images/pivot-library.webp`, shown **grayscale, colour + 105% zoom on hover** (owner's choice, 2026-12-09). Work count and "Shipped projects" stat → 06. The CV is a Canva design: paste-ready text was given to the owner; `public/cv/` still holds the old PDF until they export a new one.
13. **The Pulse API job (2026-12-18):** Experience row filled as *Fresher Frontend Developer, Oct 2026 – Now*. The owner asked for 11/2025; the earliest company-account commit (fe@thepulseapi.com) is 2026-10-12, so Oct 2026 was used and the earlier date was declined. The TODO `pulse-api` card was replaced by two Real Project cards built from the owner's git history: **PULSE** (`pulse-platform`, thepulseapi.com marketing site + merchant portal) and **ODIN by Viliha** (`odin`, console + viliha.com, from Nov 2026). Internal code names (Rainbow), service names, Jira/requirement IDs, GitLab hosts, teammates and unreleased features are deliberately left out. Screenshots `public/images/pulse-home.webp` (English, /en) and `odin-home.webp` were taken with Playwright at 1440×900 @2x. Work count and "Shipped projects" → 07.

## Owner working style (learned)
- Prefers **React Bits components used as-is**; dislikes custom wrappers around them.
- Wants **tokens, not inline arbitrary values** (`text-[…]`) for things they tune.
- Gives short instructions; when one is ambiguous (e.g. "back to previous", "revert the pillbutton that contain icon"), **ask with concrete options** before acting — guessing wrong caused undo rounds.
- Likes to see results verified in the browser; reports measurements well.
- Merges via PR (`gh pr create` → `gh pr merge --merge --delete-branch`), commits as `Phuc Tan` with the personal SSH key.

## Changes to vendored React Bits components (do not re-add from the registry blindly)
- `TechText.jsx` — `outlineChars` / `outlineWidth` props (outline the first N chars; unused now). `layoutRef` prop: canvas covers its container while the word is laid out inside the referenced element's rect (draggable letters without clipping); band rect is in the layout key and observed by ResizeObserver.
- `GridScan.jsx` — fresh canvas per mount. Its cleanup calls `loseContext()`; React StrictMode re-ran effects on the same node and got a dead WebGL context (blank in dev).
- `SpecularButton.jsx` — `as` prop (render as `Link` / `"a"`; `type`/`disabled` only on real buttons) + the same fresh-canvas fix.
- SplitText, LogoLoop, ClickSpark, ScrollVelocity are unmodified registry copies. Magnet was removed.

## Fonts (`src/assets/fonts/`, all owner-supplied from ifonts.xyz)
| Font | Used for | Files | Licence note |
|---|---|---|---|
| Apexor | hero name (TechText canvas), ghost words | `apexor.otf`, `apexor-LICENSE.txt` | Demo for Personal Use |
| Astravolt | section titles, hero role | `astravolt.ttf` (primary), `astravolt.otf` | Demo for Personal Use (`iFonts-License.txt` — Brace's note was overwritten) |
| Brace | **unused** (replaced) | `brace.otf` | Demo for Personal Use |

Manrope Variable (body/everything else) and Geist Variable (mono counts) come from `@fontsource-variable/*`. Apexor and Astravolt are single-weight; Astravolt bold is browser-synthesised. Neither is installed on the Mac, so **Figma cannot use them** (the owner has Verox installed locally; it is unrelated).

## Hero photo pipeline
- Owner's cut-out: `public/no_background.png` (1896×2400) — an exact scale of the original (0 px offset, 0.56/255 mean RGB error).
- Best original: `~/Library/Application Support/ZaloData/media/278784449969956132/ZaloDownloads/resource/2167207341574125033/Cache/1790927605843_278784449969956132_2167207341574125033_o` (JPEG 2022×2560, least compressed). Same image at `~/Pictures/1790927605843_…jpg` and `public/1790927605843_…jpg`.
- `scripts/photo/build-hero-cutout.swift`: scales the owner's alpha to 2022×2560, applies it to the original's pixels, light unsharp mask (r 1.4, 0.3), crops x=192 y=387 w=1638 h=1618, writes `public/images/me-cutout.png` + `.avif` (q 0.8, ~120 KB). Reproduces the installed PNG byte-for-byte.
  ```
  swiftc -O scripts/photo/build-hero-cutout.swift -o /tmp/build-hero-cutout
  /tmp/build-hero-cutout "<original.jpg>" public/no_background.png public/images
  ```
- `public/images/me.jpg` (1105×1400) is the uncut photo used for avatars and the About page.

## Deployment (GitHub Pages)
- `.github/workflows/deploy.yml`: Node 22, `npm ci && npm run build`, `actions/upload-pages-artifact` → `actions/deploy-pages`, on push to `main` (+ manual run). Pages source = "GitHub Actions".
- `vite.config.js`: `base` is `/porfolio/` for `build` and `vite preview`, `/` for the dev server. A small plugin copies `dist/index.html` → `dist/404.html` so deep links (`/porfolio/work/lowca`) load the SPA — they return HTTP 404 status but render correctly (SEO caveat for sub-pages).
- Router `basename` = `import.meta.env.BASE_URL`; public files go through `asset()` (`src/lib/asset.js`).
- Verified live: home, fonts, AVIF photo, CV PDF, favicon, deep link.

## Figma export
- File: **Portfolio — Phuc Tan** (`rv1QSPxqMWpsQziuO7TssZ`) in the owner's team "Tần Nguyễn's team" (`team::1359926172070545805`, starter plan), Figma account `PTan`. Page "Portfolio — Desktop" with frames `Desktop / Home`, `/ Work`, `/ Project — Lowca`, `/ About`, `/ 404` (1800 px wide = the browser window width at capture).
- Captured with the Figma MCP `generate_figma_design` (requires the Figma connector to be signed in — a new account must authorise it again via `/mcp`).
- Code support: **dev-only capture mode** — `src/lib/figmaCapture.js` (`isFigmaCapture`, true for `#figmacapture=…` URLs in dev) loads Figma's capture script in `main.jsx`; `index.css` `html.figma-capture` rules force scroll-reveal content and LogoLoop items visible and hide hover-only underlines; the hero TechText sweep is off. Not in production builds.
- Capture tips: open each capture URL **in a foreground browser tab, one at a time** (background tabs never finish), with `&figmadelay=6000` so the name intro completes.
- Post-capture fixes that had to be done in Figma (needed again after any re-capture): remap fonts `Manrope Variable`→`Manrope`, `Geist Variable`→`Geist` (styles `Extra Bold`→`ExtraBold`, `Semi Bold`→`SemiBold`); add 1.5 px strokes to text whose letters have empty fills (footer "PHUC", 404 "4"s — Figma ignores `-webkit-text-stroke`); move the active filter pill behind its "All" label; set the `↔` glyph to Inter.
- **Stale:** frames still show Manrope `/TITLE` headings, `PillButton`s and the old hero role. Re-capture to update.

## Review backlog (Impeccable audit + critique, 2026-10-25)
Priority order; suggested Impeccable command in brackets.
1. **[P0] Contact form claims success but sends nothing on the live site** — `src/lib/contact.js` is a stub (resolves after 900 ms). Wire Web3Forms/Formspree/EmailJS, or fall back to `mailto:` with honest copy. [harden]
2. **[P1] TODO placeholders in prime positions** — Pulse API card + detail page, Experience row 1 (current job), all Testimonials, About certifications/writing. Hide `placeholder: true` items in production; drop Testimonials until a real quote exists. [distill, clarify]
3. **[P1] No proof of craft** — every project cover is a generated wireframe. Capture real Lowca web/mobile screens (repos at `~/Projects/hcm-digitalized-street-food-fe-web` and `-fe-mobile`), lead with Lowca, annotate real numbers. [shape, bolder]
4. **[P1] Form contrast fails WCAG** — placeholders `ink/35` = 2.99:1, input borders `ink/10` = 1.28:1; error border = focus border. [polish]
5. **[P2] Audience/length** — "Service" pitches freelance while the CV reads job-hunting; 9 sections (~12 mobile screens); stack repeated 3–4×. Move Experience after Work, merge Service with stack, drop one marquee. [distill, layout]
6. **[P2] Consistency** — name in 3 treatments (hero Apexor, footer Manrope + outlined PHUC, About Manrope); Contact headline not Astravolt; ↗ means "expand" on Service rows; three CTA labels for one destination. [typeset, polish]
7. **[P2] A11y details** — Experience rows dim siblings to 1.79:1 on hover *and focus*; filter buttons use `role="tab"` without tabpanels (use `aria-pressed`); `/work` heading skips h1→h3. [harden]
8. **[P2] Performance** — ~260 KB gzipped JS on first load (GSAP + Motion), 6 WebGL contexts on home, 183 KB photo for a 32 px avatar. [optimize]
9. **[P3]** Blanket 0.01 ms reduced-motion rule; unused source photos deployed from `public/`; em-dash-heavy copy; mobile hero name small with an empty band; nav "Work [05]" vs 4 shown.

The owner had not yet chosen which of these to tackle when the session ended.

## Pending questions (asked, never answered)
- Footer still shows "PHUC" outlined while the hero is solid — make it solid / Apexor?
- Ghost words get tiny on phones (≈27–57 px, smaller than the titles) — hide below a size, or let them crop?
- Dragged hero letters pass **behind** the portrait — raise them above while dragging?
- After the critique: which area first (contact form, TODO content, real project imagery, structure)?

## Known caveats
- **Public repo + public site expose:** the CV (street address + phone — owner's choice), the demo-licence font files (redistribution may not be allowed — check or buy licences), and two unlinked source photos in `public/` (`no_background.png`, original JPG).
- `brace.otf` is committed but unused. `src/assets/{hero.png,react.svg,vite.svg}` and `src/components/ui/button.jsx` are unused template leftovers.
- Remaining lint warnings are only in vendored files (ClickSpark, GridScan, LogoLoop, SpecularButton, shadcn `ui/button.jsx`).
- The Apexor zip that was in `public/` was moved to the macOS Trash.
- `.impeccable/` (critique snapshot) is local and uncommitted.
- Early in the session the original full-res JPG in `public/` was accidentally deleted; it was restored from `~/Pictures` (2022×2560).
