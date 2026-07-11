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

## 3. Visual Tokens

### Shared

- Focus: `#4c6d8f`
- Primary ink: `#111`
- Korean font stack: `Pretendard`, `Apple SD Gothic Neo`, `Noto Sans KR`, system sans.
- Letter spacing: `0`
- CJK wrapping: `word-break: keep-all`

### Mobile

- Canvas: `#f4efe7`
- Paper: `#fffdf8`
- Ink: `#151311`
- Muted: `#716960`
- Line: `#ddd3c7`
- Charcoal: `#1d1b19`
- Clay CTA/accent: `#a05b3d`
- Blue look field: `#d9e5ef`
- Result paper: `#faf9f6`

### Desktop

- Canvas: `#f5f0e8`
- Paper: `#fffdf8`
- Rail paper: `#f9f5ee`
- Ink: `#111`
- Muted: `#716b63`
- Line: `#d8d0c6`
- Editorial black: `#050505`
- Oxblood selection: `#7f1d1d`
- Runway sky: `#d5dfeb`
- Runway sand: `#ece2d5`
- Runway stone: `#dfded4`

## 4. Components

- `LookFigure`: shared local stock-photo renderer only. It is allowed to be shared because both concepts require consistent editorial look imagery; it must not carry layout.
- `Button`: shared Tailwind/CVA primitive with `asChild` support. It owns visual button recipes, sizes, focus, hover, active, and disabled states.
- `MobileExperience`: standalone mobile component tree.
- `DesktopExperience`: standalone desktop component tree.
- `Launcher`: standalone comparison launcher.

Use only the three local stock photographs under `public/models/` for look imagery. Do not fetch remote photos at runtime or mix in generated/person-like artwork. These photos are illustrative styling references only; UI copy must not imply that the pictured people, photographers, or Unsplash endorse Artbilder. Image provenance is tracked in `IMAGE-PROVENANCE.md`.

### Button Inventory

Button variants:

- `primaryInk`: dark ink CTA for final actions and launch actions.
- `softEditorial`: warm paper secondary state for saved/confirmed actions.
- `outlineFilter`: quiet filter/control button for desktop profile choices and secondary launcher action.
- `ghost`: low-emphasis editorial action, used by the rationale sheet handle.
- `icon`: reserved square icon button recipe.
- `choice`: warm selectable decision row.
- `selectedChoice`: selected profile/choice state with oxblood fill, cream primary text, and WCAG-readable secondary copy.
- `runwayCard`: neutral full-card runway image control state.
- `selectedRunwayCard`: selected runway image control state with primitive-owned border and inset emphasis.

Button sizes:

- `mobileCta`: 58px thumb-zone CTA.
- `desktopCta`: 54px right-rail CTA.
- `choice`: 52px minimum mobile decision row.
- `rail`: compact desktop filter control.
- `sheet`: compact full-width sheet handle.
- `launcher`: launcher link-as-button.
- `runway`: full-card composed image control for desktop look cards.
- `default`, `sm`, and `icon`: primitive defaults for future product controls.

Higher-level controls may add layout, imagery, and content anatomy around `Button`, but must not redefine button color, radius, typography, focus, hover, active, selected, or disabled states.

## 5. QA Contract

`npm run qa:artbilder` must:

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
