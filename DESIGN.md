# Artbilder Final Rebuild Design Contract

Artbilder now ships two independent product concepts:

- `/mobile`: a 390x844 thumb-first style decision app based primarily on `concepts/mobile-a.html`, with the editorial confidence and result-state hierarchy of `concepts/mobile-c.html`.
- `/desktop`: a 1440x1000 runway comparison workspace based on `concepts/desktop-a.html`.

The root `/` route is only a minimal comparison launcher. It must not grow into a marketing page or reuse either product layout.

## 0. Source Inputs

- `ui-references/artbilder-rebuild-2026-07-11/REFERENCE-PACK.md`
- `DESIGN-MOBILE.md`
- `DESIGN-DESKTOP.md`
- `concepts/mobile-a.html`, `concepts/mobile-b.html`, `concepts/mobile-c.html`
- `concepts/desktop-a.html`, `concepts/desktop-b.html`, `concepts/desktop-c.html`
- `concepts/renders/*.png`

The old Vercel/Linear/Pinterest production direction is rejected for this rebuild.

## 0.5 Implementation Stack

- Vite + React + TypeScript.
- Tailwind CSS v4 is wired through `@tailwindcss/vite`; Tailwind utilities are used inside reusable primitives, while route CSS remains responsible for fixed mobile/desktop layout geometry.
- Shared shadcn-style primitives live under `src/components/ui/` and use `class-variance-authority`, `clsx`, `tailwind-merge`, and `@radix-ui/react-slot`.
- `src/lib/utils.ts` exports `cn()` as the only class merge helper.
- `src/components/ui/button.tsx` is the single primitive for user-facing button visuals. Do not run the interactive shadcn initializer; configure primitives directly in this app.

## 1. Product Intent

Artbilder is a respectful Korean styling product. It helps the user choose a full-body silhouette formula for today.

Required language:

- Use `선`, `길이`, `볼륨`, `균형`, `강조`, `무드`, `상황`.
- Do not use body-shaming or correction language such as `단점`, `교정`, `커버`, `문제`, `체형 점수`, `살`.
- State that profile data stays local in the browser.
- Do not claim real AI, API, shopping, account, payment, closet, or image-search functionality.

## 2. Route Contracts

### `/mobile`

- One screen, one decision.
- Lower thumb-zone controls and fixed CTA.
- Local look imagery dominates the screen.
- Result screen shows one primary look, expandable rationale, formula, keywords, and favorite action.
- Profile choices and favorite persist in `localStorage`.

### `/desktop`

- Left profile/condition rail.
- Central stage shows exactly three local look photos simultaneously.
- Active look selection updates the right formula/rationale workspace.
- A lower formula band explains line, volume, and context.
- Profile choices, active look, and favorite persist in `localStorage`.

## 3. Minimal Brand System

Artbilder uses one neutral canvas family, one ink family, and exactly one brand accent family. UI chrome must not introduce clay, oxblood, blue, moss, sand, stone, purple, or extra commerce colors. Photographic look imagery may keep its native colors; image matte backgrounds use neutral tokens only.

### Color Tokens

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Canvas 0 | `--color-canvas-0` | `#fffefa` | highest paper, control fill |
| Canvas 1 | `--color-canvas-1` | `#f7f4ef` | app canvas |
| Canvas 2 | `--color-canvas-2` | `#eee9e1` | panels, image mattes |
| Canvas 3 | `--color-canvas-3` | `#ddd6cb` | dividers and quiet borders |
| Canvas 4 | `--color-canvas-4` | `#c8beb0` | stronger separators only |
| Ink 0 | `--color-ink-0` | `#fffefa` | text on ink/accent |
| Ink 400 | `--color-ink-400` | `#827a72` | captions |
| Ink 600 | `--color-ink-600` | `#5f5851` | muted body |
| Ink 800 | `--color-ink-800` | `#29231f` | secondary headings |
| Ink 900 | `--color-ink-900` | `#14110f` | primary text and ink CTA |
| Accent 50 | `--color-accent-50` | `#f6eeee` | selected soft fill |
| Accent 200 | `--color-accent-200` | `#dfc4bf` | selected secondary text |
| Accent 600 | `--color-accent-600` | `#8d3d32` | active navigation and score |
| Accent 700 | `--color-accent-700` | `#6f2a23` | selected controls |
| Accent 900 | `--color-accent-900` | `#3a1714` | selected active state |
| Focus | `--color-focus` | `#6f2a23` | keyboard focus only |

### Typography Tokens

Artbilder loads the repository-pinned `public/fonts/PretendardVariable.woff2` asset with a local-first strategy. Runtime stack: `"Pretendard Variable", "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif`. Letter spacing is always `0`; Korean copy uses `word-break: keep-all` and `text-wrap: pretty` where supported.

| Role | Size | Line-height | Weight | Use |
| --- | --- | --- | --- | --- |
| Display | `--type-display-size: 44px` | `--type-display-line: 1.04` | `--type-display-weight: 700` | desktop stage headline, launcher headline |
| Title | `--type-title-size: 30px` | `--type-title-line: 1.12` | `--type-title-weight: 700` | rail and result titles |
| Body | `--type-body-size: 14px` | `--type-body-line: 1.6` | `--type-body-weight: 400` | rationale, product explanation |
| Label | `--type-label-size: 12px` | `--type-label-line: 1.3` | `--type-label-weight: 600` | nav, controls, section labels |
| Caption | `--type-caption-size: 11px` | `--type-caption-line: 1.45` | `--type-caption-weight: 500` | privacy notes and metadata |

Allowed emphasis weights are `500`, `600`, and `700`. Arbitrary weights such as `760`, `780`, `820`, `850`, `880`, and `900` are forbidden.

### Spacing, Radius, Shadow, Controls

| Scale | Tokens | Rule |
| --- | --- | --- |
| Spacing | `--space-0` through `--space-24` in 4px steps | margin, padding, and gap use this scale unless they are fixed image/layout geometry documented by the mobile or desktop IA |
| Radius | `--radius-0: 0`, `--radius-1: 4px`, `--radius-2: 8px` | no pills; no route-specific radius values |
| Shadows | `--shadow-panel`, `--shadow-selected` | at most these two recipes; prefer borders and tonal shifts over shadow |
| Controls | `--control-compact: 32px`, `--control-md: 48px`, `--control-lg: 56px`, `--control-xl: 60px` | mobile interactive targets use `--control-md` or larger |

### Enforceable Anti-Slop Rules

- Route CSS may use raw color values only in `src/styles/base.css` token definitions. Mobile, desktop, launcher, result, and Button styling must reference semantic CSS variables for colors.
- Route CSS and `Button` must not contain raw `font-size` or numeric `font-weight` declarations outside the documented `@font-face` source and token definitions.
- Button visual identity is primitive-owned. Screen classes may position controls or lay out image-card anatomy, but they may not redefine button colors, borders, radius, typography, focus, hover, active, selected, or disabled states.
- Decorative labels, pills, nested cards, drop shadows, and borders are allowed only when they clarify hierarchy or state.
- A new UI color family requires editing this section first and deleting an existing accent family; Artbilder has exactly one accent family.

## 4. Components

- `LookFigure`: shared local stock-photo renderer only. It is allowed to be shared because both concepts require consistent editorial look imagery; it must not carry layout.
- `Button`: shared Tailwind/CVA primitive with `asChild` support. It owns visual button recipes, sizes, focus, hover, active, and disabled states.
- `MobileExperience`: standalone mobile component tree.
- `DesktopExperience`: standalone desktop component tree.
- `Launcher`: standalone comparison launcher.

Use only the three local stock photographs under `public/models/` for look imagery. Do not fetch remote photos at runtime or mix in generated/person-like artwork. These photos are illustrative styling references only; UI copy must not imply that the pictured people, photographers, or Unsplash endorse Artbilder. Image provenance is tracked in `IMAGE-PROVENANCE.md`.

### Button Inventory

Button variants:

- `primary`: ink CTA for final actions and launch actions.
- `secondary`: neutral confirmed/saved state.
- `outline`: quiet filter/control button for desktop profile choices and secondary launcher action.
- `ghost`: low-emphasis editorial action, used by the rationale sheet handle.
- `choice`: neutral selectable decision row.
- `selected`: selected profile/choice state using the single accent family.
- `runway`: neutral full-card runway image control state.
- `runwaySelected`: selected runway image control state with primitive-owned border emphasis.

Button sizes:

- `mobileCta`: `--control-lg` thumb-zone CTA.
- `desktopCta`: `--control-lg` right-rail CTA.
- `choice`: `--control-md` minimum mobile decision row.
- `rail`: `--control-compact` desktop filter control.
- `sheet`: `--control-compact` full-width sheet handle.
- `launcher`: launcher link-as-button.
- `runway`: full-card composed image control for desktop look cards.
- `default`: primitive default for future product controls.

Higher-level controls may add layout, imagery, and content anatomy around `Button`, but must not redefine button color, radius, typography, focus, hover, active, selected, or disabled states.

## 5. QA Contract

`npm run qa:artbilder` must:

- Run `npm run check:visual-tokens` before browser QA.
- Serve the production `dist` bundle locally with route fallback.
- Test `/mobile` at 390x844.
- Test `/desktop` at 1440x1000.
- Drive interactions on both routes.
- Verify profile/favorite persistence after reload.
- Verify no console/page errors.
- Verify no horizontal overflow.
- Verify desktop shows exactly three simultaneous runway looks.
- Verify local model photographs load successfully.
- Capture `.qa-artifacts/artbilder-mobile.png` and `.qa-artifacts/artbilder-desktop.png`.
