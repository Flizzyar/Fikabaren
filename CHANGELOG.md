# Changelog

Alla viktiga ändringar i projektet dokumenteras här.
Formatet följer [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) och versionerna följer [Semantic Versioning](https://semver.org/).

## [1.0.0] – 2026-12-09

Produktionsversion med alla optimeringar.

### Tillagt

- Cache-policy med `Cache-Control`: `no-cache` för HTML, ett år för hashade JS/CSS, ett dygn för bilder (#38)
- Lighthouse-mätning av baseline med `scripts/measure.js` (#33)
- Slutmätning av produktion och jämförelse med baseline i `reports/comparison/results.md` (#39)

### Ändrat

- Minifiering och hash i filnamn, lokala typsnitt, förladdning av hero-bilden, recensionsdata uppdelad per produkt (#34)
- Tillgänglighet: tangentbordsnavigation, fokusmarkeringar, semantisk HTML och kontrast (#35)
- Sidladdning och mobil layout, `animate.css` ersatt med egna animationer (#37)
- `OPTIMIZATIONS.md` sammanställd (#36)

### Resultat

Startsidan: Performance 55 → 94, LCP 14,1 s → 2,3 s, överförd data 4 427 kB → 595 kB. Accessibility 100 på alla mätta sidor.

## [0.2.0] – 2026-12-07

Mätning, CI/CD och de första optimeringarna.

### Tillagt

- GitHub Actions: installation och produktionsbygge vid push och PR (#27)
- Monitoring av båda sajterna varje timme, med historik i `monitoring-data` (#30)
- Lighthouse CI efter deploy och dagligen, med historik (#32)
- Dokumentation av `npm run build`, headers, komprimering och CDN (#31)
- Render-URL:er för båda versionerna i README (#26)

### Ändrat

- Bilder konverterade till WebP och komprimerade (#25)
- Lazy loading och bilddimensioner (#28)
- Code splitting och mindre JavaScript-bundle (#29)

## [0.1.0-baseline] – 2026-11-23

Ursprunglig applikation med avsiktliga brister, publicerad som baseline på Render.

[1.0.0]: https://github.com/Flizzyar/Fikabaren/compare/v0.2.0...v1.0.0
[0.2.0]: https://github.com/Flizzyar/Fikabaren/compare/v0.1.0-baseline...v0.2.0
[0.1.0-baseline]: https://github.com/Flizzyar/Fikabaren/releases/tag/v0.1.0-baseline
