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
- Full-body illustrated look plate dominates the screen.
- Result screen shows one primary look, expandable rationale, formula, keywords, and favorite action.
- Profile choices and favorite persist in `localStorage`.

### `/desktop`

- Left profile/condition rail.
- Central stage shows exactly three full-body looks simultaneously.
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

- `LookFigure`: shared local SVG illustration system only. It is allowed to be shared because both concepts require consistent editorial silhouettes; it must not carry layout.
- `MobileExperience`: standalone mobile component tree.
- `DesktopExperience`: standalone desktop component tree.
- `Launcher`: standalone comparison launcher.

Do not use remote photos, stock imagery, or mixed visual systems. Full-body looks are local SVG illustrations derived from the concept files.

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
- Capture `.qa-artifacts/artbilder-mobile.png` and `.qa-artifacts/artbilder-desktop.png`.
