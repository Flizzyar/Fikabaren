# Frontendoptimeringar – Fikabaren

## 1. Översikt

Detta dokument beskriver prestanda- och tillgänglighetsförbättringar som genomförts i Fikabarens React/Vite-applikation.

Målet har varit att förbättra:

- Bildoptimering och laddning.
- JavaScript-storlek och koddelning.
- Rendering och typsnittsladdning.
- Sidornas visuella stabilitet (CLS).
- Tillgänglighet och användarvänlighet.

## 2. Inledande analys

Den inledande analysen identifierade flera förbättringsområden:

- Stora bildfiler och avsaknad av responsiva bildversioner.
- Bilder utan angivna dimensioner och anpassad lazy loading.
- Statiska importer av alla sidkomponenter.
- Onödiga JavaScript-beroenden.
- Stora mängder recensionsdata som laddades av frontend.
- Externa förfrågningar för typsnitt via Google Fonts.
- Onödiga beräkningar vid rendering.
- Layoutförskjutningar när innehåll visades efter en fördröjning.
- Brister i tangentbordsfokus och tillgänglighet.

## 3. Bildoptimering

Stora JPG- och PNG-bilder konverterades till WebP för att minska filstorleken och mängden data som behöver överföras.

### Genomförda optimeringar

Ett Node.js-skript med Sharp skapades för att automatisera bildoptimeringen.

Följande inställningar används:

- Hero-bild: maximal storlek 2560 × 1564 pixlar, WebP-kvalitet 80.
- Produktbilder: maximal storlek 1920 × 1200 pixlar, WebP-kvalitet 80.
- Personal- och interiörbilder: maximal storlek 1200 × 1200 pixlar, WebP-kvalitet 85.

Övriga ändringar:

- Bildreferenser uppdaterades till WebP.
- En separat mobilversion av hero-bilden skapades.
- `<picture>` används för att välja bild efter skärmbredd.
- Hero-bilden prioriteras med preload och hög laddningsprioritet.
- Logotyp och favicon behölls i PNG-format.
- Skriptet sparades i `scripts/optimize-images.js`.
- Sharp installerades som utvecklingsberoende.

### Resultat – bildmätning

Bilderna jämfördes i Chrome DevTools under Network med cache avstängd. Båda versionerna testades som produktionsbyggen.

| Bildtyp       |   Baseline |    Optimerad |  Minskning |
| ------------- | ---------: | -----------: | ---------: |
| Hero          |   2 030 kB |       401 kB |     80,2 % |
| Produktbilder | 108–117 kB | 24,6–49,5 kB | ca 57–77 % |

**Resultat:** Hero-bilden och produktbilderna blev betydligt mindre efter optimeringen. Det minskar mängden data som behöver överföras till webbläsaren.

Laddningstiderna varierade mellan mätningarna och används därför inte som ett säkert jämförelsemått.

## 4. Lazy Loading och layoutstabilitet

Bilderna har gåtts igenom för att förbättra laddningen och minska risken för layoutförskjutningar.

### Genomförda ändringar

- `width` och `height` har lagts till på bilder för att reservera utrymme innan de laddas.
- `loading="lazy"` används på bilder som inte behöver visas direkt.
- Hero-bilden använder `loading="eager"` och `fetchPriority="high"`.
- Hero-bilden förladdas via `rel="preload"`.
- CSS använder `object-fit` där det behövs.
- Hero-bilden använder `<picture>` för en separat mobilversion.
- Google Maps-iframe har en beskrivande `title` och anpassad laddningsinställning.

### Bilddimensioner

| Bildtyp        | Dimensioner |
| -------------- | ----------: |
| Hero           | 2559 × 1564 |
| Mobil hero     | 1030 × 1564 |
| Produktbilder  | 1600 × 1200 |
| Interiör       |  1200 × 800 |
| Personalbilder | 1000 × 1000 |
| Logotyp        |  1600 × 480 |

### Kampanjbanner och CLS

Kampanjbannern visades tidigare med en fördröjning på 1,8 sekunder. Fördröjningen togs bort så att bannern visas direkt.

En behållare med `min-height: 48px` reserverar utrymme för bannern. Den kan även stängas av utan att sidan behöver laddas om.

### Resultat

Lighthouse användes för att mäta CLS på startsidan med mobilinställningar.

- Ursprungligt CLS: 0,086.
- Slutligt CLS: 0,00.
- Gränsen för ett bra resultat enligt Google: högst 0,10.

Det slutliga testet registrerade ingen layoutförskjutning.

## 5. JavaScript-optimering

JavaScript analyserades för att minska mängden kod som behöver laddas och köras.

### Genomförda ändringar

- Lucide-importer begränsades till de ikoner som faktiskt används.
- Lodash ersattes med inbyggda JavaScript-metoder.
- Moment ersattes med `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat` och inbyggd JavaScript-funktionalitet.
- Chart.js begränsades till nödvändiga komponenter.
- Äldre FikaTracker och dess jQuery-beroende togs bort.

### Resultat

Huvudfilens storlek minskade från 4 960,32 kB till 683,92 kB.

| Huvudfil     |        Före |     Efter |
| ------------ | ----------: | --------: |
| Okomprimerad | 4 960,32 kB | 683,92 kB |
| Gzip         |   887,78 kB | 136,62 kB |

Det motsvarar en minskning av huvudfilens gzip-storlek med cirka 84,6 %.

## 6. Koddelning och recensionsdata

Koddelning infördes med `React.lazy` och `Suspense` så att sidkomponenter kan laddas när de behövs i stället för att allt behöver ingå i den första JavaScript-laddningen.

Även recensionsdatan delades upp för att undvika att alla recensioner behöver laddas på varje sida.

### Genomförda ändringar

- Sidkomponenter laddas dynamiskt.
- Recensionsdata flyttades till separat laddning för produktsidor.
- Ett skript, `scripts/generate-home-data.js`, skapades för att generera en mindre datamängd till startsidan.
- `prebuild` används för att skapa startsidedata inför produktionsbygget.
- Startsidan använder `src/data/home-data.json` för favoritprodukter och de senaste recensionerna.
- Produktsidorna laddar recensionerna separat och hämtar endast recensionerna som hör till den aktuella produkten.

### Resultat

Startsidan behöver inte ladda hela recensionsdatamängden. Den använder i stället en mindre, förgenererad datafil med det innehåll som behövs där.

På produktsidorna laddas recensionerna separat. Varje produktsida hämtar därmed endast sina egna recensioner i stället för att ladda recensioner för samtliga produkter.

Produktkod och recensionsdata delas upp i separata filer. Den uppmätta gzip-storleken för produktfilen minskade från 208,68 kB till 1,38 kB, medan recensionerna laddas i en separat fil.

Det minskar mängden JavaScript och data som behöver hämtas vid den initiala sidladdningen och gör att onödig recensionsdata inte behöver laddas för den aktuella sidan.

## 7. Rendering och typsnitt

Rendering och beräkningar har effektiviserats för att undvika onödigt arbete.

### Genomförda ändringar

- `useMemo` används för att undvika att vissa beräkningar görs om i onödan.
- Startsidedata förbereds genom ett byggskript.
- Äldre och onödiga beroenden har tagits bort.
- Google Fonts har ersatts med lokalt laddade typsnitt via Fontsource.

### Resultat

Lokala typsnitt minskar behovet av externa förfrågningar till Google Fonts. Förgenererad startsidedata och effektivare beräkningar minskar även onödigt arbete vid sidvisning.

## 8. Tillgänglighet

Tillgänglighetsförbättringar genomfördes för att göra applikationen enklare att använda med tangentbord och hjälpmedel.

### Genomförda ändringar

- Semantisk HTML används för sidornas struktur.
- Bilder har relevanta alt-texter där de förmedlar information.
- Tangentbordsfokus har förbättrats med `:focus-visible`.
- Tydliga fokusmarkeringar används på interaktiva element.
- Footerns fokusmarkering anpassades med en ljus kontur för bättre synlighet mot den mörka bakgrunden.
- Länkbeskrivningar har förtydligats där flera länkar tidigare hade samma text. Produktlänkarna använder bland annat unika `aria-label`-beskrivningar.

### Tester

Axe DevTools användes på följande sidor:

- Startsidan (`/`)
- Menyn (`/meny`)
- Produktsidan (`/meny/cafe-latte`)
- Kontaktsidan (`/kontakt`)
- Varukorgen (`/varukorg`)

**Resultat:** 0 rapporterade Axe-problem på samtliga fem sidor.

Manuell tangentbordstestning genomfördes med Tab och Shift + Tab. Fokusmarkeringarna kontrollerades och footerns fokusutseende justerades.

Färgkontraster kontrollerades också mot WCAG:s krav för normal text. De kontrollerade färgkombinationerna klarade kontrastkraven.

## 9. Tester och resultat

### Genomförda tester

- Produktionsbygget kontrollerades med `npm run build`.
- Bildstorlekar jämfördes i Chrome DevTools.
- Cache stängdes av vid bildmätningarna.
- JavaScript-bundlens storlek jämfördes före och efter optimering.
- Koddelning och laddning av recensionsdata kontrollerades.
- Lokala typsnitt kontrollerades i webbläsaren.
- Hero-bildens mobilversion kontrollerades med `currentSrc` och naturliga bilddimensioner.
- CLS jämfördes före och efter ändringarna.
- Axe DevTools användes på fem sidor.
- Tangentbordsnavigering testades manuellt.

### Slutligt Lighthouse-resultat

Det slutliga Lighthouse-testet genomfördes på mobil med emulerad Moto G Power, långsam 4G-anslutning och Lighthouse 13.5.0.

| Mätvärde                       | Resultat |
| ------------------------------ | -------: |
| Performance                    |       73 |
| First Contentful Paint (FCP)   |    2,0 s |
| Largest Contentful Paint (LCP) |    7,3 s |
| Total Blocking Time (TBT)      |   110 ms |
| Cumulative Layout Shift (CLS)  |     0,00 |
| Speed Index                    |    2,0 s |

Lighthouse visade även följande möjliga förbättringar:

- Bildleverans: uppskattad besparing cirka 471 KiB.
- Render-blockerande resurser: cirka 450 ms.
- Oanvänd JavaScript: cirka 37 KiB.
- Sju långa uppgifter på huvudtråden.

### Kvarvarande mätarbete

Lighthouse-resultatet ovan är från en enskild körning, inte medianen av fem körningar.

För att slutföra uppgiftens fullständiga mätkrav återstår:

- Fem Lighthouse-körningar per sida.
- Mätning av minst tre sidor, inklusive startsidan.
- Jämförelse av medianvärden för baseline och optimerad version.
- Dokumentation av kalla och varma cachemätningar.
- Kontroll och dokumentation av HTTP-headers för cache och komprimering.

## 10. Sammanfattning

Fikabaren har optimerats genom bildkomprimering, lazy loading, JavaScript-optimering, koddelning, effektivare rendering och lokal typsnittsladdning.

De tydligaste resultaten är:

- Hero-bildens överförda storlek minskade från 2 030 kB till 401 kB, cirka 80,2 %.
- Produktbilderna minskade med cirka 57–77 % i de jämförda mätningarna.
- Huvudfilens gzip-storlek minskade med cirka 84,6 %.
- Startsidan använder en mindre, förgenererad datamängd.
- Produktsidorna laddar endast recensionerna som hör till respektive produkt.
- Lokala typsnitt ersatte externa Google Fonts-förfrågningar.
- CLS minskade från 0,086 till 0,00.
- Axe DevTools rapporterade 0 problem på de fem testade sidorna.

Det slutliga Lighthouse-testet visade Performance 73, FCP 2,0 sekunder, LCP 7,3 sekunder, TBT 110 ms och CLS 0,00.

Optimeringarna har gett tydliga förbättringar, men ytterligare Lighthouse-mätningar och kontroll av HTTP-cache och komprimering behövs för att verifiera hela projektets prestandamål.
