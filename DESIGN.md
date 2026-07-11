---
version: beta
name: Artbilder Korean Profile Styling
description: Premium Korean outfit decision product system for respectful body-profile-aware styling.
colors:
  canvas: "#FCFCFC"
  surface: "#FFFFFF"
  surfaceMuted: "#F7F7F5"
  surfaceInset: "#EFEFED"
  inkPrimary: "#171717"
  inkSecondary: "#4D4D4D"
  inkTertiary: "#737373"
  borderSubtle: "#E8E8E6"
  borderStrong: "#D9D9D6"
  accent: "#E60023"
  accentSoft: "#FFF1F3"
  accentText: "#FFFFFF"
  focus: "#0072F5"
  dark: "#08090A"
  darkRaised: "#111317"
  darkMuted: "#8A8F98"
  darkText: "#F7F8F8"
typography:
  display:
    fontFamily: Pretendard Variable
    fontSize: 62px
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "0"
  h1-mobile:
    fontFamily: Pretendard Variable
    fontSize: 38px
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "0"
  h2:
    fontFamily: Pretendard Variable
    fontSize: 34px
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "0"
  body-lg:
    fontFamily: Pretendard Variable
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0"
  body:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  label:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 550
    lineHeight: 1.2
    letterSpacing: "0"
rounded:
  xs: 6px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 28px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 64px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accentText}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 0 17px
  choice-button:
    backgroundColor: "{colors.surface}"
    activeBackgroundColor: "{colors.inkPrimary}"
    rounded: "{rounded.md}"
    minHeight: 72px
  verdict-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    imageFirst: true
  dark-console:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.darkText}"
    rounded: "{rounded.xl}"
---

## Product Contract

Artbilder is a premium Korean outfit decision service that turns profile variables into styling formulas. The current product must clearly state that it is **rule-based** and does not call a real AI, shopping, account, payment, closet, or image-search API.

The required functional slice:
- Select body/profile attributes: height band, shoulder line, torso/leg proportion, and fit preference.
- Use respectful, neutral Korean language. Body data is never framed as a flaw, correction, or score.
- Select situation, weather, and vibe.
- Return a ranked top look plus exactly 3 alternative look cards.
- Show recommended silhouette, top/bottom/outer/shoes formula, rationale for the selected proportion, positive adjustment guidance, and searchable shopping keywords.
- Persist profile and favorite look in browser `localStorage`.
- Show a visible privacy note that profile data remains local.
- Show a realistic Free vs Pro boundary without payment.
- Keep reference photos prominent and source-linked.

## Visual Direction

Preserve the existing Vercel/Linear/Pinterest reference lock:
- **Vercel:** semantic token discipline, quiet surface system, shadow-as-border.
- **Linear:** dark command console for active decisions.
- **Pinterest:** image-first outfit discovery and prominent reference photos.

The product should feel like a paid styling console layered over a premium lookbook. It should not look like a generic card grid, a fashion magazine collage, or a payment SaaS landing page.

## Language And Safety

- Korean copy must avoid body-shaming. Use terms such as `키 범위`, `어깨선`, `상체와 다리 비율`, `선호 핏`, `조정하면 좋은 포인트`.
- Avoid words that imply defect or correction. Preferred framing: balance, length, line, structure, spacing, comfort.
- Explain that the profile is used only for garment length, volume, and silhouette decisions.
- Privacy note is part of the UI, not footer-only fine print.

## Layout

- Above the fold must show: product promise, privacy/local note, dominant reference photo, and current match score.
- Body-profile onboarding appears before context controls.
- Result area is image-first: the main reference photo and formula must share the same viewport band.
- Alternatives are capped at 3 to preserve decision confidence.
- Desktop max width remains 1180–1200px. Mobile must have no horizontal overflow at 390px and 375px.

## Components

- **Profile Selector:** four typed groups with large press targets and active states.
- **Decision Console:** dark Linear-like surface for situation/weather/vibe controls.
- **Verdict Card:** dominant image, ranked title, silhouette, formula, rationale, positive adjustment, keywords, favorite button.
- **Alternative Look Cards:** three reference cards with image, match score, subtitle, and keywords.
- **Privacy Note:** visible near the hero and tied to localStorage behavior.
- **Free/Pro Boundary:** Free active, Pro preview disabled; no checkout or real payment path.

## Elevation And Depth

- Default card shadow: `0 0 0 1px rgba(0,0,0,.08), 0 2px 2px rgba(0,0,0,.04), 0 8px 24px -18px rgba(0,0,0,.18)`.
- Dark preview panels use subtle white borders and deep shadow.
- Avoid decorative blobs, generic glow, heavy brown shadows, and fake paper texture.

## Responsive And CJK Rules

- Letter spacing is `0` for Korean readability.
- Do not scale font size continuously with viewport width; use breakpoint-specific sizes.
- Use `word-break: keep-all` with controlled widths so Korean phrases do not split awkwardly.
- Text inside buttons, cards, and code blocks must wrap without causing horizontal overflow.

## QA Contract

Playwright QA must verify:
- desktop and mobile screenshots are generated;
- no console or page errors;
- no horizontal overflow;
- profile controls update the recommendation;
- localStorage persists body profile and favorite look after reload;
- exactly 3 alternative look cards render;
- reference images load with non-zero natural dimensions.

Known accepted debt:
- Reference photos are public remote URLs. A future asset pipeline should add local fallbacks or provider-hosted optimized images.
- Lighthouse and React render tooling are not added yet because this repo currently has a no-new-dependency constraint.
