# Artbilder Design System

## Product promise
Artbilder helps people who struggle to choose clothes decide an outfit quickly from context, weather, mood, and fashion reference photos.

## Visual direction
- Premium editorial lookbook, not generic SaaS dashboard.
- Warm paper background, black coffee typography, camel accent.
- Large fashion photography is the product surface.
- UI should feel like a stylist's decision board: fewer controls, clear verdict.

## Tokens
- Background: `#f4efe6`
- Ink: `#16130f`
- Surface: `rgba(255,255,255,.58)`
- Dark panel: `#19140f`
- Accent: `#c9a36f`
- Muted text: `#5f5548`
- Radius: 24–42px
- Shadow: soft brown/black, no neon SaaS glow

## Component rules
- Hero must show one dominant outfit photo and one clear recommendation.
- Agent controls are pill buttons only; no long form in v0.
- The final recommendation must include: title, outfit formula, why it works, and search/shopping keywords.
- Every photo card links to a search/reference source.

## QA fail conditions
- Looks like a Vite starter, admin dashboard, or generic Bootstrap card grid.
- Recommendation is text-only with no image.
- Mobile first screen has horizontal overflow or cropped controls.
- Claims real AI/search API integration before those APIs are implemented.
