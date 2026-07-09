# Artbilder

Open-source MVP for an AI outfit decision agent. It helps a user who is bad at choosing clothes pick a look from three inputs: situation, weather, and vibe.

## Current v0

- React + TypeScript + Vite
- Context/weather/vibe outfit recommender
- Fashion reference photos from public Unsplash-style image URLs/search links
- Outfit formula, rationale, and shopping/search keywords
- No paid API and no account system yet

## Roadmap

1. Replace static image references with image search API results.
2. Add closet photo upload and category/color extraction.
3. Recommend outfits from items the user already owns.
4. Add affiliate/shopping handoff after validation.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Notes

The current version intentionally uses searched/reference-style remote photos to validate the product shape before connecting a real search or AI styling API.
