# Jämförelse: baseline och produktion

- **Baseline:** https://fikabaren-baseline-qv1z.onrender.com (tagg `v0.1.0-baseline`), mätt 2026-12-05
- **Produktion:** https://fikabaren-prod-mwsq.onrender.com (`main`), mätt 2026-12-08
- **Metod:** `scripts/measure.js` – Lighthouse 13.7.0, mobilprofil, 5 körningar per sida och cacheläge, median per mått. Samma dator och nätverk för båda.
- **Rådata:** `reports/lighthouse/baseline/` och `reports/lighthouse/prod/`

## Prestandamål

| Mål                                              | Baseline  | Produktion       | Uppfyllt |
| ------------------------------------------------ | --------- | ---------------- | -------- |
| Startsidans Performance +20 poäng eller minst 90 | 55        | 94 (+39)         | ✅       |
| Startsidans LCP minst 30 % lägre                 | 14 068 ms | 2 275 ms (−84 %) | ✅       |
| Startsidans överförda data minst 30 % lägre      | 4 427 kB  | 595 kB (−87 %)   | ✅       |
| Accessibility minst 95 på alla mätta sidor       | 41–50     | 100              | ✅       |

## Tom cache (första besöket)

| Sida      | Mått          | Baseline   | Produktion  | Förändring |
| --------- | ------------- | ---------- | ----------- | ---------- |
| `/`       | Performance   | 55         | 94          | +39        |
|           | LCP           | 14 068 ms  | 2 275 ms    | −84 %      |
|           | TBT           | 641 ms     | 214 ms      | −67 %      |
|           | CLS           | 0,085      | 0           | −100 %     |
|           | Överfört      | 4 427 kB   | 595 kB      | −87 %      |
|           | JavaScript    | 802 kB     | 94 kB       | −88 %      |
|           | Requests      | 28         | 19          | −9         |
|           | Accessibility | 42 (8 fel) | 100 (0 fel) | +58        |
| `/meny`   | Performance   | 72         | 95          | +23        |
|           | LCP           | 6 118 ms   | 2 214 ms    | −64 %      |
|           | TBT           | 173 ms     | 230 ms      | +33 %      |
|           | Överfört      | 2 277 kB   | 725 kB      | −68 %      |
|           | Accessibility | 41 (8 fel) | 100 (0 fel) | +59        |
| `/om-oss` | Performance   | 71         | 90          | +19        |
|           | LCP           | 6 769 ms   | 2 376 ms    | −65 %      |
|           | TBT           | 168 ms     | 339 ms      | +102 %     |
|           | Överfört      | 1 360 kB   | 686 kB      | −50 %      |
|           | Accessibility | 50 (7 fel) | 100 (0 fel) | +50        |

## Varm cache (återbesök)

| Sida      | Mått             | Baseline  | Produktion |
| --------- | ---------------- | --------- | ---------- |
| `/`       | Performance      | 53        | 97         |
|           | LCP              | 12 755 ms | 930 ms     |
|           | Överfört         | 4 215 kB  | 0 kB       |
|           | Andel från cache | 33 %      | 94 %       |
| `/meny`   | Performance      | 66        | 97         |
|           | Överfört         | 2 103 kB  | 0 kB       |
|           | Andel från cache | 29 %      | 95 %       |
| `/om-oss` | Performance      | 68        | 98         |
|           | Överfört         | 1 186 kB  | 0 kB       |
|           | Andel från cache | 41 %      | 93 %       |

## Slutsatser

**Störst effekt på första besöket** gav bildoptimeringen (WebP, mobilversion av hero-bilden) och JavaScript-optimeringen (code splitting, minifiering). Startsidans överförda data minskade från 4,4 MB till 0,6 MB och LCP från 14 till 2,3 sekunder.

**Störst effekt på återbesök** gav cache-policyn. I baseline gav varm cache ingen förbättring eftersom alla egna filer skickades med `no-store`. I produktion hämtas 93–95 % av filerna från cache och nästan inget laddas ner.

**Tillgängligheten** gick från 41–50 till 100 på alla mätta sidor, med 0 Lighthouse-fel.

**Kvar att förbättra:** TBT med tom cache ökade på `/meny` (173 → 230 ms) och `/om-oss` (168 → 339 ms), medan den minskade kraftigt på startsidan. TBT är det mått som varierar mest mellan körningar och påverkas av datorns belastning, men ökningen på `/om-oss` är stor nog att vara värd att undersöka. `/om-oss` laddar mest JavaScript i produktion (153 kB).

**TTFB** var redan låg i baseline (13–22 ms) tack vare Renders CDN (Cloudflare) och påverkades inte av optimeringarna.
