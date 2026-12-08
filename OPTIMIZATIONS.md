# OPTIMIZATIONS.md

## 1. Bildoptimering

**PR:** [#25 – Feature/frontend image optimization](https://github.com/Flizzyar/Fikabaren/pull/25)

### Problem

Webbplatsen använde stora bildfiler i JPG- och PNG-format. Det ledde till onödigt stora nedladdningar och längre laddningstider, särskilt på mobila enheter.

### Åtgärd

- Konverterade JPG- och PNG-bilder till WebP med hjälp av Sharp.
- Anpassade bildstorlekar och komprimering för att minska filstorleken.
- Skapade en separat mobilversion av hero-bilden.
- Behöll logotypen i PNG-format eftersom den redan hade en liten filstorlek.

### Teknisk motivering

WebP ger generellt mindre filer än JPG och PNG med bibehållen bildkvalitet. Genom att använda olika bildversioner för mobil och desktop behöver användaren inte ladda ner större bilder än nödvändigt. `<picture>` används för att välja rätt bild beroende på skärmstorlek.

### Resultat

| Bild     |     Före |   Efter |
| -------- | -------: | ------: |
| Hero     | 3 653 kB |  401 kB |
| Interiör | 3 001 kB |  8,6 kB |
| Team 1   |   803 kB | 62,6 kB |
| Team 2   |   799 kB | 63,1 kB |
| Team 3   |   803 kB | 63,1 kB |
| Team 4   |   802 kB | 62,6 kB |

De jämförda bildfilerna minskade tillsammans från cirka 28 MB till cirka 2,1 MB.

### Slutsats

Bildoptimeringen minskade mängden data som behöver laddas ner och förbättrade förutsättningarna för snabbare laddning, särskilt på mobila enheter.

---

## 2. Lazy loading och bilddimensioner

**PR:** [#28 – Feature/lazy loading image dimensions](https://github.com/Flizzyar/Fikabaren/pull/28)

### Problem

Bilder laddades inte alltid på ett optimalt sätt. Vissa bilder saknade tydliga dimensioner, vilket kunde orsaka layoutförskjutningar medan sidan laddades.

### Åtgärd

- Lade till lazy loading på bilder som ligger längre ner på sidan.
- Prioriterade hero-bilden så att den laddas tidigt.
- Angav bilddimensioner där det behövdes.
- Anpassade CSS så att bilder behåller rätt proportioner.

### Teknisk motivering

Lazy loading gör att bilder utanför det synliga området inte behöver laddas direkt. Det minskar mängden data som hämtas vid första sidladdningen. Hero-bilden ska däremot inte lazy-loadas eftersom den är viktig för sidans första visning. Genom att ange dimensioner kan webbläsaren reservera rätt utrymme innan bilden har laddats, vilket minskar risken för layoutförskjutningar (CLS).

### Resultat

| Mätvärde |   Före | Efter |
| -------- | -----: | ----: |
| CLS      |  0,085 |  0,00 |
| LCP      | 17,1 s | 7,3 s |

### Slutsats

Lazy loading och tydligare bilddimensioner minskade onödig bildinläsning och förbättrade sidans visuella stabilitet.

---

## 3. JavaScript-optimering och code splitting

**PR:** [#29 – Optimize JavaScript bundle and implement code splitting](https://github.com/Flizzyar/Fikabaren/pull/29)

### Problem

Projektet innehöll JavaScript-beroenden och kod som inte behövdes direkt vid första sidladdningen. Det gjorde JavaScript-paketet större än nödvändigt.

### Åtgärd

- Ersatte Lodash med vanlig JavaScript där det var möjligt.
- Ersatte Moment med `Intl.DateTimeFormat` och `Intl.RelativeTimeFormat`.
- Ändrade Lucide-importer till individuella importer av de ikoner som används.
- Begränsade Chart.js till de komponenter som faktiskt behövs.
- Tog bort FikaTracker.
- Lade till dynamiska importer för recensioner på produktsidor.
- Skapade ett script som genererar startsidedata i förväg.

### Teknisk motivering

Genom att ta bort onödiga beroenden och endast importera kod som används minskar mängden JavaScript som behöver skickas till webbläsaren. Code splitting delar upp koden i mindre delar som kan laddas vid behov. Dynamiska importer gör att exempelvis recensioner inte behöver laddas förrän användaren besöker en sida där de behövs. Förgenererad startsidedata minskar behovet av att bearbeta data vid varje sidladdning.

### Resultat

| Mätvärde        |     Före |  Efter |
| --------------- | -------: | -----: |
| Main JavaScript | 4 960 kB | 684 kB |
| Gzip            |   888 kB | 137 kB |

Det motsvarar en minskning på cirka 86 % för huvudpaketet och cirka 85 % för den komprimerade storleken.

Recensioner hämtas som en separat fil när en produktsida behöver dem och filtreras utifrån produktens ID.

### Slutsats

JavaScript-optimeringen minskade mängden kod som behöver laddas och gjorde det möjligt att skjuta upp kod som inte behövs direkt. Det ger en lättare och mer effektiv första sidladdning.

---

## 4. Rendering och typsnitt

**PR:** [#34 – Feature/rendering font optimization](https://github.com/Flizzyar/Fikabaren/pull/34)

### Problem

Externa typsnitt och ineffektiv rendering kunde påverka hur snabbt innehållet visades. Vissa delar av sidan hade också onödiga fördröjningar.

### Åtgärd

- Ersatte Google Fonts med lokalt installerade typsnitt via Fontsource.
- Använde `useMemo` för att undvika onödiga beräkningar och renderingar.
- Förbättrade resursladdning och rendering.
- Tog bort fördröjningen av kampanjbannern.
- Reserverade en minsta höjd för kampanjbannern för att undvika layoutförskjutningar.

### Teknisk motivering

Lokalt lagrade typsnitt minskar beroendet av externa förfrågningar. `useMemo` kan återanvända beräknade värden så att onödigt arbete undviks vid rendering. Genom att reservera utrymme för innehåll minskar risken för att sidans layout flyttas när innehållet visas.

### Resultat

| Mätvärde |   Före | Efter |
| -------- | -----: | ----: |
| FCP      |  5,6 s | 2,0 s |
| LCP      | 17,1 s | 7,3 s |
| CLS      |  0,085 |  0,00 |

### Slutsats

Förbättringarna minskade väntetiden innan innehållet visades och gjorde sidans layout stabilare.

---

## 5. Tillgänglighet

**PR:** [#35 – feat: improve accessibility](https://github.com/Flizzyar/Fikabaren/pull/35)

### Problem

Webbplatsen hade brister i tangentbordsnavigering, fokusmarkeringar, kontrast och semantisk HTML. Det kunde göra webbplatsen svårare att använda för personer som navigerar utan mus eller använder hjälpmedel.

### Åtgärd

- Förbättrade fokusmarkeringar med `:focus-visible`.
- Förbättrade kontrasten för fokusmarkeringar i footern.
- Testade navigering med Tab och Shift+Tab.
- Kontrollerade färgkontraster mot WCAG AA.
- Förbättrade semantisk HTML och tillgängliga namn för interaktiva element.

### Teknisk motivering

Semantisk HTML hjälper hjälpmedel att förstå sidans struktur. Tydliga fokusmarkeringar visar vilket element som är aktivt vid tangentbordsnavigering. Tillräcklig kontrast gör text och interaktiva element lättare att uppfatta.

### Resultat

- Lighthouse Accessibility vid baslinjemätningen: 42.
- axe DevTools rapporterade 0 problem på de fem testade sidorna.
- Tab- och Shift+Tab-navigering testades manuellt.

Testade sidor:

- `/`
- `/meny`
- `/meny/cafe-latte`
- `/kontakt`
- `/varukorg`

Resultatet från axe DevTools är inte samma sak som Lighthouse Accessibility-poängen. En ny Lighthouse-mätning behöver göras för att fastställa den aktuella tillgänglighetspoängen.

### Slutsats

Tillgänglighetsförbättringarna gjorde webbplatsen lättare att navigera med tangentbord och förbättrade den semantiska strukturen. axe DevTools rapporterade inga problem på de fem testade sidorna.

---

## 6. HTTP-cache, komprimering och CDN

**PR:** [#38 – Cache-policy med Cache-Control](https://github.com/Flizzyar/Fikabaren/pull/38)

### Problem

Baseline skickade `Cache-Control: no-store, no-cache, must-revalidate` och `Pragma: no-cache` för alla filer. Webbläsaren fick inte spara något, så varje besök laddade ner allt igen. Baseline-mätningen visade att varm cache inte gav någon förbättring: bara externa filer (Google Fonts, jQuery) hämtades från cache.

### Åtgärd

Ny cache-policy, inställd i Render-dashboarden och dokumenterad i `render.yaml`:

| Filer                                                                                   | Cache-Control                         | Varför                                                                               |
| --------------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------ |
| HTML-sidor (`/`, `/meny`, `/meny/*`, `/om-oss`, `/kontakt`, `/varukorg`, `/index.html`) | `no-cache`                            | Får sparas men kontrolleras mot servern vid varje besök, så en ny deploy syns direkt |
| `/assets/*` (JS, CSS)                                                                   | `public, max-age=31536000, immutable` | Filnamnen har hash (#34), så nytt innehåll får nytt namn och kan cachas i ett år     |
| `/images/*`                                                                             | `public, max-age=86400`               | Bilderna i `public/` saknar hash, därför en kortare cache på ett dygn                |

`Pragma` togs bort eftersom den är från HTTP/1.0 och inte behövs när `Cache-Control` finns.

**Upptäckt under arbetet:** först användes `/*` för HTML tillsammans med `/assets/*` och `/images/*`. Kontroll med `curl -I` visade att Render väljer slumpmässigt mellan överlappande regler. Efter två deployer med samma inställningar fick olika filer olika headers. Därför listas HTML-sidorna separat så att varje fil matchar exakt en regel. Sidor som inte matchar någon regel får Renders standard `public, max-age=0, s-maxage=300`, som också kräver kontroll mot servern.

### Teknisk motivering

`no-cache` betyder inte "spara inte" utan "kontrollera innan användning". Servern svarar då `304 Not Modified` om inget ändrats. `immutable` säger att filen aldrig ändras under sin livstid, så webbläsaren inte behöver kontrollera den alls. Det är säkert bara när filnamnet ändras med innehållet, vilket Vites hash ger.

Komprimering och CDN behövde ingen konfiguration: Render levererar via Cloudflare som komprimerar med Brotli automatiskt.

### Resultat

Verifierat med `curl -I` efter deploy: alla 7 sidor, 2 assets och 20 bilder får rätt header, och resultatet var identiskt efter en extra deploy.

Komprimering av huvud-JS (Brotli används, `Content-Encoding: br`):

|                        | Okomprimerad | gzip     | Brotli   |
| ---------------------- | ------------ | -------- | -------- |
| Baseline `index.js`    | 4 959,2 kB   | 874,0 kB | 730,5 kB |
| Prod `index-[hash].js` | 276,0 kB     | 87,5 kB  | 89,4 kB  |

Effekten på återbesök (varm cache) redovisas i `reports/comparison/results.md`.

### Slutsats

Cache-policyn uppfyller kravet: HTML uppdateras direkt efter en deploy medan hashade JS/CSS-filer cachas i ett år och bilder i ett dygn. Den viktigaste lärdomen var att verifiera konfigurationen med riktiga anrop, eftersom Render inte prioriterar överlappande regler och felet inte syntes i dashboarden.

## 7. Sidladdning och mobil layout

**PR:** [#35 – feat: improve accessibility](https://github.com/Flizzyar/Fikabaren/pull/37)

### Problem

Den synliga laddningstexten under navbaren gav ett ojämnt första intryck, och navbarens placering ändrades när sidinnehållet visades. På mobil behövde även hero-innehållet och navigationsmenyn justeras.

### Åtgärd

- Behöll lazy loading för sidkomponenterna och ersatte laddningstexten med en yta som reserverar höjd medan sidan laddas.
- Centrerade desktopnavigationen och anpassade mobilheadern separat.
- Minskade promo-bannerens reserverade höjd.
- Flyttade herotexten och knappen uppåt på mobil.
- Gjorde mobilmenyn lika bred som skärmen.
- Tog bort hela `animate.css`-importen och ersatte den med CSS för de två animationer som används.
- Lade till hög prioritet på preload av desktop- och mobilversionen av hero-bilden.

### Teknisk motivering

Lazy loading begränsar JavaScript som laddas vid första sidvisningen. En reserverad fallback-yta minskar risken för att sidans layout flyttas under navigering. En smalare animationsimplementation minskar oanvänd CSS och hög prioritet hjälper webbläsaren att hämta hero-bilden tidigare.

### Slutsats

Ändringarna förbättrar laddnings- och layoutbeteendet enligt kodändringarna.
