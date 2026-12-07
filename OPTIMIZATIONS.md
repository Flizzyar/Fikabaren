# OPTIMIZATIONS.md – Fikabaren

## 1. Bildoptimering

**Pull Request:** [Länk till PR](https://github.com/Flizzyar/Fikabaren/pull/25)

**Problem**

Originalbilderna var stora och krävde mycket dataöverföring. Det kunde göra att sidorna laddade långsamt, särskilt på mobila enheter.

**Åtgärd**

- Konverterade JPG- och PNG-bilder till WebP med Sharp.
- Anpassade bildstorlekar och komprimeringsnivåer efter bildtyp.
- Skapade en separat mobilversion av hero-bilden.
- Behöll logotypen i PNG eftersom det gav en mindre fil.

**Teknisk motivering**

WebP kan ge mindre filer än JPG och PNG med bibehållen god bildkvalitet. Mindre bilder minskar mängden data som behöver överföras. Med `<picture>` kan webbläsaren välja en bild som passar skärmstorleken.

**Resultat – Baseline jämfört med nuvarande**

| Bild     | Baseline | Nuvarande |
| -------- | -------: | --------: |
| Hero     | 3 653 kB |    401 kB |
| Interiör | 3 001 kB |    8,6 kB |
| Team 1   |   803 kB |   62,6 kB |
| Team 2   |   799 kB |   63,1 kB |
| Team 3   |   803 kB |   63,1 kB |
| Team 4   |   802 kB |   62,6 kB |

De jämförda bildfilerna minskade sammanlagt från cirka 28 MB till cirka 2,1 MB.

**Slutsats**

Bildoptimeringen minskade filstorlekarna kraftigt och minskar mängden data som behöver laddas ner.

## 2. Lazy loading och bilddimensioner

**Pull Request:** [Länk till PR](https://github.com/Flizzyar/Fikabaren/pull/28)

**Problem**

Bilder som laddades utan rätt prioritering och dimensioner kunde påverka laddningstiden och orsaka layoutförskjutningar.

**Åtgärd**

- Införde lazy loading för bilder som inte behöver visas direkt.
- Prioriterade hero-bilden som visas högst upp på sidan.
- Arbetade med bilddimensioner för att reservera utrymme innan bilderna laddats.
- Säkerställde att bilder behåller sina proportioner med rätt CSS.

**Teknisk motivering**

Lazy loading gör att bilder längre ner på sidan kan vänta med att laddas tills de behövs. Det minskar onödig initial dataöverföring. Bilder som syns direkt ska däremot prioriteras för att inte försämra LCP. Reserverat utrymme och korrekta proportioner minskar CLS.

**Resultat – Baseline jämfört med nuvarande**

| Mätvärde | Baseline | Nuvarande |
| -------- | -------: | --------: |
| CLS      |    0,085 |      0,00 |
| LCP      |   17,1 s |     7,3 s |

**Slutsats**

Bättre bildprioritering och dimensioner bidrog till stabilare layout och förbättrad laddningsupplevelse.

## 3. JavaScript-optimering och code splitting

**Pull Request:** [Länk till PR](https://github.com/Flizzyar/Fikabaren/pull/29)

**Problem**

Den ursprungliga JavaScript-bundlen var stor och innehöll beroenden och kod som kunde tas bort eller ersättas. All data behövde inte heller laddas direkt.

**Åtgärd**

- Ersatte Lodash med inbyggda JavaScript-metoder där det var möjligt.
- Ersatte Moment med `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat` och inbyggd JavaScript-funktionalitet.
- Importerade Lucide-ikoner individuellt i stället för att använda hela ikonbiblioteket.
- Registrerade endast de Chart.js-komponenter som behövdes.
- Tog bort äldre och onödig kod, bland annat FikaTracker.
- Införde dynamisk import av recensionsdata på produktsidor.
- Genererade startsidedata i förväg med ett byggskript.

**Teknisk motivering**

Färre beroenden och mer specifika importer minskar mängden JavaScript som behöver skickas till webbläsaren. Dynamisk import gör att vissa resurser kan laddas först när de behövs. Förgenererad startsidedata minskar beräkningar i webbläsaren.

Recensionsfilen hämtas som en separat fil när en produktsida behöver den. Därefter filtreras recensionerna efter produkt-ID i webbläsaren.

**Resultat – Baseline jämfört med nuvarande**

| Mätvärde           | Baseline | Nuvarande |
| ------------------ | -------: | --------: |
| Huvudsaklig JS-fil | 4 960 kB |    684 kB |
| Gzip-storlek       |   888 kB |    137 kB |

Den huvudsakliga JavaScript-filen minskade med cirka 86 % och gzip-storleken med cirka 85 %.

**Slutsats**

JavaScript-optimeringen minskade mängden kod som behöver överföras. Code splitting gör dessutom att viss data kan laddas separat när den behövs.

## 4. Rendering och typsnitt

**Pull Request:** [Länk till PR](https://github.com/Flizzyar/Fikabaren/pull/34)

**Problem**

Externa typsnitt, onödiga beräkningar och förändringar i layouten under laddning kunde försämra användarupplevelsen.

**Åtgärd**

- Ersatte Google Fonts med lokala Fontsource-typsnitt.
- Använde `useMemo` för beräkningar som kan återanvändas.
- Förbättrade laddningen av resurser och rendering.
- Tog bort fördröjningen av kampanjbannern och reserverade utrymme med en minsta höjd.

**Teknisk motivering**

Lokala typsnitt minskar externa förfrågningar och beroenden. Återanvändning av beräkningar kan minska onödigt arbete vid rendering. Reserverat utrymme minskar risken för layoutförskjutningar.

**Resultat – Baseline jämfört med nuvarande**

| Mätvärde | Baseline | Nuvarande |
| -------- | -------: | --------: |
| FCP      |    5,6 s |     2,0 s |
| LCP      |   17,1 s |     7,3 s |
| CLS      |    0,085 |      0,00 |

**Slutsats**

Rendering och typsnittshantering förbättrades. Sidan visar innehåll snabbare och layouten är stabilare.

## 5. Tillgänglighet

**Pull Request:** [Länk till PR](https://github.com/Flizzyar/Fikabaren/pull/35)

**Problem**

Baseline hade tillgänglighetsproblem, bland annat bristande fokusmarkeringar, saknade tillgängliga namn och kontrastproblem.

**Åtgärd**

- Förbättrade fokusmarkeringar med `:focus-visible`.
- Gav länkar i footern en tydlig fokusmarkering mot den mörka bakgrunden.
- Testade tangentbordsnavigering med Tab och Shift+Tab.
- Kontrollerade färgkontraster mot WCAG AA.
- Förbättrade semantik och tillgängliga namn där det behövdes.

**Teknisk motivering**

Semantisk HTML och tydliga namn hjälper hjälpmedel att tolka innehållet. Synliga fokusmarkeringar underlättar tangentbordsnavigering. Tillräcklig kontrast gör texten lättare att läsa.

**Resultat – Baseline jämfört med nuvarande**

- Baseline Lighthouse Accessibility: 42 poäng.
- Nuvarande axe DevTools: 0 rapporterade problem på fem testade sidor.
- Tab och Shift+Tab testades manuellt.

axe DevTools-resultatet är inte samma sak som en Lighthouse-poäng. Nuvarande Lighthouse Accessibility-poäng ska fyllas i efter en ny mätning.

**Slutsats**

Tillgängligheten förbättrades genom tydligare fokusmarkeringar, tangentbordsnavigering och kontrast. axe DevTools rapporterade inga problem på de fem testade sidorna.

## 6. HTTP-cache, komprimering och CDN

**Problem**

Effektiv cachehantering och komprimering behövs för att undvika onödiga nedladdningar och minska överföringsmängden.

**Åtgärd**

Arbetet är ännu inte färdigt.

**Teknisk motivering**

Cache gör att webbläsaren kan återanvända resurser. Gzip eller Brotli kan minska mängden data som överförs. Ett CDN kan leverera resurser från servrar närmare användaren.

**Pull Request**

Ingen färdig PR.

**Resultat före/efter**

Ej uppmätt.

**Slutsats**

Detta område behöver färdigställas. Nästa steg är att kontrollera `Cache-Control`, verifiera Brotli/Gzip och undersöka cachehanteringen på den publicerade webbplatsen.
