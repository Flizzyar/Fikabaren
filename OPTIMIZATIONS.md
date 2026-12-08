# Frontendoptimeringar – Fikabaren

## 1. Översikt

Detta dokument beskriver prestandaförbättringarna som genomförts i Fikabarens React/Vite-applikation.

Målet har varit att förbättra:

- Sidornas laddningstid.
- Bildladdning och bildhantering.
- Storleken på JavaScript-filer.
- Effektiviteten vid rendering.
- Typsnittsladdning.
- Sidornas visuella stabilitet och minska layoutförskjutningar (CLS).

Tillgänglighetsförbättringar och SEO behandlas separat i projektet.

## 2. Inledande analys

Den inledande analysen av projektet identifierade flera områden som kunde förbättras:

- Stora bildfiler och avsaknad av responsiva bildversioner.
- Bilder som saknade angivna dimensioner och anpassad lazy loading.
- Statiska importer av alla sidkomponenter.
- Onödiga beräkningar vid rendering av komponenter.
- Stora mängder recensionsdata som laddades av frontend.
- Externa förfrågningar för typsnitt via Google Fonts.
- Onödiga JavaScript-beroenden.
- Layoutförskjutningar när innehåll visades efter en fördröjning.

## 3. Bildoptimering

Stora JPG- och PNG-bilder konverterades till WebP för att minska filstorleken och förbättra laddningstiderna.

### Ursprungliga bilder

Den ursprungliga bildsamlingen innehöll cirka 27 MB bilder, bland annat:

- Hero-bild: cirka 3,48 MB (3600 × 2200 pixlar).
- Interiörbild: cirka 2,86 MB (2400 × 1600 pixlar).
- Produktbilder: cirka 1,5 MB styck (1600 × 1200 pixlar).
- Personalbilder: cirka 0,77 MB styck (1000 × 1000 pixlar).

### Genomförda optimeringar

Ett Node.js-skript med hjälp av Sharp skapades för att automatisera bildoptimeringen.

Följande inställningar används i den slutliga optimeringen:

- Hero-bilden: maximal storlek 2560 × 1564 pixlar och WebP-kvalitet 80.
- Produktbilder: maximal storlek 1920 × 1200 pixlar och WebP-kvalitet 80.
- Personalbilder och interiörbilder: maximal storlek 1200 × 1200 pixlar och WebP-kvalitet 85.

Skriptet sparar bilderna i WebP-format och behåller den ursprungliga mappstrukturen. Det kan även hantera befintliga WebP-bilder.

### Övriga ändringar

- Bildreferenserna i projektet uppdaterades till WebP-filer.
- Optimerade bilder kopierades till de mappar där applikationen hämtar sina bilder.
- Logotypen behölls i PNG-format eftersom WebP-versionen blev större än originalet.
- Favicon behölls i PNG-format.
- En separat mobilversion av hero-bilden skapades för skärmar upp till 800 pixlar.
- HTML-elementet `<picture>` används för att välja rätt hero-bild beroende på skärmens bredd.
- Hero-bilden förladdas med `rel="preload"` och `fetchpriority="high"`.
- Optimeringsskriptet sparades i `scripts/optimize-images.js` för framtida användning.
- Sharp installerades som ett utvecklingsberoende.

### Resultat – före och efter optimering

Följande tabell visar bildstorlekarna före optimeringsarbetet och de slutliga storlekarna efter optimeringen. Värdena är ungefärliga och varierar mellan enskilda bilder.

| Bildtyp        | Före optimering | Slutlig storlek |
| -------------- | --------------: | --------------: |
| Hero-bild      |  cirka 3 480 kB |    cirka 391 kB |
| Produktbilder  |  cirka 1 500 kB |  cirka 20–50 kB |
| Interiörbild   |  cirka 2 860 kB |     cirka 10 kB |
| Personalbilder |    cirka 770 kB |     cirka 60 kB |

### Logotyp och favicon

Logotypen behölls i PNG-format eftersom WebP-versionen blev större än originalbilden. Originalet var cirka 19,7 kB medan WebP-versionen blev cirka 28,5 kB.

Faviconen behölls också i PNG-format eftersom originalfilen redan var liten (cirka 26 kB). En konvertering till WebP bedömdes därför inte ge någon betydande prestandafördel.

### Slutkontroll

- Bilderna kontrollerades visuellt i webbläsaren.
- De optimerade bilderna användes i applikationen.
- Produktionsbygget genomfördes utan fel med `npm run build`.

## 4. Lazy Loading och bilddimensioner

Bilderna i applikationen har gåtts igenom för att förbättra laddningen och minska risken för layoutförskjutningar (Cumulative Layout Shift, CLS).

### Genomförda ändringar

- `width`- och `height`-attribut har lagts till på bilder för att reservera utrymme innan de laddas.
- `loading="lazy"` används på bilder som inte behöver laddas direkt vid sidvisning.
- Hero-bilden prioriteras med `loading="eager"` och `fetchPriority="high"`.
- Hero-bilden förladdas i dokumentets `<head>` för att göra den tillgänglig tidigare för webbläsaren.
- CSS använder anpassade bilddimensioner och `object-fit` där det behövs.
- Hero-bilden flyttades från CSS-bakgrund till ett vanligt bild-element för att kunna ange bilddimensioner och laddningsprioritet.
- En mobilanpassad hero-bild används genom `<picture>` och en mediaregel för mindre skärmar.
- Google Maps-iframe har en beskrivande `title` och anpassad laddningsinställning.

### Bilddimensioner

Följande bilddimensioner används för att ange attribut i JSX:

| Bildtyp         | Dimensioner |
| --------------- | ----------: |
| Hero-bild       | 2559 × 1564 |
| Mobil hero-bild | 1030 × 1564 |
| Produktbilder   | 1600 × 1200 |
| Interiörbild    |  1200 × 800 |
| Personalbilder  | 1000 × 1000 |
| Logotyp         |  1600 × 480 |

### Optimering av kampanjbanner och layoutstabilitet

Kampanjbannern visades tidigare med en fördröjning på 1,8 sekunder. Fördröjningen har nu tagits bort så att bannern visas direkt när sidan laddas.

Bannern har fortfarande en behållare med `min-height: 48px`. Den reserverar utrymme för bannern och hjälper till att hålla sidans layout stabil.

Bannern kan även stängas av besökaren utan att sidan behöver laddas om.

### Test av layoutstabilitet

Lighthouse användes för att mäta Cumulative Layout Shift (CLS) på startsidan med inställningen Mobile.

- **Ursprungligt uppmätt CLS:** 0,086
- **Slutligt uppmätt CLS:** 0,00
- **Googles gräns för ett bra resultat:** 0,10 eller lägre
- **Bedömning:** Utmärkt

För att minska layoutförskjutningar reserverades utrymme för kampanjbannern genom en behållare med `min-height: 48px`.

Kampanjbannern visades tidigare med en fördröjning på 1,8 sekunder. Fördröjningen togs bort så att bannern visas direkt när sidan laddas.

Efter ändringen genomfördes ett nytt Lighthouse-test. CLS-värdet blev 0,00, vilket innebär att ingen layoutförskjutning registrerades under testet.

Produktbildernas dimensioner kontrollerades även i Chrome DevTools. Webbläsaren reserverade utrymme för bilderna innan de laddades.

### Slutsats

Bilderna har fått angivna dimensioner och anpassade laddningsinställningar. En separat mobilversion av hero-bilden används för mindre skärmar.

Kampanjbannern visas direkt och har en reserverad behållare för att minska risken för layoutförskjutningar. Det slutliga CLS-värdet på 0,00 visar att sidan var visuellt stabil under Lighthouse-testet.

**Testdatum:** 2026-12-07

---

## 9. Tester och resultat

### Genomförda tester

- Produktionsbygget kontrollerades med `npm run build` utan fel.
- Bildstorlekar och laddningstider jämfördes med Chrome DevTools.
- Cache och Service Worker förbikopplades vid nätverkstesterna.
- Bilderna kontrollerades visuellt i webbläsaren.
- JavaScript-bundlens storlek jämfördes före och efter optimering.
- Lazy loading av sidor och recensioner verifierades genom produktionsbygget.
- Automatisk generering av startsidedata och produktrecensioner testades genom `prebuild`.
- Den lokala typsnittsladdningen kontrollerades efter att Google Fonts-förfrågningarna tagits bort.
- Hero-bildens mobilversion verifierades med webbläsarens `currentSrc` och bildens naturliga dimensioner.
- CLS jämfördes före och efter att kampanjbannern fick reserverat utrymme och fördröjningen togs bort.
- Lighthouse användes för att jämföra prestanda före och efter optimeringarna.

### Slutligt Lighthouse-resultat

Det slutliga testet genomfördes på mobil med emulerad Moto G Power, långsam 4G-anslutning och Lighthouse 13.5.0.

| Mätvärde                       | Slutligt resultat |
| ------------------------------ | ----------------: |
| Performance                    |                73 |
| First Contentful Paint (FCP)   |             2,0 s |
| Largest Contentful Paint (LCP) |             7,3 s |
| Total Blocking Time (TBT)      |            110 ms |
| Cumulative Layout Shift (CLS)  |              0,00 |
| Speed Index                    |             2,0 s |

Lighthouse visade även följande kvarvarande förbättringsmöjligheter:

- Uppskattade besparingar för bildleverans: cirka 471 KiB.
- Uppskattade besparingar för render-blockerande förfrågningar: cirka 450 ms.
- Uppskattade besparingar för oanvänd JavaScript: cirka 37 KiB.
- Sju långa uppgifter identifierades på huvudtråden.

Dessa värden är uppskattningar från Lighthouse och innebär inte att motsvarande mängd data alltid kan tas bort utan påverkan på funktionaliteten.

### Slutsats från testerna

Testerna visar att flera av optimeringarna har gett mätbara förbättringar.

Särskilt tydliga slutresultat är:

- Mindre bildfiler efter konvertering och komprimering.
- Minskade externa förfrågningar genom lokal typsnittsladdning.
- Minskad mängd JavaScript och recensionsdata som behöver laddas vid första sidvisningen.
- Lägre Total Blocking Time.
- CLS minskade från 0,086 till 0,00 efter optimeringen av kampanjbannern och sidans layout.

Lighthouse-resultat kan variera mellan körningar beroende på nätverk, webbläsare och testförhållanden. Mätvärdena ska därför ses som resultat från det genomförda sluttestet.

**Slutligt testdatum:** 2026-12-07

---

## 10. Sammanfattning

Frontendoptimeringarna har omfattat bildoptimering, lazy loading, JavaScript-optimering, koddelning, rendering och typsnittsladdning.

Bildoptimeringen med Sharp och WebP minskade filstorleken på bilderna betydligt jämfört med originalfilerna. En separat mobilversion av hero-bilden skapades för att bättre anpassa bildvisningen till mindre skärmar.

JavaScript-bundlen optimerades genom att onödiga beroenden togs bort, importer begränsades och koddelning infördes. I byggmätningen minskade huvudfilens gzip-storlek från 887,78 kB till 136,62 kB.

Recensionsdata rensades från dubbletter och minskade från 2 500 till 191 recensioner. Recensionerna laddas nu separat när de behövs, och startsidan använder förgenererad data för favoritprodukter och de senaste recensionerna.

Rendering och beräkningar har effektiviserats med bland annat `useMemo`. Den äldre statistiklösningen FikaTracker och dess jQuery-beroende har tagits bort.

Typsnitten laddas nu lokalt via Fontsource i stället för från Google Fonts. Detta minskar externa nätverksförfrågningar.

Kampanjbannern visas direkt utan fördröjning. En behållare med reserverad minsta höjd används för att minska risken för layoutförskjutningar. Det slutliga CLS-värdet blev 0,00.

Det slutliga Lighthouse-testet på mobil visade:

- Performance: 73
- FCP: 2,0 sekunder
- LCP: 7,3 sekunder
- TBT: 110 ms
- CLS: 0,00
- Speed Index: 2,0 sekunder

Produktionsbygget har genomförts utan fel efter ändringarna.

Tillgänglighetsförbättringar och SEO behandlas separat i projektet.
