# Produktionsoptimering – Fikabaren

## 1. Översikt

Syftet med projektet har varit att förbättra webbplatsens prestanda, laddningstider och tillgänglighet genom att optimera bilder, JavaScript, resurshantering och rendering.

Arbetet har genomförts stegvis. Först skapades en baseline-version som används som jämförelse. Därefter genomfördes optimeringar i separata utvecklingsgrenar och integrerades i den produktionsoptimerade versionen.

Projektet innehåller bland annat:

- Konvertering och komprimering av bilder till WebP.
- Responsiva bilder för olika skärmstorlekar.
- Lazy loading och prioritering av viktiga resurser.
- Minskning och uppdelning av JavaScript.
- Borttagning av onödiga beroenden och kod.
- Lokal laddning av typsnitt.
- Förbättrad layoutstabilitet.
- Förbättringar av tangentbordsnavigering, fokusmarkeringar och kontrast.
- Tillgänglighetstester med axe DevTools.

## 2. Baseline och initial analys

Baseline-versionen representerar webbplatsens ursprungliga skick innan produktionsoptimeringarna genomfördes.

Den används som jämförelse för att kunna bedöma effekten av förändringarna.

### Identifierade problem

Vid den initiala analysen identifierades bland annat:

- Stora bildfiler som ökade överförd datamängd.
- Bilder som inte var anpassade för olika skärmstorlekar.
- En relativt stor JavaScript-bundle.
- Onödiga eller tunga JavaScript-beroenden.
- Resurser som kunde laddas mer effektivt.
- Risk för layoutförskjutningar när innehåll laddades.
- Förbättringsbehov inom tangentbordsnavigering och synlig fokusmarkering.

Baseline-versionen finns i Git på grenen `baseline` och är märkt med taggen `v0.1.0-baseline`.

Den optimerade versionen finns på `main` och är märkt med taggen `v1.0.0`.

## 3. Bildoptimering

### 3.1 Konvertering till WebP

De ursprungliga bilderna var huvudsakligen i PNG- och JPG-format. Dessa konverterades till WebP med hjälp av Sharp.

WebP valdes eftersom formatet ofta ger mindre filer än traditionella bildformat samtidigt som bildkvaliteten kan behållas på en bra nivå.

Optimeringsskriptet använder olika kvalitetsinställningar beroende på bildtyp:

- Hero-bild: kvalitet 95.
- Produktbilder: kvalitet 80.
- Övriga bilder: kvalitet 85.

Skriptet använder även storleksbegränsningar för bilderna:

- Hero-bild: maximalt 2560 × 1564 px.
- Produktbilder: maximalt 1920 × 1200 px.
- Övriga bilder: maximalt 1200 × 1200 px.

Bilderna skalas med `withoutEnlargement`, vilket innebär att mindre bilder inte förstoras i onödan.

Logotypen behölls i PNG-format eftersom den filen var mindre än den jämförda WebP-versionen.

### 3.2 Ytterligare komprimering

I en senare optimeringsomgång komprimerades flera av de redan konverterade WebP-bilderna ytterligare.

Git-committen `def3d5b` visar bland annat följande förändringar:

| Bild     |     Före |   Efter |
| -------- | -------: | ------: |
| Hero     | 1 257 kB |  401 kB |
| Interiör |   9,5 kB |  8,6 kB |
| Team 1   |  65,6 kB | 62,6 kB |
| Team 2   |  66,1 kB | 63,1 kB |
| Team 3   |  66,2 kB | 63,1 kB |
| Team 4   |  65,6 kB | 62,6 kB |

Även produktbilderna komprimerades ytterligare. De flesta minskade från ungefär 48–61 kB till ungefär 24–33 kB. Semla-bilden minskade från cirka 59,5 kB till 49,2 kB.

### 3.3 Resultat från bildfilerna

Jämförelsen mellan ursprungliga bildfiler och de optimerade bildfilerna visar en stor minskning av den totala filstorleken.

För de jämförda bilderna minskade den sammanlagda storleken från ungefär 28 MB till ungefär 2,1 MB.

Det motsvarar en minskning på cirka 92 procent.

Detta är en jämförelse av filstorlekar i projektet och ska inte förväxlas med uppmätt överförd datamängd i webbläsaren.

### 3.4 Jämförelse i Chrome DevTools

I Chrome DevTools Network jämfördes även bildöverföringen mellan baseline och den optimerade versionen.

Några exempel på matchade bilder:

| Bild            | Baseline | Optimerad | Minskning |
| --------------- | -------: | --------: | --------: |
| Hero            |  2030 kB |    401 kB |   ca 80 % |
| Bryggkaffe      |   108 kB |   26,6 kB |   ca 75 % |
| Café latte      |   111 kB |   28,6 kB |   ca 74 % |
| Chokladboll     |   117 kB |   33,6 kB |   ca 71 % |
| Kanelbulle      |   115 kB |   30,8 kB |   ca 73 % |
| Kardemummabulle |   112 kB |   29,4 kB |   ca 74 % |
| Kladdkaka       |   109 kB |   24,6 kB |   ca 77 % |
| Semla           |   116 kB |   49,5 kB |   ca 57 % |

Resultaten visar att de matchade produktbilderna minskade med ungefär 57–77 procent i den uppmätta överföringen.

Mätvärdena gäller de bilder som kunde matchas mellan mätningarna. De ska därför inte betraktas som en fullständig jämförelse av samtliga bilder på webbplatsen.

## 4. Responsiva bilder och laddning

### 4.1 Separat hero-bild för mobil

För att undvika att mobila enheter behöver ladda den större desktopbilden skapades en separat mobilversion:

- `hero.webp`: cirka 401 kB.
- `hero-mobile.webp`: cirka 164 kB.

Implementeringen använder HTML-elementet `<picture>` och `<source>` med en media query.

Vid skärmbredder upp till 800 px kan webbläsaren välja mobilbilden. För större skärmar används desktopbilden som fallback i `<img>`-elementet.

Detta gör att rätt bildresurs kan väljas utifrån skärmstorlek och minskar onödig dataöverföring på mobila enheter.

### 4.2 Lazy loading och prioritering

Bilder som inte behöver visas direkt kan laddas senare med lazy loading.

Det minskar mängden resurser som behöver hämtas vid den första sidladdningen.

Den viktigaste hero-bilden prioriteras däremot eftersom den visas direkt och kan påverka Largest Contentful Paint (LCP).

För viktiga resurser används även preload där det är lämpligt.

Bilder bör ha angivna dimensioner eller en reserverad bildyta för att minska risken för layoutförskjutningar när de laddas.

## 5. JavaScript-optimering

### 5.1 Minskning av JavaScript

Den ursprungliga JavaScript-bundlen var stor och innehöll flera beroenden som kunde ersättas med enklare lösningar.

Följande förändringar genomfördes:

- Lucide-ikoner importerades individuellt i stället för att använda ett helt ikonbibliotek.
- Lodash ersattes med inbyggda JavaScript-metoder där det var möjligt.
- Moment ersattes med `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat` och inbyggd JavaScript-funktionalitet.
- Chart.js konfigurerades så att endast nödvändiga komponenter registreras.
- Onödig kod och äldre funktionalitet togs bort, bland annat FikaTracker och jQuery-relaterad kod.

Syftet var att minska mängden JavaScript som behöver laddas, tolkas och köras i webbläsaren.

### 5.2 Bundle-storlek

Efter optimeringen såg några av de viktigaste JavaScript-filerna ut så här:

| Fil        |     Storlek |      Gzip |
| ---------- | ----------: | --------: |
| index.js   |   683,92 kB | 136,62 kB |
| About.js   |   357,08 kB |  89,40 kB |
| Home.js    |     9,35 kB |   2,61 kB |
| Product.js |     4,65 kB |   1,38 kB |
| reviews.js | 1 091,51 kB | 207,21 kB |

Den huvudsakliga index-filen minskade från cirka 4 960 kB till cirka 684 kB.

Den gzip-komprimerade storleken minskade från cirka 888 kB till cirka 137 kB, vilket motsvarar en minskning på ungefär 84,6 procent.

Gzip-värdena används här för att jämföra hur mycket data som kan behöva överföras när komprimeringen används.

### 5.3 Code splitting

Code splitting används för att dela upp JavaScript i mindre filer som kan laddas vid behov.

Produkt- och recensionsfunktionalitet har separerats från den initiala laddningen.

Det gör att hela recensionsdatan inte behöver laddas direkt när startsidan öppnas.

Produktvyn importerar `reviews.json` dynamiskt när en produktsida öppnas. Därefter filtreras recensionerna på aktuellt produkt-ID, sorteras med de senaste först och högst fem recensioner visas.

Hela JSON-filen laddas alltså när den dynamiska importen körs, men den behöver inte laddas vid den initiala sidvisningen.

### 5.4 Förgenererad startsidedata

Ett skript, `scripts/generate-home-data.js`, skapar `src/data/home-data.json` innan bygget.

Skriptet läser recensionsdatan och förbereder information som startsidan behöver:

- Totalt antal recensioner.
- De sex högst rankade favoritprodukterna.
- De tre senaste recensionerna.

Denna information förbereds vid byggtillfället i stället för att behöva beräknas på nytt vid varje sidvisning.

Det minskar arbete i webbläsaren och gör startsidans datahantering enklare.

## 6. Rendering och typsnitt

### 6.1 Lokal laddning av typsnitt

Externa Google Fonts-anrop ersattes med lokalt installerade Fontsource-typsnitt.

Det innebär att webbplatsen kan ladda typsnitten från sina egna resurser i stället för att behöva kontakta en extern typsnittstjänst.

Det kan minska externa förfrågningar och ge bättre kontroll över när typsnitten laddas.

### 6.2 Minskad onödig beräkning

`useMemo` används där beräkningar kan återanvändas mellan renderingar.

Det minskar behovet av att upprepa vissa beräkningar när komponenter renderas om utan att deras relevanta data har ändrats.

Onödiga externa beroenden och äldre kod har också tagits bort för att minska mängden arbete som behöver utföras i webbläsaren.

### 6.3 Layoutstabilitet

För att förbättra layoutstabiliteten har bland annat följande gjorts:

- Bildytor reserveras genom dimensioner och layoutregler.
- Kampanjbannern har fått en minsta höjd för att minska hopp i layouten.
- Bannerns tidigare fördröjda visning har tagits bort.
- Bildladdning och resursprioritering har setts över.

Målet är att innehållet ska ligga stabilt medan sidan laddas.

## 7. Tillgänglighet

Tillgänglighetsarbetet har fokuserat på semantisk HTML, tangentbordsnavigering, synliga fokusmarkeringar och färgkontrast.

### 7.1 Tangentbordsnavigering

Webbplatsens interaktiva element har kontrollerats med tangentbord.

Tab och Shift+Tab användes för att kontrollera att användaren kan navigera mellan sidans fokuserbara element.

Fokusmarkeringar har förbättrats så att det blir tydligare vilket element som är aktivt.

### 7.2 Fokusmarkeringar

En tidigare generell regel tog bort fokusmarkeringar med `outline: none`.

Den har ersatts med en lösning som visar tydliga fokusmarkeringar när användaren navigerar med tangentbord.

Footer-länkarna har dessutom fått en separat ljus fokusmarkering för att synas mot den mörka bakgrunden.

### 7.3 Färgkontrast

Text- och bakgrundsfärger har kontrollerats mot WCAG:s kontrastkrav.

Exempel på kontrollerade kontrastvärden:

| Text och bakgrund      | Kontrast |
| ---------------------- | -------: |
| `#4a3b30` på `#f8f1e7` |   9,56:1 |
| `#75685b` på `#f8f1e7` |   4,82:1 |
| `#75685b` på `#fffdf9` |   5,32:1 |
| `#80552f` på `#f8f1e7` |   5,75:1 |
| Vit text på `#8a4f27`  |   6,40:1 |
| `#f0dfce` på `#6b4226` |   6,64:1 |

De kontrollerade kombinationerna uppfyller WCAG AA:s krav på minst 4,5:1 för normal text.

### 7.4 axe DevTools

Tillgängligheten kontrollerades med axe DevTools på följande fem sidor:

- Startsidan (`/`)
- Meny (`/meny`)
- Produktsida (`/meny/cafe-latte`)
- Kontaktsida (`/kontakt`)
- Varukorg (`/varukorg`)

Resultatet var noll rapporterade axe-problem på samtliga fem sidor.

Detta innebär att inga problem rapporterades av verktyget vid dessa tester. Det ersätter inte en fullständig manuell tillgänglighetsgranskning.

## 8. Mätning och resultat

Prestandan har undersökts med Chrome DevTools och Lighthouse.

Chrome DevTools Network användes för att jämföra bildstorlekar och laddning av resurser.

Lighthouse användes för att granska bland annat Performance, LCP, Total Blocking Time och Cumulative Layout Shift.

### 8.1 Lighthouse-resultat

En uppmätt mobilkörning av den optimerade versionen gav följande resultat:

| Mätvärde                 | Resultat |
| ------------------------ | -------: |
| Performance              |       73 |
| First Contentful Paint   |    2,0 s |
| Largest Contentful Paint |    7,3 s |
| Total Blocking Time      |   110 ms |
| Cumulative Layout Shift  |     0,00 |
| Speed Index              |    2,0 s |

Testet genomfördes med Lighthouse 13.5.0 och en emulerad mobilprofil.

Resultatet visar att layoutstabiliteten är god i den här körningen, med CLS 0,00. LCP är däremot fortfarande ett område som behöver förbättras.

Lighthouse identifierade bland annat möjliga förbättringar kopplade till bildöverföring, render-blocking resurser, oanvänd JavaScript och långa huvudtrådsuppgifter.

## 9. HTTP-cache, komprimering och CDN

**Status: To be continued**

Arbetet med HTTP-cache, komprimering och CDN är inte helt färdigt och behöver följas upp.

Nästa steg är att verifiera `Cache-Control`-headers, kontrollera om Brotli eller Gzip används och undersöka hur statiska resurser cachelagras i den publicerade versionen.

## 10. Sammanfattning

Arbetet har resulterat i flera konkreta förbättringar:

- Bilder har konverterats till WebP och komprimerats ytterligare.
- En separat mobilversion av hero-bilden har skapats.
- Bildstorlekarna har minskat kraftigt jämfört med originalfilerna.
- JavaScript-bundlen har minskats genom borttagning och ersättning av beroenden.
- Code splitting används för att skjuta upp laddning av viss funktionalitet.
- Startsidedata förbereds vid byggtillfället.
- Externa typsnitt har ersatts med lokala typsnitt.
- Layoutstabiliteten har förbättrats.
- Fokusmarkeringar och tangentbordsnavigering har förbättrats.
- axe DevTools rapporterade noll problem på de fem testade sidorna.

Den största dokumenterade förbättringen är minskningen av bildstorlekar och JavaScript-bundlen.

Det finns fortfarande områden att följa upp, framför allt LCP, upprepade Lighthouse-mätningar och verifiering av HTTP-cache och komprimering.

## 11. Reflektion

### Vad är skillnaden mellan bundling, minifiering och komprimering?

Bundling innebär att flera JavaScript- eller CSS-filer paketeras i färre filer. Det kan minska antalet nätverksförfrågningar och göra resurshanteringen enklare.

Minifiering innebär att onödiga tecken och mellanrum tas bort från koden utan att funktionaliteten förändras. Det minskar filstorleken.

Komprimering innebär att data kodas mer effektivt vid överföring, exempelvis med Gzip eller Brotli. Webbläsaren packar sedan upp datan innan den används.

### Vad händer från build till webbläsare?

När projektet byggs analyserar byggverktyget koden och skapar produktionsfiler.

JavaScript och CSS bearbetas, resurser optimeras och filerna placeras i byggmappen.

När en användare öppnar webbplatsen hämtar webbläsaren HTML-dokumentet. Därefter hämtas de resurser som behövs, exempelvis CSS, JavaScript, bilder och typsnitt.

Webbläsaren tolkar och kör JavaScript, bygger sidans innehåll och renderar det på skärmen.

### Hur påverkar cache och CDN prestandan?

Cache gör att resurser kan återanvändas i stället för att hämtas på nytt vid varje sidvisning.

Det kan minska laddningstiden och mängden överförd data.

Ett CDN kan leverera resurser från en server geografiskt närmare användaren, vilket kan minska fördröjningen.

### Vilka optimeringar gav störst effekt?

Bildoptimeringen gav en stor minskning av den totala filstorleken. Den huvudsakliga JavaScript-bundlen minskade också kraftigt efter att onödiga beroenden tagits bort och kod delats upp.

Den separata mobilbilden gör dessutom att mindre enheter kan använda en mindre resurs.

### Hur bidrar optimering till hållbarhet?

Mindre bilder och JavaScript innebär att mindre data behöver överföras.

Det kan minska nätverkstrafik, energianvändning och belastning på användarens enhet och servrar.

Optimering kan därför bidra till en mer resurseffektiv webbplats samtidigt som användarupplevelsen förbättras.

## 12. AI-användning

AI har använts som stöd under utvecklingsarbetet för att:

- Förklara och diskutera optimeringsmetoder.
- Hjälpa till att analysera JavaScript och bildhantering.
- Föreslå förbättringar av tillgänglighet.
- Hjälpa till med felsökning och dokumentation.
- Strukturera mätresultat och tekniska slutsatser.

AI-förslag har granskats mot den faktiska koden och testats innan de har använts.

AI har därmed använts som ett hjälpmedel, men beslut och verifiering har gjorts utifrån projektets kod och tester.

### Exempel på felaktiga eller mindre lämpliga AI-förslag

Under arbetet upptäckte vi att AI-genererade förslag inte alltid fungerade som tänkt och behövde granskas och testas innan de kunde användas.

**1. Bildstorlekar och CSS**

AI föreslog att ange `width` och `height` på bilder för att minska layoutförskjutningar (CLS). Bilderna blev då utradgna och kostiga och AI visste inte varför. Jag förstod först inte heller men kom slutligen på att vi även behövde anpassa CSS, exempelvis med `height: auto`, för att bilden skulle behålla sina proportioner och inte visas utdragen eller förvrängd.

Vi fick därför komplettera bildhanteringen med rätt CSS-regler.

**2. Lazy loading på en bild högst upp på sidan**

AI föreslog lazy loading på en bild som visades högt upp på sidan. Det var inte lämpligt eftersom bilden behövde laddas direkt och kunde påverka Largest Contentful Paint (LCP).

**3. Largest Contentful Paint (LCP)**

Trots flera försök lyckades vi inte få ner LCP-värdet så mycket som vi hade önskat. AI gav förslag på möjliga förbättringar, men vi fick inte tillräcklig effekt i våra tester.
