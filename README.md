# duidelijkanders – website

Kant-en-klare posters, flyers en brieven in makkelijke taal, voor overheid, zorg en welzijn.

- Gebouwd met [Astro](https://astro.build).
- De collectie staat in `src/data/uitingen.ts`. Een nieuwe uiting = één regel erbij; de pagina's worden vanzelf gemaakt.
- Stijl (kleuren, lettertypen) staat in `src/styles/global.css`.
- Na elke wijziging op `main` zet GitHub de site automatisch online (`.github/workflows/deploy.yml`).

## Zelf bekijken op je computer

```
npm install
npm run dev
```

## Bij de overstap naar duidelijkanders.nl

1. In `astro.config.mjs`: `site` wordt `https://duidelijkanders.nl`, `base` wordt `/`.
2. `public/robots.txt` en de `noindex`-regel in `src/layouts/Basis.astro` weghalen.
