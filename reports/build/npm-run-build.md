# Vad händer vid `npm run build`? (baseline v0.1.0)

Byggt lokalt från taggen `v0.1.0-baseline` med Node 24.12.0 och Vite 8.3.8.

## Utskrift från bygget

````> fikabaren@0.1.0 build
> vite build

vite v8.3.8 building client environment for production...
✓ 2168 modules transformed.
computing gzip size...
dist/index.html            0.87 kB │ gzip:   0.47 kB
dist/assets/style.css    106.35 kB │ gzip:   8.58 kB
dist/assets/index.js   4,959.17 kB │ gzip: 887.44 kB

✓ built in 1.28s```

## Vad Vite gör

1. **Bundling:** Vite går igenom 2168 moduler (vår egen kod och alla bibliotek i
   `node_modules`) och packar ihop dem till en enda JavaScript-fil, `index.js`, och en
   CSS-fil, `style.css`. Det minskar antalet filer webbläsaren behöver hämta, men i
   baseline hamnar allt i samma fil, även kod som bara behövs på vissa sidor.
2. **Transformering:** JSX och modern JavaScript görs om till kod som webbläsaren kan köra.
3. **Minifiering:** Avstängd i baseline (`minify: false` och `cssMinify: false` i
   `vite.config.js`). `index.js` innehåller cirka 130 000 läsbara rader med mellanslag,
   indrag, kommentarer och långa variabelnamn, som webbläsaren inte behöver.
4. **Filnamn:** Filerna får inget hash i namnet (`assets/[name].js`), så `index.js` heter
   samma sak även när innehållet ändras. Därför går filerna inte att cacha länge på ett
   säkert sätt: en besökare med en sparad kopia skulle inte få den nya koden.
5. **Bilder i `public/`:** Kopieras rakt in i `dist` utan att Vite ändrar storlek eller
   format.

Vite räknar också ut gzip-storleken som information, men skapar inga komprimerade filer.
Komprimeringen sker i stället på servern/CDN:et när filen skickas (se
`reports/delivery/headers-baseline.md`).

## Filer som skapas

De tio största filerna i `dist`. Storlekar i KiB (1 KiB = 1024 byte).

| Fil | Storlek |
| --- | --- |
| assets/index.js | 4 842,9 |
| images/hero.jpg | 3 567,0 |
| images/about/interior.png | 2 930,5 |
| images/products/semla.png | 1 586,0 |
| images/products/chokladboll.png | 1 575,1 |
| images/products/kanelbulle.png | 1 569,3 |
| images/products/chai-te.png | 1 555,6 |
| images/products/bryggkaffe.png | 1 551,2 |
| images/products/kardemummabulle.png | 1 547,9 |
| images/products/cafe-latte.png | 1 532,2 |

Totalt `dist`: **32,3 MiB**, varav nästan allt är bilder och `index.js`.

## Varningar

Inga varningar visades, trots att `index.js` är nästan 5 MB.

## Problem vi ser

- **`index.js` är nästan 5 MB** (887 kB med gzip) och innehåller all kod för alla sidor,
  bland annat diagrambiblioteket för `/om-oss`, alla språk i moment, hela lodash och
  `reviews.json` (1,2 MB).
- **Bilderna är mycket stora**, PNG/JPG på 1,5–3,6 MB styck, och kopieras orörda till `dist`.
- **Ingen minifiering** av JavaScript eller CSS.
- **Inget hash i filnamnen**, vilket gör att lång cachelagring inte går att använda säkert.

## Möjliga förbättringar

- Slå på minifiering och hash i filnamnen i `vite.config.js` (Person 2).
- Code splitting och mindre beroenden, så att varje sida bara laddar den kod den behöver
  (Person 1).
- Konvertera och krympa bilderna (Person 1, se PR för bildoptimering).
````
