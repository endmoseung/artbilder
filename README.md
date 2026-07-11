# Artbilder

Korean, body-profile-aware outfit decision service prototype. Artbilder helps users choose a silhouette and outfit formula from respectful body/profile attributes, situation, weather, and vibe.

## Current Slice

- React + TypeScript + Vite
- Korean body-profile selector: height band, shoulder line, torso/leg proportion, fit preference
- Respectful copy: profile data is used only for length, balance, and fit guidance, not body judgment
- Rule-based ranking engine for top outfit plus 3 alternatives
- Dynamic silhouette, top/bottom/outer/shoes formula, rationale, positive adjustment guidance, and searchable shopping keywords
- Prominent public reference photos and source/search links
- Profile and favorite look persisted in `localStorage`
- Visible privacy note: body/profile data remains local to the browser
- Free vs Pro boundary shown without payment, accounts, or a real API claim

## Product Boundaries

Artbilder does not call a real AI, image-search, closet, account, or payment API yet. The current implementation is a deterministic styling engine backed by curated reference photos and rules so the product behavior can be tested before adding external services.

Free currently includes profile storage, today’s ranked recommendation, 3 alternative looks, positive fit guidance, and shopping keywords. Pro is a disabled preview for future closet upload, capsule planning, and saved-look comparison.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Playwright QA

Build first, then run QA:

```bash
npm run build
npm run qa:screenshot
```

`qa-artbilder.mjs` verifies desktop and mobile screenshots, horizontal overflow, console/page errors, profile interactions, favorite/profile persistence, 3 alternative look cards, and image loading. If `QA_URL` is not set, it loads the production `dist` bundle through a file URL, which is useful in sandboxes that cannot bind localhost.

## Roadmap

1. Add real image search only after API/provider selection.
2. Add closet photo upload with explicit consent and local-first handling.
3. Compare saved looks and seasonal capsule formulas.
4. Add account/payment only after the Free/Pro contract is validated.
