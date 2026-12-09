# Portfolio — Nguyễn Phúc Tần (Frontend Developer)

Personal portfolio site, live at https://ptan2505.github.io/porfolio/. **Read `HANDOFF.md` (history, decisions, open backlog, pending questions) and `DESIGN.md` (design system) before changing anything.**

## Stack & commands
- Vite 8 + React 19 (JavaScript, no TypeScript), Tailwind CSS v4 (CSS-first config in `src/index.css`), React Router 7 (data router, lazy routes), Motion (`motion/react`), GSAP (via React Bits `SplitText`).
- shadcn CLI is set up with the **React Bits registry**: `npx shadcn@latest add @react-bits/<Name>-JS-TW` (files land in `src/components/<Name>.jsx`; retry once if the registry errors).
- `npm run dev` (http://localhost:5173, not running by default) · `npm run build` · `npm run lint` (oxlint) · `npx vite preview` serves the production build at `/porfolio/`.
- **Deploy:** every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`. Production base path is `/porfolio/` (`vite.config.js`); dev stays at `/`. Reference files in `public/` through `asset()` from `src/lib/asset.js`, never as hard-coded `/…` strings. `404.html` is a copy of `index.html` so deep links work.
- Path alias `@/` → `src/`. `cn()` comes from the `cn` package (clsx + tailwind-merge).
- **Git:** `git@github.com:PTan2505/porfolio.git` (**public**), branch `main`. Work on a branch, open a PR with `gh`, merge with `--merge --delete-branch`. The local repo pins the owner's **personal** SSH key via `core.sshCommand` (`~/.ssh/id_ed25519`, `IdentitiesOnly=yes`) so the FPT key is never used — don't change it. `gh` is logged in as `PTan2505`.

## Layout
- `src/data/site.js`, `src/data/projects.js` — **all content** (from the owner's CV). Edit copy here, not in components. Items with `placeholder: true` are TODOs.
- `src/components/sections/*` — home sections; `src/pages/*` — routes (`/`, `/work`, `/work/:slug`, `/about`, 404).
- `src/components/common/*` — shared UI (SectionHeading, ProjectCard, ProjectCover, ContactForm, SocialPills, Reveal).
- `src/components/{TechText,GridScan,SpecularButton,SplitText,LogoLoop,ClickSpark,ScrollVelocity}.jsx` — React Bits components. **TechText, GridScan and SpecularButton are locally modified** (see HANDOFF.md) — don't blindly re-add them from the registry.
- `src/lib/` — `asset.js` (base path), `scroll.js` (native anchor scroll), `contact.js` (**stub — sends nothing**), `figmaCapture.js` (dev-only Figma capture mode), `usePageTitle.js`.
- `src/assets/fonts/` — Apexor, Astravolt (+ unused Brace) with licence notes. `scripts/photo/build-hero-cutout.swift` rebuilds the hero photo.

## Owner preferences (hard rules)
- **Monochrome only** — black & white, no accent colours. Theme is **inverted**: black canvas, white ink. No dark/light toggle.
- Use **semantic tokens** (`ink`, `paper`, `night`, …) — never raw `black/…`/`white/…` utilities in components.
- **No inline custom values for things the owner tunes** (sizes etc.): add a token in `src/index.css` and use its class (e.g. `text-subheading`). Don't solve "same style" requests with shared JS className constants — the owner rejected that.
- **Use React Bits components directly** (e.g. `<SpecularButton as={Link} to=… size="md">`), not wrapped in custom components. No Magnet / cursor-following buttons.
- Follow the reference layout (owner-supplied screenshots: hero with giant name + cut-out portrait, centred section titles with giant ghost words, Service accordion, contrasting Experience list, "Have a project in mind?" CTA).
- Motion level: **expressive**, but **scrolling must stay native** (Lenis was removed because it felt delayed — don't add smooth-scroll libraries).
- Hero photo: **keep the owner's own background removal** (`public/no_background.png`). Do not re-segment it with Vision/rembg/AI — a previous attempt was rejected. Only upgrade quality.
- Fonts: Apexor = hero name + ghost words; Astravolt = section titles + hero role; Manrope = everything else. New fonts come from the owner as files.
- Don't invent CV facts. Missing info stays as visible `TODO` placeholders (until the owner decides otherwise — see the backlog).
- When an instruction is ambiguous ("revert", "back to previous"), **ask with concrete options** before acting.
- Do numeric calculations (sizes, crops, ratios, contrast) with a script (Python), not by hand.

## Verifying UI
- Use the in-app browser at `http://localhost:5173` (start `npm run dev` first). The pane is often **hidden**, which throttles or fully pauses `requestAnimationFrame`: screenshots lag, canvas intros (TechText, GridScan) and scroll-reveals may not render. Prefer `javascript_exec` measurements (bounding rects, computed styles, canvas pixel reads); keep scripts under ~40 s.
- Check 1440×900 and 375×812, and that `document.documentElement.scrollWidth === innerWidth` (no horizontal scroll).
- Before deploying, verify the production build with `npx vite preview` at `/porfolio/`.

## Tools that need a sign-in per account
- Figma MCP connector (for `generate_figma_design` / `use_figma`; the export workflow is in HANDOFF.md).
- `gh` CLI (currently `PTan2505`).
