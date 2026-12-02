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
- Favicon behölls i PNG-format.
- Optimeringsskriptet sparades i `scripts/optimize-images.js` för framtida användning.

### Resultat

- Bildfilernas storlek minskade avsevärt.
- Alla bilder kontrollerades visuellt i webbläsaren.
- Inga märkbara kvalitetsproblem upptäcktes.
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

Dokumentera:

- Resultat från produktionsbygget.
- Lighthouse-resultat för prestanda, om sådana har mätts.
- Resultat från tillgänglighetstester.
- Jämförelser av filstorlekar före och efter optimering.
- Eventuella kvarstående problem.

## 10. Sammanfattning

_To be completed när samtliga frontendoptimeringar har genomförts._
