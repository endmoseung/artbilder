# Artbilder

Final rebuild of Artbilder as two independent Korean styling product concepts.

- `/mobile`: mobile-only 390x844 app. One screen, one style/profile decision, thumb-first CTA, full-body result, expandable rationale, and local profile/favorite persistence.
- `/desktop`: desktop-only 1440x1000 workspace. Left condition/profile rail, central three-look runway comparison, active look selection, formula/rationale workspace, and local profile/favorite persistence.
- `/`: minimal launcher linking to both concepts and explaining that they are separate products, not responsive variants.

The implementation uses local stock photographs from `public/models/` as illustrative styling references. It does not fetch remote photos at runtime, imply model or photographer endorsement, or use shopping APIs, accounts, payments, image search, closet upload, or real AI claims.

The shared UI primitive stack is Tailwind CSS v4 with `@tailwindcss/vite`, `class-variance-authority`, `clsx`, `tailwind-merge`, and `@radix-ui/react-slot`. `src/components/ui/button.tsx` owns the Artbilder button recipes instead of generated default shadcn styling.

## Source Contracts

- `ui-references/artbilder-rebuild-2026-07-11/REFERENCE-PACK.md`
- `DESIGN-MOBILE.md`
- `DESIGN-DESKTOP.md`
- `DESIGN.md`
- `IMAGE-PROVENANCE.md`
- `concepts/mobile-a.html`, `concepts/mobile-b.html`, `concepts/mobile-c.html`
- `concepts/desktop-a.html`, `concepts/desktop-b.html`, `concepts/desktop-c.html`
- `concepts/renders/*.png`

## Run Locally

```bash
npm install
npm run dev
```

Open `/mobile` and `/desktop` directly in Vite.

## Build, Lint, QA

```bash
npm run lint
npm run build
npm run qa:artbilder
```

`qa-artbilder.mjs` serves the production `dist` bundle locally, tests `/mobile` at `390x844` and `/desktop` at `1440x1000`, drives interactions, checks persistence after reload, verifies no console/page errors, checks horizontal overflow, verifies the desktop three-look stage, and captures:

- `.qa-artifacts/artbilder-mobile.png`
- `.qa-artifacts/artbilder-desktop.png`
