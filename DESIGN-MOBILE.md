# Artbilder Mobile Design Contract

Target: mobile-only product at exactly `390x844`. This is not the small version of the desktop product.

## 0. Research Log

- Local reference pack: `ui-references/artbilder-rebuild-2026-07-11/REFERENCE-PACK.md`, `verified-counts.json`, and `capture-manifest.json` confirm 15 valid mobile PNG captures at `390x844`.
- Mobile screenshots inspected: `dailylook.png`, `warby-parker.png`, `vogue-runway.png`, `thirdlove.png`, `aritzia.png`, `musinsa-snap.png`, `29cm.png`, `everlane.png`, `farfetch.png`, `vogue-loewe-detail.png`, `nike-women.png`, `hypebeast-fashion.png`, `vogue-saint-laurent-detail.png`, `vogue-shopping.png`, `prose.png`.
- Strongest mobile sources: Warby Parker and ThirdLove for one-question flow discipline; Prose and Dailylook for calm first-step onboarding; Vogue Runway and Vogue Shopping for image-dominant editorial type; Musinsa Snap for full-body real-fit browsing and thumb-first controls; 29CM for Korean editorial commerce cadence.
- Rejected source: root `DESIGN.md` preserves Vercel/Linear/Pinterest. That direction is explicitly out of scope for this rebuild.
- Lazyweb note: connector health was cancelled during this prep pass, so this contract is grounded in the provided local screenshots only.

## 0.5 Implementation Stack

- Mobile is implemented in `src/MobileExperience.tsx` with route layout in `src/styles/mobile.css` and `src/styles/mobile-result.css`.
- User-facing controls use `src/components/ui/button.tsx`, a Tailwind CSS v4 + CVA primitive with `clsx`, `tailwind-merge`, and Radix Slot composition.
- Mobile uses `Button` variants `primaryInk`, `softEditorial`, `choice`, `selectedChoice`, and `ghost`; route CSS may position controls and type anatomy but must not restyle button state recipes.

## 1. Product Intent

Artbilder mobile is a fast style-director decision surface. The user should make one confident choice per screen and leave with one full-body outfit direction, not a dashboard, not a form dump, and not a body-judgment score.

Primary promise in Korean:

`오늘 입을 전신 실루엣을 한 번에 고른다.`

Safety language:

- Use `선`, `길이`, `볼륨`, `균형`, `강조`, `무드`, `상황`.
- Do not use `단점`, `교정`, `커버`, `문제`, `체형 점수`, `살`.
- Profile data is framed as styling context for garment length and volume only.

## 2. Mobile Information Architecture

Mobile has one path and one decision per viewport.

1. **Situation decision**: where the user is going today.
2. **Silhouette decision**: the line or volume they want to project.
3. **Constraint decision**: one practical condition, such as heat, walking, rain, or office temperature.
4. **Verdict**: one dominant full-body look, two alternatives hidden behind a bottom sheet or horizontal peek.

The default first screen should never show all profile controls. A full questionnaire grid is forbidden.

## 3. Layout Rules

- Canvas is `390x844`, no horizontal scroll, no responsive tablet behavior.
- Dominant full-body imagery occupies 55-70% of the viewport on verdict screens.
- Controls live in the lower thumb zone: bottom 280px on decision screens, bottom 220px on verdict screens.
- Header is functional and small: brand, progress, close/back. No hero paragraph at top.
- Text blocks are short. The image is the answer; copy explains why.
- Bottom CTA is fixed or visually anchored, height 56-64px, reachable by thumb.
- Use bottom sheets for rationale, item formula, and secondary looks.
- Avoid two-column outfit thumbnails on mobile; full-body images must stay legible.

## 4. Visual System

### Palette

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Canvas | `--m-canvas` | `#f7f3ee` | warm editorial base |
| Paper | `--m-paper` | `#fffdf8` | decision sheet |
| Ink | `--m-ink` | `#161514` | primary Korean text |
| Muted | `--m-muted` | `#77706a` | captions |
| Line | `--m-line` | `#ded6cc` | dividers, chips |
| Charcoal | `--m-charcoal` | `#22201e` | CTA, selected control |
| Clay | `--m-clay` | `#a65f42` | warm accent, progress |
| Blue | `--m-blue` | `#4c6d8f` | cool styling contrast |
| Green | `--m-green` | `#6f7f59` | natural outdoor/utility contrast |

The mobile product is warm editorial, not black SaaS. Accent is used for decision state, not decoration.

### Typography

- Korean UI: `Pretendard`, `Apple SD Gothic Neo`, `Noto Sans KR`, system sans.
- Editorial display: use system serif only for short fashion labels, never dense Korean body copy.
- Letter spacing is `0`; Korean all-caps imitation is not allowed.
- Decision question: 25-32px, weight 650-750, max two Korean lines.
- Body/rationale: 14-16px, line-height 1.55-1.7, `word-break: keep-all`.
- Labels: 11-12px, weight 650, restrained.

## 5. Components

### Decision Frame
- **Structure**: small progress header, full-body or object image, one Korean question, 2-4 large thumb buttons, bottom CTA.
- **Reference**: `warby-parker.png`, `thirdlove.png`, `prose.png`.
- **States**: unselected, selected, focus, disabled next.
- **Rule**: only one decision category is visible.

### Full-Body Look Plate
- **Structure**: full-body image area, short look title, one-line silhouette note.
- **Reference**: `vogue-runway.png`, `musinsa-snap.png`, `vogue-shopping.png`.
- **Rule**: the person/outfit must be readable from head to toe.

### Thumb Choice Bar
- **Structure**: 3-4 pill or segmented choices in the lower safe zone.
- **Reference**: Musinsa bottom filters and ThirdLove's single-step action.
- **Rule**: target height 48px minimum, no tiny chips as primary controls.
- **Implementation**: `MobileChoice` composes `Button` with `size="choice"` and switches only between `choice` and `selectedChoice`; secondary copy and the selected indicator are styled by the primitive variant.

### Verdict Sheet
- **Structure**: fixed lower panel with title, formula, reason, primary CTA, and a handle to expand.
- **Reference**: 29CM app overlay rhythm and Vogue mobile article hierarchy.
- **Rule**: rationale starts collapsed; the first view stays image-led.
- **Implementation**: bottom CTA uses `Button` `size="mobileCta"`; the rationale handle uses `variant="ghost"` and `size="sheet"`.

### Mobile Button Inventory

- Primary next/result CTA: `primaryInk` + `mobileCta`.
- Saved favorite state: `softEditorial` + `mobileCta`.
- Decision rows: `choice` or `selectedChoice` + `choice`.
- Rationale handle: `ghost` + `sheet`.

## 6. Motion & Interaction

- Controls respond with opacity/transform only.
- Selecting a choice updates the look title or rationale immediately.
- Bottom sheet can expand/collapse; it must not cover the whole outfit by default.
- Respect `prefers-reduced-motion`.

## 7. Accessibility & CJK

- All interactive targets at least 44px tall.
- Visible focus outline on choices and CTA.
- `lang="ko"` and Korean copy uses `word-break: keep-all`.
- No content is hidden behind a required login or email gate.
- Screen-reader labels should explain that body/profile inputs are local styling context, not evaluation.

## 8. Explicit Non-Goals

- Do not preserve Vercel, Linear, Pinterest, generic SaaS cards, dark command consoles, or AI-chat styling.
- Do not show a desktop rail collapsed into mobile.
- Do not show many recommendation cards before the main verdict.
- Do not use body-correction language.
- Do not introduce checkout, account, payment, or shopping API behavior in this prep phase.
