# Design system

Inspired by owner-supplied reference screenshots (a UI/UX designer portfolio), recoloured to the owner's palette: **pure monochrome, inverted** (black canvas, white ink).

## Colour tokens (`src/index.css`, `:root`)
| Token | Value | Use |
|---|---|---|
| `--ink` | `#f5f5f5` | primary text, solid buttons (`bg-ink text-paper`) |
| `--ink-soft` | `#a3a3a3` | secondary text |
| `--paper` | `#0a0a0a` | page background, text on solid buttons |
| `--paper-dim` | `#141414` | alternate section surface (Tech stack, Service, Contact) |
| `--night` | `#ededed` | **contrast surface** — Experience section, footer, open Service card (light on a dark page) |
| `--night-line` | `rgb(0 0 0 / .12)` | dividers on `night` |
| `--night-muted` | `#5c5c5c` | secondary text on `night` |

Tailwind names: `text-ink`, `bg-paper`, `bg-night`, `border-ink/10`, `text-paper/80`, etc. Alpha variants of tokens (`ink/10`) are how hairlines/rings are drawn. `color-scheme: dark`; `theme-color` `#0a0a0a`.
To re-theme, change only these variables (the swap from light→dark was done this way).

## Typography
Three typefaces, each with one job:

| Font | Token / class | Used for |
|---|---|---|
| **Apexor** (display, very wide, single weight) | `--font-hero` / `font-hero` | hero name (TechText canvas, via its `fontFamily` prop), ghost words behind section titles |
| **Astravolt** (rounded techno display, single weight) | `--font-title` / `font-title` | section titles, hero role "Frontend Developer" |
| **Manrope Variable** | `--font-sans`, `--font-heading` | everything else: body, nav, cards, Service rows, Contact headline, footer name, About h1 |

Geist Variable is `--font-mono` (counts like `[05]`, list numbers). Both display fonts load via `@font-face` in index.css from `src/assets/fonts/` (Astravolt: `.ttf` primary, `.otf` fallback).

- Hero name: **Apexor**, uppercase, `letterSpacing 0.02`; falls back to Manrope. Because it is so wide, the width-fit makes the name ~105 px tall at 1440 px (Manrope was ~187 px).
- Section headings: `TITLE` (no slash prefix) in **Astravolt** (Stylin Studio, single weight 400, rounded techno display with real lowercase; `font-title` token, falls back to Manrope), `clamp(2.875rem,calc(6vw+10px),5.125rem)` (46–82 px), **bold** (browser-synthesised — Astravolt ships Regular only), uppercase, normal tracking, animated by SplitText (chars, mask). "SELECTED WORK" may wrap at 375 px.
- Ghost words behind headings: **Apexor** (`font-hero` token), uppercase, tracking 0.04em, gradient-filled (`ghost-title` on paper, `ghost-title-dark` on night). Auto-fit to the heading width via `useFitWidth` in `SectionHeading.jsx`: never larger than the original `clamp(4.5rem,15vw,13rem)`, and shrinks below it when the word would overflow (e.g. "TESTIMONIALS" ≈ 41px at 375px wide).
- Body 15–18px, `leading-relaxed`.

- **Sub-heading size** — token `--text-subheading` (`2rem` = 32 px on all screens) in index.css, used as the `text-subheading` class by the hero role and the Service item titles. Change the size there, not inline.

## Utilities (`@utility` in index.css)
`text-outline` (stroke-only text, uses `-webkit-text-fill-color: transparent`), `ghost-title`, `ghost-title-dark`, `grain` (SVG noise overlay).

## Components & patterns
- **Buttons** — React Bits **SpecularButton** used directly (no wrapper). Its defaults *are* the **Glass** preset (radius 18, white tint 0.04, text #f5f5f5, line #fff, base #525252, idle 0.35, shine 10°/34°, thickness 1.2, glow 1, follows the cursor within 250px), so call sites pass only `as` (`Link` / `"a"` / default button), `to`/`href`, and `size="md"`. Each CTA ends with a ↗ `ArrowUpRight` (rotates 45° on hover via `group/btn`); Download CV uses a download icon; Send message swaps the arrow for a spinner while sending. Buttons do not move with the cursor (Magnet removed).
- **SocialPill(s)** — outline pills with icons (GitHub, Email, Download CV, phone).
- **SectionHeading** — **centred** `TITLE` (default `align="center"`) + centred ghost word + optional `aside` stacked below (e.g. "2+ years of experience"). `align="left"` still supported.
- **ProjectCard** — rounded card, cover (16:11), category chip, hover ↗ circle, title, 2-line summary, tag chips.
- **ProjectCover** — generated monochrome cover art per project (`cover: { tone, motif, logo?, label }` in projects.js; motifs `devices | pulse | editor | cards | dashboard`). Tones were flipped for the dark theme so covers contrast with black cards. Add `image` to a project to use a real screenshot instead. Screenshots are `object-cover` pinned **top-left** so logos and page titles survive the 16:11 / 4:3 / 16:9 crops (PIVOT uses one). They render **grayscale** and fade to colour and zoom to 105% (0.5 s, clipped by the frame) on hover of the image or its card, or keyboard focus on the card.
- **Service accordion** — uppercase Manrope rows at `text-subheading` (32 px); open row becomes a `night` card with description, tags and a tilted project-cover preview (≥lg). The row's ↗ toggles open (known inconsistency: ↗ means "navigate" elsewhere).
- **Experience list** — rows on `night`, hover dims others and shows a cursor-following project preview (pointer devices only).
- **Contact** — "HAVE A PROJECT IN MIND?" (Manrope extrabold, not Astravolt) + form (visible labels, inline errors on blur, focus first invalid field, loading/success/error states) + social pills. The form's transport `src/lib/contact.js` is a stub: it shows success without sending.
- **Footer** — large name in Manrope with "PHUC" outlined (`text-outline`) and "TAN" solid; differs from the solid Apexor hero name (open question in HANDOFF.md).

## Known design debt
The Impeccable audit/critique (2026-10-25) backlog lives in HANDOFF.md → "Review backlog". Headlines: the contact form doesn't send; TODO placeholders are live; project covers are wireframes, not real UI; form placeholders (2.99:1) and input borders (1.28:1) fail WCAG; the name appears in three different type treatments.

## Hero specifics
- Background: React Bits **GridScan** (dark mode), `linesColor #3a3a3a`, `scanColor #f5f5f5`, `dpr 1.25` (perf cap).
- Name: React Bits **TechText**, solid "PHUC TAN", `intro="metrics"` (2.4 s: type guides draw, then letters trace in), `reveal="letter"` (hover outlines one letter with a measurement frame), letters draggable anywhere in the section (canvas covers the section; word laid out inside an invisible band via `layoutRef`).
- Portrait: `public/images/me-cutout.avif` (PNG fallback) 1638×1618, CSS `grayscale contrast-[1.05]`, soft white radial halo behind it. Oversized and pushed below the fold so it reads large while the head stays below most of the name:
  - mobile `h-[68svh] -bottom-[8svh]`, sm `h-[80svh] -bottom-[14svh]`, lg `h-[90svh] -bottom-[22svh]` (≈ head top at y≈306 on 1440×900).
- Left: role (h1 in **Astravolt**, normal case "Frontend Developer"; sr-only full name), tagline, "Let's collaborate". Right: social pills (md+). On mobile the left block becomes a blurred card at the bottom.

## Motion
- Easing `[0.22, 1, 0.36, 1]` for reveals; `Reveal` = fade + rise 32px, once, on view.
- Expressive extras: ClickSpark (white sparks) on every click, ScrollVelocity marquee, LogoLoop tech logos, filter pill `layoutId` slide.
- `MotionConfig reducedMotion="user"`; CSS kills animations under `prefers-reduced-motion`; anchor scrolling becomes instant.
- Scrolling is **native**. Anchor links use `scrollToTarget()` (`src/lib/scroll.js`) with an 80 px offset for the fixed navbar.

## Layout & accessibility
- Container `max-w-7xl px-4 sm:px-6`; sections `py-28 sm:py-36`.
- `main` has `overflow-x-clip` (ghost words/marquee must not create horizontal scroll — body-level clip did not work on mobile).
- Skip link, focus-visible outlines (2px ink), focus moves to `main` on route change, `aria-*` on menus/accordions/tabs, page titles via `usePageTitle`.
- Every animated React Bits component checks `prefers-reduced-motion` (both marquees stop); on top of that, a blanket CSS rule shortens all animations/transitions to 0.01 ms.
- Body/secondary text contrast: ink on paper 18.2:1, ink-soft on paper 7.85:1, night-muted on night 5.71:1 (all AA).
