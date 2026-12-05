# HTTP-headers, komprimering och CDN (baseline v0.1.0)

Mätt mot https://fikabaren-baseline-qv1z.onrender.com den 4 december 2026 med `curl`.
Storlekar i kB (1 kB = 1000 byte), samma enhet som Vite använder.

## Kommandon

```powershell
# Headers
curl.exe -s -D - -o NUL -H "Accept-Encoding: br, gzip" "$U/assets/index.js"

# Överförd storlek med olika komprimering
curl.exe -s -o NUL -w "%{size_download}" -H "Accept-Encoding: br" "$U/assets/index.js"
```

## Cache-Control

| Fil                 | Cache-Control                         | Pragma     |
| ------------------- | ------------------------------------- | ---------- |
| `/` (HTML)          | `no-store, no-cache, must-revalidate` | `no-cache` |
| `/assets/index.js`  | `no-store, no-cache, must-revalidate` | `no-cache` |
| `/assets/style.css` | `no-store, no-cache, must-revalidate` | `no-cache` |
| `/images/hero.jpg`  | `no-store, no-cache, must-revalidate` | `no-cache` |

**Problem:** Alla filer har `no-store`, vilket betyder att webbläsaren inte får spara något.
Vid varje besök, även återbesök, hämtas HTML, 5,0 MB JavaScript och alla bilder på nytt.
`Pragma: no-cache` är en äldre HTTP/1.0-header och behövs inte när `Cache-Control` finns.

Filerna har `etag` och `last-modified`, som skulle kunna användas för att fråga servern om
filen ändrats (svar `304 Not Modified`), men med `no-store` sparas ingen kopia att jämföra med.

Inställningen kommer från `render.yaml` och är konfigurerad i Render under **Headers**.

## Komprimering

Render/Cloudflare komprimerar textfiler automatiskt (`Content-Encoding: br`).

| Fil         | Okomprimerad | gzip  | Brotli | Minskning med Brotli |
| ----------- | ------------ | ----- | ------ | -------------------- |
| `index.js`  | 4 959,2      | 874,0 | 730,5  | 85 %                 |
| `style.css` | 106,4        | 8,4   | 8,9    | 92 %                 |
| `/` (HTML)  | 0,9          | 0,5   | 0,4    | 50 %                 |

- Text (JS, CSS, HTML) innehåller mycket upprepning och komprimeras därför kraftigt.
- Brotli ger oftast mindre filer än gzip (cirka 16 % mindre på `index.js`).
- På `style.css` blev gzip något mindre. CDN:et komprimerar i farten med en snabbare
  Brotli-nivå, inte med maximal komprimering. Lokalt med högsta nivån blev `index.js`
  cirka 535 kB i stället för 730 kB.
- Komprimering minskar bara överföringen. Webbläsaren måste fortfarande packa upp, tolka
  och köra hela 5,0 MB JavaScript, så komprimering ersätter inte minifiering och code
  splitting.
- Bilder (JPEG/PNG) komprimeras inte med Brotli, eftersom formaten redan är komprimerade.

## CDN

- `Server: cloudflare`: Render levererar statiska sidor via Cloudflares CDN.
- `CF-RAY: ...-ARN`: svaret kom från Cloudflares nod i Stockholm (Arlanda).
- `cf-cache-status: EXPIRED/MISS`: CDN:et hade ingen giltig kopia och hämtade filen från
  Renders server. Med `no-store` kan CDN:et inte återanvända sina kopior på ett effektivt sätt.

## Bilder

`/images/hero.jpg` är 3 652 614 byte i repot men skickades som 1 228 532 byte:

```
cf-polished: ok, orig_size=3652614
Content-Length: 1228532
```

Cloudflare optimerar bilder automatiskt (Polish) och kan även skicka WebP till webbläsare
som stöder det. Baseline får alltså redan en viss bildoptimering från CDN:et. När vi
jämför bildoptimeringen måste vi därför mäta vad som faktiskt överförs, inte filstorleken
i repot.

## Förbättringar vi föreslår

| Filer                                   | Föreslagen Cache-Control                     | Varför                                                                                     |
| --------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| HTML (`/`, `/index.html`)               | `no-cache`                                   | Får sparas men måste kontrolleras mot servern varje gång, så att nya versioner syns direkt |
| `/assets/*` (JS, CSS med hash i namnet) | `public, max-age=31536000, immutable`        | Namnet ändras när innehållet ändras, så filen kan sparas i ett år                          |
| Bilder i `/images/*` utan hash          | Kortare cache, t.ex. `public, max-age=86400` | Namnet ändras inte automatiskt, så lång cache är riskabelt                                 |

- Slå på hash i filnamnen i `vite.config.js` (krävs för lång cache på JS och CSS).
- Ta bort `Pragma: no-cache`.
- Detta genomförs i separata PR:er (minifiering/hash och cache-headers).
