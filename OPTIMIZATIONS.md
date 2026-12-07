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

Bilderna i applikationen har gåtts igenom för att förbättra laddningen och minska risken för layoutförskjutningar (Cumulative Layout Shift, CLS).

### Genomförda ändringar

- Angivna `width`- och `height`-attribut har lagts till på bilder baserade på deras faktiska bilddimensioner.
- `loading="lazy"` används på bilder som inte behöver laddas direkt vid sidvisning.
- Hero-bilden prioriteras med `loading="eager"` och `fetchPriority="high"`.
- Logotypen och andra viktiga bilder laddas med lämplig prioritet.
- CSS använder `height: auto` för att behålla bildernas proportioner.
- Hero-bilden flyttades från CSS-bakgrund till ett vanligt img-element för att kunna ange bilddimensioner och laddningsprioritet.
- Bildernas `alt`-attribut har kontrollerats och kompletterats där det behövdes.
- Google Maps-iframe har fått en beskrivande `title` och anpassad laddningsinställning.

### Bilddimensioner

Följande faktiska bilddimensioner användes för att ange attribut i JSX:

| Bildtyp        | Dimensioner |
| -------------- | ----------: |
| Hero-bild      | 2559 × 1564 |
| Produktbilder  | 1600 × 1200 |
| Interiörbild   |  1200 × 800 |
| Personalbilder | 1000 × 1000 |
| Logotyp        |  1600 × 480 |

### Test av layoutstabilitet

Lighthouse användes för att mäta Cumulative Layout Shift (CLS) på startsidan med inställningen Mobile.

- **Uppmätt CLS:** 0,086
- **Googles gräns för ett bra resultat:** 0,10 eller lägre
- **Bedömning:** Bra

Produktbildernas dimensioner kontrollerades även i Chrome DevTools. Webbläsaren reserverade rätt utrymme för bilderna innan de laddades.

Kampanjbannern behåller sin fördröjda visning på 1,8 sekunder som ett medvetet designval.

### Slutsats

Bilderna har fått angivna dimensioner och anpassade laddningsinställningar. Det uppmätta CLS-värdet ligger inom Googles rekommenderade nivå för ett bra resultat.

**Testdatum:** 2026-12-04

## 5. Optimering av JavaScript

En analys av produktionsbygget genomfördes för att identifiera stora JavaScript-filer, onödiga beroenden och kod som kunde optimeras.

### Inledande analys

Den ursprungliga JavaScript-bundlen hade följande storlek:

| Fil      |     Storlek |      Gzip |
| -------- | ----------: | --------: |
| index.js | 4 960,32 kB | 887,78 kB |

Analysen visade att hela Lucide React-bibliotekets ikonexporter importerades via en namespace-import, trots att applikationen bara använde ett begränsat antal ikoner.

Även Lodash och Moment bidrog med funktionalitet som i flera fall kunde ersättas med inbyggda JavaScript-funktioner.

### Genomförda optimeringar

- Lucide React ändrades från en namespace-import av biblioteket till explicita importer av de ikoner som faktiskt används.
- Lodash togs bort och dess funktioner ersattes med inbyggda JavaScript-metoder, exempelvis `map`, `filter`, `reduce` och `sort`.
- Moment togs bort. Datum- och tidsformatering ersattes med `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat` och vanliga JavaScript-funktioner.
- Chart.js ändrades från automatisk import av alla funktioner till registrering av endast de diagramkomponenter och funktioner som används.
- Onödigt stora recensionsimporter på startsidan och produktsidorna ersattes med dynamisk laddning och förgenererad data.

### Resultat

Efter optimeringarna hade de viktigaste JavaScript-filerna följande storlek:

| Fil        |     Storlek |      Gzip |
| ---------- | ----------: | --------: |
| index.js   |   683,92 kB | 136,62 kB |
| About.js   |   357,08 kB |  89,40 kB |
| Home.js    |     9,35 kB |   2,61 kB |
| Product.js |     4,65 kB |   1,38 kB |
| reviews.js | 1 091,51 kB | 207,21 kB |

Den ursprungliga huvudfilen minskade från 887,78 kB till 136,62 kB gzip.

Det motsvarar en minskning på cirka 84,6 % för huvudfilen.

Recensionsfilen är fortfarande relativt stor, men laddas nu separat när den behövs i stället för att ingå i startsidans eller produktsidans första JavaScript-fil.

Observera att jämförelsen avser storleken på huvudfilen före och efter optimering. Efter koddelningen är JavaScript fördelat på flera filer.

Vites bygginställning `minify: false` behölls under arbetet. Därför används gzip-storlekarna som huvudsakligt jämförelsemått.

## 6. Koddelning (Code Splitting)

För att minska mängden JavaScript som behöver laddas vid första sidvisningen infördes koddelning med React.lazy och Suspense.

### Lazy loading av sidor

Sidkomponenterna ändrades från statiska importer till dynamiska importer med `React.lazy`.

Det innebär att JavaScript för en sida laddas först när användaren besöker den aktuella rutten.

En Suspense-komponent används för att visa ett laddningsmeddelande medan sidans kod hämtas.

### Optimering av recensionsdata

Projektet innehåller 2 500 recensioner i en JSON-fil på cirka 1,17 MB.

Tidigare laddades recensionerna även på startsidan för att beräkna favoritprodukter och visa de senaste recensionerna.

Detta ändrades genom att:

- Ett Node.js-skript skapades i `scripts/generate-home-data.js`.
- Skriptet beräknar favoritprodukter och hämtar ut de tre senaste recensionerna.
- Resultatet sparas i `src/data/home-data.json`.
- Ett `prebuild`-kommando lades till i `package.json`, så att startsidedatan genereras automatiskt före varje produktionsbygge.
- Startsidan använder den mindre förgenererade JSON-filen i stället för att läsa in alla recensioner.
- Produktsidan använder dynamisk import för att hämta hela recensionsfilen först när en produktsida öppnas.

### Resultat

Före ändringen innehöll `Product.js` hela recensionsdatan och var 208,68 kB gzip.

Efter ändringen blev resultatet:

| Fil        |           Före |        Efter |
| ---------- | -------------: | -----------: |
| Product.js | 208,68 kB gzip | 1,38 kB gzip |
| Home.js    |   2,30 kB gzip | 2,61 kB gzip |

Recensionsfilen skapades som en separat fil på 207,21 kB gzip.

Det innebär att `Product.js` minskade med cirka 99,3 %.

### Slutsats

Koddelningen gör att besökaren inte behöver ladda JavaScript och recensionsdata för sidor som inte besöks.

Tillsammans med förgenereringen av startsidedatan minskar detta mängden JavaScript som behöver hämtas vid första sidvisningen.

## 7. Rendering och typsnitt

_To be completed._

Dokumentera:

- Förbättringar av rendering.
- Optimerade beräkningar och memoization.
- Förbättringar av typsnittsladdning.
- Eventuella onödiga fontförfrågningar som tagits bort.

## 8. Tillgänglighet

Arbetet med tillgänglighet har fokuserat på semantisk HTML, tangentbordsnavigering, synliga fokusmarkeringar, formulär, tillgängliga namn och färgkontrast.

### Semantisk HTML och struktur

HTML-strukturen förbättrades för att göra webbplatsen lättare att förstå och navigera med hjälpmedel.

- Semantiska element som `header`, `nav`, `main`, `footer`, `section` och `article` används där de passar.
- Sidornas rubriker har strukturerats med tydligare rubriknivåer.
- Bilder med innehåll har beskrivande alt-texter. Dekorativa bilder har tom alt-text.
- Webbplatsens språk har angetts till svenska (`lang="sv"`).
- Begränsningar som hindrade användaren från att zooma har tagits bort.

### Tangentbordsnavigering och fokus

Interaktiva element har förbättrats för att fungera med tangentbord.

- Klickbara `div`- och `span`-element har ersatts med semantiska knappar eller länkar där det behövts.
- Tangentbordsnavigering med Tab och Shift + Tab har testats manuellt.
- Fokusmarkeringar har gjorts tydligare med `:focus-visible`.
- Ett problem upptäcktes där fokusmarkeringen i footern hade samma färg som bakgrunden och därför var svår att se.
- Problemet åtgärdades genom att ge länkarna i footern en vit fokusmarkering med tydlig kontrast mot den bruna bakgrunden.
- Mobilmenyn och andra interaktiva kontroller har fått tydligare tillgängliga tillstånd.

### Formulär och tillgängliga namn

Formulär och knappar har förbättrats för att fungera bättre med hjälpmedel.

- Formulärfält har fått kopplade etiketter (`label`).
- Unika ID:n har lagts till för formulärfält.
- E-postfält använder rätt inmatningstyp.
- Knappar och ikonlänkar har fått beskrivande tillgängliga namn med exempelvis `aria-label`.
- Dynamiska bekräftelsemeddelanden använder `role="status"`.
- Produktlänkar har fått unika beskrivningar så att det blir tydligare vilken produkt länken leder till.

### Färgkontrast

Färgkombinationerna i projektets CSS har granskats med en kontrastkontroll enligt WCAG 2.1 AA.

För normal text är riktvärdet minst 4,5:1.

| Text och bakgrund      | Kontrast | Resultat         |
| ---------------------- | -------: | ---------------- |
| `#4a3b30` på `#f8f1e7` |   9,56:1 | Godkänd          |
| `#75685b` på `#f8f1e7` |   4,82:1 | Godkänd          |
| `#75685b` på `#fffdf9` |   5,32:1 | Godkänd          |
| `#80552f` på `#f8f1e7` |   5,75:1 | Godkänd          |
| `#fffdf9` på `#8a4f27` |   6,40:1 | Godkänd          |
| `#f0dfce` på `#6b4226` |   6,64:1 | Godkänd          |
| `#75685b` på `#efe3d0` |   4,26:1 | Under riktvärdet |

Den sista kombinationen klarar inte riktvärdet för normal text. Den används dock inte i gränssnittet och därför behövdes ingen CSS-ändring.

### Axe DevTools – Automatisk tillgänglighetskontroll

Axe DevTools användes för att testa fem sidor:

- Startsidan (`/`)
- Menyn (`/meny`)
- Produktsidan (`/meny/cafe-latte`)
- Kontaktsidan (`/kontakt`)
- Varukorgen (`/varukorg`)

**Resultat för samtliga fem sidor:**

| Typ av problem      | Antal |
| ------------------- | ----: |
| Automatiska problem |     0 |
| Critical            |     0 |
| Serious             |     0 |
| Moderate            |     0 |
| Minor               |     0 |
| Totalt              |     0 |

Axe DevTools rapporterade inga automatiskt upptäckbara tillgänglighetsproblem på någon av de testade sidorna enligt WCAG 2.1 AA.

### Slutsats

Tillgänglighetsarbetet har förbättrat webbplatsens semantiska struktur, tangentbordsnavigering, fokusmarkeringar, formulär och färgkontrast.

De manuella testerna bekräftade att tangentbordsnavigeringen fungerar och att fokusmarkeringarna är synliga, även i footern efter att problemet där åtgärdats.

Axe DevTools rapporterade noll automatiska problem på samtliga fem testade sidor.

Automatiska verktyg kompletterar manuella tester men kan inte upptäcka alla tillgänglighetsproblem. Därför har både automatiska och manuella kontroller använts.

## 9. Tester och resultat

### Genomförda tester

- Produktionsbygget kontrollerades med `npm run build` utan fel.
- Bildstorlekar och laddningstider jämfördes med Chrome DevTools.
- Cache och Service Worker förbikopplades vid nätverkstesterna.
- Bilderna kontrollerades visuellt i webbläsaren.
- JavaScript-bundlens storlek jämfördes före och efter optimering.
- Lazy loading av sidor och recensioner verifierades genom produktionsbygget.
- Automatisk generering av startsidedata testades genom `prebuild`.
- Färgkontrasterna kontrollerades mot WCAG 2.1 AA.
- Axe DevTools kördes på startsidan, menyn, produktsidan, kontaktsidan och varukorgen. Samtliga sidor fick 0 automatiska problem.
- Manuell kontroll av tangentbordsnavigering med Tab och Shift + Tab genomfördes.
- Fokusmarkeringarna kontrollerades och förbättrades, bland annat i footern där fokusmarkeringen tidigare hade för låg synlighet.

## 10. Sammanfattning

Frontendoptimeringarna har omfattat bildoptimering, lazy loading, JavaScript-optimering och koddelning.

Bildoptimeringen med Sharp och WebP resulterade i mindre bildfiler och kortare uppmätta laddningstider.

JavaScript-bundlen optimerades genom att onödiga beroenden togs bort, importer begränsades och koddelning infördes. Huvudfilens gzip-storlek minskade med cirka 84,6 % jämfört med den ursprungliga versionen.

Recensionsdata laddas nu separat när den behövs, och startsidans favoritprodukter genereras automatiskt inför produktionsbygget.

Produktionsbygget har genomförts utan fel efter ändringarna.

Tillgängligheten har förbättrats genom semantisk HTML, tydligare fokusmarkeringar, förbättrade formulär och beskrivande tillgängliga namn för interaktiva element. Färgkontrasterna har granskats och axe DevTools rapporterade 0 automatiska problem på samtliga fem testade sidor. Manuell tangentbordstestning med Tab och Shift + Tab har också genomförts.

Ytterligare prestandatester med Lighthouse återstår.
