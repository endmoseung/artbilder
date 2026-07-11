# Artbilder Desktop Design Contract

Target: desktop-only product at exactly `1440x1000`. This is not a responsive expansion of the mobile product.

## 0. Research Log

- Local reference pack: `ui-references/artbilder-rebuild-2026-07-11/REFERENCE-PACK.md`, `verified-counts.json`, and `capture-manifest.json` confirm 14 valid desktop PNG captures at `1440x1000`.
- Desktop screenshots inspected: `wconcept.png`, `eql.png`, `vogue-fw-chloe.png`, `vogue-loewe.png`, `vogue-saint-laurent.png`, `musinsa-snap.png`, `another-mag.png`, `29cm.png`, `everlane.png`, `vogue-ss-bottega.png`, `nike-women.png`, `numero.png`, `hypebeast-fashion.png`, `vogue-shopping.png`.
- Strongest desktop sources: Vogue Runway collection pages for article rail plus three-up full-body comparison; W Concept and EQL for Korean commerce/editorial modules; 29CM for bold Korean merchandising type and large image tiles; Musinsa Snap for fit-grid density; Vogue Shopping, Hypebeast, AnOther, and Numero for editorial asymmetry.
- Obstructed but still useful captures: AnOther, Everlane, Nike, Numero, and Hypebeast contain cookie/newsletter overlays; only their underlying hierarchy and density are used.
- Rejected source: root `DESIGN.md` preserves Vercel/Linear/Pinterest. That direction is explicitly out of scope for this rebuild.

## 0.5 Implementation Stack

- Desktop is implemented in `src/DesktopExperience.tsx` with fixed workspace geometry in `src/styles/desktop.css`.
- User-facing controls use `src/components/ui/button.tsx`, a Tailwind CSS v4 + CVA primitive with `clsx`, `tailwind-merge`, and Radix Slot composition.
- Desktop uses `Button` variants `outlineFilter`, `selectedChoice`, `runwayCard`, `selectedRunwayCard`, `primaryInk`, and `softEditorial`; route CSS may style the runway image-card layout and tone backgrounds but must not duplicate primitive button state recipes.

## 1. Product Intent

Artbilder desktop is a wide editorial comparison workspace. The user compares multiple full-body looks, reads why each line works, and assembles a wearable formula. It should feel like a Korean fashion editor's worktable, not a SaaS dashboard.

Primary promise in Korean:

`여러 전신 룩을 한 화면에서 비교하고, 오늘의 실루엣 공식을 고른다.`

## 2. Desktop Information Architecture

Desktop uses simultaneous comparison, not step-by-step onboarding.

1. **Left profile rail**: fixed styling context, not a long form. Height band, shoulder line, proportion, fit preference, situation.
2. **Central look stage**: 3-5 visible full-body looks with one selected lead. Looks can be compared by line, volume, and occasion.
3. **Right rationale/item rail**: formula, why it works, shopping keywords, weather/situation notes.
4. **Editorial strip**: optional lower or upper module for trend/story context, inspired by 29CM, W Concept, and Vogue Shopping.

Mobile components should not be reused as desktop layout blocks. Desktop has rails, stage, comparison grid, and editorial modules.

## 3. Layout Rules

- Canvas is `1440x1000`, no horizontal scroll.
- Use the full width. Do not center a narrow `1180px` SaaS column.
- Preferred structural ratios:
  - Left rail: 230-280px.
  - Center stage: 760-880px.
  - Right rail: 260-340px.
- At least three looks must be visible above the fold.
- Full-body images must stay tall enough to compare hem, waistline, shoe volume, and shoulder line.
- Text supports comparison; it does not dominate the stage.
- Editorial asymmetry is allowed: one lead look can be larger than the others.

## 4. Visual System

### Palette

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Canvas | `--d-canvas` | `#f6f2ec` | warm worktable background |
| Paper | `--d-paper` | `#fffdf9` | rails and editorial areas |
| Ink | `--d-ink` | `#111111` | primary copy |
| Muted | `--d-muted` | `#6e6a64` | captions |
| Line | `--d-line` | `#d9d1c7` | grid separators |
| Black | `--d-black` | `#050505` | editorial header and selected state |
| Oxblood | `--d-oxblood` | `#7f1d1d` | ranked recommendation accent |
| Moss | `--d-moss` | `#617052` | utility/natural accent |
| Sky | `--d-sky` | `#c9d6e6` | cool contrast surfaces |

The desktop product should use editorial black, warm paper, and a few fashion-material accents. Avoid one-note beige, dark-blue dashboards, and generic purple gradients.

### Typography

- Korean UI: `Pretendard`, `Apple SD Gothic Neo`, `Noto Sans KR`, system sans.
- Editorial headlines: system serif for large Latin/Korean mixed display only when it improves fashion credibility.
- Stage numbers and metadata: compact sans, 11-12px.
- Look titles: 26-44px depending on concept.
- Rationale: 14-16px, line-height 1.6, `word-break: keep-all`.
- Do not use viewport-width font scaling.

## 5. Components

### Profile Rail
- **Structure**: compact grouped controls, current context, privacy/local note.
- **Reference**: W Concept category rail discipline, Vogue article metadata rail.
- **Rule**: context is scannable, not a questionnaire page.
- **Implementation**: rail choices compose `Button` with `size="rail"` and switch between `outlineFilter` and `selectedChoice`.

### Runway Comparison Stage
- **Structure**: selected lead look plus 2-4 neighboring looks, each with number, silhouette label, and one reason.
- **Reference**: `vogue-loewe.png`, `vogue-saint-laurent.png`, `vogue-ss-bottega.png`, `vogue-fw-chloe.png`.
- **Rule**: multiple looks visible; full-body comparison is the product value.
- **Implementation**: `RunwayLookButton` composes `Button` with `size="runway"` and switches between `runwayCard` and `selectedRunwayCard`; the desktop CSS owns image-card geometry and tone backgrounds only.

### Editorial Commerce Module
- **Structure**: image-led story band, product formula, Korean merch copy.
- **Reference**: `29cm.png`, `wconcept.png`, `eql.png`, `vogue-shopping.png`.
- **Rule**: commerce supports styling, it does not become a checkout grid.

### Rationale Rail
- **Structure**: selected look name, silhouette formula, why it fits the chosen profile, keywords, alternatives.
- **Reference**: Vogue text rail and Korean commerce category bands.
- **Rule**: concise bullets and formulas, no long cards.
- **Implementation**: save CTA uses `Button` `size="desktopCta"` with `primaryInk`; saved state switches to `softEditorial`.

### Desktop Button Inventory

- Profile filters: `outlineFilter` or `selectedChoice` + `rail`.
- Runway look cards: composed `RunwayLookButton` using `runwayCard` or `selectedRunwayCard` + `runway`.
- Save selected look: `primaryInk` or `softEditorial` + `desktopCta`.

## 6. Motion & Interaction

- Selecting a look updates the right rail and lead state.
- Hover/focus reveals compare notes, not decorative animation.
- Filters should be tab/segmented controls, not tiny scattered pills.
- Motion uses transform/opacity only and respects `prefers-reduced-motion`.

## 7. Accessibility & CJK

- `lang="ko"` and `word-break: keep-all`.
- Keyboard can select profile context, look cards, and compare tabs.
- Full-body imagery requires descriptive alt text in production.
- Contrast target is WCAG 2.2 AA.
- No hover-only information; selected look details appear in the right rail.

## 8. Explicit Non-Goals

- Do not ship a stretched mobile questionnaire.
- Do not preserve Vercel/Linear/Pinterest, black command panels, generic SaaS cards, or AI-chat motifs.
- Do not hide the comparison behind modals.
- Do not make every look the same size unless the concept is explicitly a grid workspace.
- Do not add checkout, account, payment, or shopping API behavior in this prep phase.
