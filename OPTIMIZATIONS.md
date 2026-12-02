# Frontendoptimeringar – Fikabaren

## 1. Översikt

Detta dokument beskriver de prestanda- och tillgänglighetsförbättringar som genomförs i Fikabarens React/Vite-applikation.

Målet är att förbättra:

- Sidornas laddningstid.
- Bildladdning och bildhantering.
- Storleken på JavaScript-filer.
- Effektiviteten vid rendering.
- Tillgängligheten.
- Tangentbordsnavigeringen.

## 2. Inledande analys

Den inledande analysen av projektet identifierade flera områden som kunde förbättras:

- Stora bildfiler och avsaknad av responsiva bildformat.
- Bilder som saknade angivna dimensioner och lazy loading.
- Statiska importer av alla sidkomponenter.
- Onödiga beräkningar vid rendering av komponenter.
- Stora mängder recensionsdata som laddas av frontend.
- Flera fontförfrågningar.
- Bilder som saknade alt-attribut.
- Avsaknad av synliga fokusmarkeringar för tangentbordsnavigering.
- Interaktiva element som saknade semantisk HTML.

## 3. Bildoptimering

Stora JPG- och PNG-bilder konverterades till WebP för att minska filstorleken och förbättra laddningstiderna.

### Ursprungliga bilder

Den ursprungliga bildsamlingen innehöll cirka 27 MB bilder, bland annat:

- Hero-bild: 3,48 MB (3600 × 2200 pixlar).
- Interiörbild: 2,86 MB (2400 × 1600 pixlar).
- Produktbilder: cirka 1,5 MB styck (1600 × 1200 pixlar).
- Personalbilder: cirka 0,77 MB styck (1000 × 1000 pixlar).

### Genomförda optimeringar

Ett Node.js-skript med hjälp av Sharp skapades för att automatisera bildoptimeringen.

Följande inställningar användes:

- Hero-bilden: maximal storlek 2560 × 1564 pixlar och WebP-kvalitet 95.
- Produktbilder: maximal storlek 1920 × 1200 pixlar och WebP-kvalitet 80.
- Personalbilder och interiörbilder: maximal storlek 1200 × 1200 pixlar och WebP-kvalitet 85.

Skriptet sparar bilderna i WebP-format och behåller den ursprungliga mappstrukturen.

### Övriga ändringar

- Bildreferenserna i projektet uppdaterades till WebP-filer.
- Gamla JPG- och PNG-bilder togs bort efter att de nya bilderna hade kontrollerats.
- Logotypen behölls i PNG-format eftersom den gav en mindre filstorlek än WebP-versionen.
- Favicon behölls i PNG-format.
- Optimeringsskriptet sparades i `scripts/optimize-images.js` för framtida användning.
- Sharp installerades som ett utvecklingsberoende.

### Resultat – filstorlek

Följande jämförelse gjordes mellan den gamla och den optimerade versionen:

| Bildtyp       | Före optimering | Efter optimering |
| ------------- | --------------: | ---------------: |
| Produktbilder |      108–117 kB |         48–61 kB |
| Hero-bild     |        2 029 kB |         1 288 kB |
| Interiörbild  |          195 kB |           9,8 kB |

Den uppmätta minskningen av filstorleken var:

- Produktbilder: cirka 44–59 %.
- Hero-bild: cirka 36,5 %.
- Interiörbild: cirka 95 %.

### Resultat – laddningstid

Bildladdningen testades med Chrome DevTools Network-panel. Cache var avstängd och Service Worker förbikopplad under testerna.

| Bildtyp       |    Före optimering | Efter optimering |
| ------------- | -----------------: | ---------------: |
| Produktbilder | cirka 964–1 130 ms |         24–61 ms |
| Hero-bild     |             803 ms |            96 ms |
| Interiörbild  |           1 150 ms |            53 ms |
| Logotyp (PNG) |             884 ms |            23 ms |

Mätningarna visar förbättrade laddningstider efter optimeringen.

Laddningstiderna kan variera beroende på nätverk, webbläsare och serverförhållanden. Resultaten ska därför ses som mätvärden från de genomförda testerna.

### Logotyp och favicon

Logotypen behölls i PNG-format eftersom den optimerade WebP-versionen blev större än originalbilden i PNG-format. Originalet var cirka 19,7 kB medan WebP-versionen blev cirka 28,5 kB.
Därför valdes PNG för logotypen för att undvika en onödig ökning av filstorleken. Övriga bilder konverterades till WebP eftersom det gav mindre filer.

Faviconen behölls också i PNG-format eftersom originalfilen redan var liten (cirka 26 kB). En konvertering till WebP bedömdes därför inte ge någon betydande prestandafördel.

### Slutkontroll

- Alla bilder kontrollerades visuellt i webbläsaren.
- Inga märkbara kvalitetsproblem upptäcktes.
- Gamla bildfiler togs bort efter verifiering.
- Produktionsbygget genomfördes utan fel med `npm run build`.

## 4. Lazy Loading och bilddimensioner

_To be completed._

Dokumentera:

- Vilka bilder som använder lazy loading.
- Vilka bilder som har angiven bredd och höjd.
- Vilka bilder som prioriteras vid den första sidladdningen.
- Eventuella förbättringar av layoutens stabilitet.

## 5. Optimering av JavaScript

_To be completed._

Dokumentera:

- Ursprunglig storlek på JavaScript-filerna.
- Onödiga beroenden som tagits bort, om några.
- Ändringar i Vites byggkonfiguration.
- JavaScript-filernas storlek efter optimering.

## 6. Koddelning (Code Splitting)

_To be completed._

Dokumentera:

- Vilka rutter som använder lazy loading.
- Implementering av React.lazy och Suspense.
- Förändringar i hur mycket JavaScript som laddas initialt.

## 7. Rendering och typsnitt

_To be completed._

Dokumentera:

- Förbättringar av rendering.
- Optimerade beräkningar och memoization.
- Förbättringar av typsnittsladdning.
- Eventuella onödiga fontförfrågningar som tagits bort.

## 8. Tillgänglighetsförbättringar

_To be completed._

Dokumentera:

- Förbättringar av semantisk HTML.
- Alt-attribut för bilder.
- Tangentbordsnavigering.
- Fokusmarkeringar.
- Formuläretiketter och tillgängliga kontroller.

## 9. Tester och resultat

### Genomförda tester

- Produktionsbygget kontrollerades med `npm run build` utan fel.
- Bilderna testades visuellt i webbläsaren.
- Bildstorlekar och laddningstider jämfördes med Chrome DevTools.
- Cache och Service Worker förbikopplades vid nätverkstesterna.

### Kvarstående tester

- Lighthouse-resultat för prestanda.
- Tillgänglighetstester.
- Jämförelse av JavaScript-bundle före och efter optimering.

## 10. Sammanfattning

Bildoptimeringen har genomförts med hjälp av Sharp och WebP-formatet.

Resultatet blev mindre bildfiler och betydligt kortare uppmätta laddningstider. Alla bilder kontrollerades visuellt och produktionsbygget genomfördes utan fel.

Övriga frontendoptimeringar dokumenteras efter hand som de genomförs.
