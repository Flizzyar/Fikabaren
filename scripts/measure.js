// Kör Lighthouse 5 gånger per sida, med tom och varm cache, och räknar ut medianen.
// Användning: node scripts/measure.js <namn> <url>
// Exempel:    node scripts/measure.js baseline https://fikabaren-baseline-qv1z.onrender.com

import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// --- Inställningar ---
const [name, baseUrl] = process.argv.slice(2);
if (!name || !baseUrl) {
  console.log('Användning: node scripts/measure.js <namn> <url>');
  process.exit(1);
}

const PAGES = ['/', '/meny', '/om-oss'];
const RUNS = 5;
const PORT = 9222;
const CHROME =
  process.env.CHROME_PATH ||
  join(
    process.env.LOCALAPPDATA,
    'Google',
    'Chrome',
    'Application',
    'chrome.exe',
  );
const OUT = join('reports', 'lighthouse', name);

// --- Starta Chrome i bakgrunden ---
const profile = mkdtempSync(join(tmpdir(), 'lighthouse-'));
const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  '--no-first-run',
]);
await new Promise((resolve) => setTimeout(resolve, 3000));

// --- Kör Lighthouse en gång och returnera resultatet ---
function runLighthouse(url, file, keepCache) {
  const args = [
    url,
    `--port=${PORT}`,
    '--only-categories=performance,accessibility',
    '--output=json',
    `--output-path=${file}`,
    '--quiet',
  ];
  if (keepCache) args.push('--disable-storage-reset');

  execFileSync('lighthouse', args, { stdio: 'inherit', shell: true });
  return JSON.parse(readFileSync(file, 'utf8'));
}

// --- Plocka ut måtten vi ska jämföra ---
function getMetrics(lhr) {
  const audits = lhr.audits;
  const requests = audits['network-requests'].details.items;
  const scripts = requests.filter((r) => r.resourceType === 'Script');
  const fromCache = requests.filter((r) => r.transferSize === 0);
  const a11yErrors = lhr.categories.accessibility.auditRefs.filter(
    (ref) => audits[ref.id].score === 0,
  );

  return {
    performance: Math.round(lhr.categories.performance.score * 100),
    lcp_ms: Math.round(audits['largest-contentful-paint'].numericValue),
    tbt_ms: Math.round(audits['total-blocking-time'].numericValue),
    cls: Number(audits['cumulative-layout-shift'].numericValue.toFixed(3)),
    ttfb_ms: Math.round(audits['server-response-time'].numericValue),
    transfer_kb: Math.round(audits['total-byte-weight'].numericValue / 1000),
    requests: requests.length,
    js_kb: Math.round(
      scripts.reduce((sum, r) => sum + r.transferSize, 0) / 1000,
    ),
    cache_pct: Math.round((fromCache.length / requests.length) * 100),
    accessibility: Math.round(lhr.categories.accessibility.score * 100),
    a11y_errors: a11yErrors.length,
  };
}

// --- Kör alla mätningar ---
const results = [];
let lighthouseVersion = '';

try {
  for (const page of PAGES) {
    const url = baseUrl.replace(/\/$/, '') + page;
    const slug = page === '/' ? 'start' : page.slice(1);

    for (const mode of ['cold', 'warm']) {
      mkdirSync(join(OUT, mode), { recursive: true });

      // Varm cache: ett första besök fyller cachen och räknas inte
      if (mode === 'warm') {
        runLighthouse(url, join(profile, 'prime.json'), false);
      }

      for (let i = 1; i <= RUNS; i++) {
        console.log(`${name} | ${mode} | ${page} | körning ${i}/${RUNS}`);
        const file = join(OUT, mode, `${slug}-${i}.json`);
        const lhr = runLighthouse(url, file, mode === 'warm');
        lighthouseVersion = lhr.lighthouseVersion;
        results.push({ page, mode, run: i, ...getMetrics(lhr) });
      }
    }
  }
} finally {
  chrome.kill();
}

// --- Räkna ut medianen ---
function median(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

const keys = Object.keys(results[0]).filter(
  (k) => !['page', 'mode', 'run'].includes(k),
);
const medians = [];

for (const page of PAGES) {
  for (const mode of ['cold', 'warm']) {
    const runs = results.filter((r) => r.page === page && r.mode === mode);
    const row = { page, mode };
    for (const key of keys) row[key] = median(runs.map((r) => r[key]));
    medians.push(row);
  }
}

// --- Spara resultaten ---
writeFileSync(join(OUT, 'runs.json'), JSON.stringify(results, null, 2));
writeFileSync(join(OUT, 'median.json'), JSON.stringify(medians, null, 2));

const header = ['Sida', 'Cache', ...keys];
const lines = [
  `# Lighthouse-median: ${name}`,
  '',
  `- URL: ${baseUrl}`,
  `- Datum: ${new Date().toISOString().slice(0, 10)}`,
  `- Lighthouse ${lighthouseVersion}, mobilprofil (standard), ${RUNS} körningar per sida och cacheläge`,
  '- Medianen räknas för varje mått för sig',
  '',
  `| ${header.join(' | ')} |`,
  `| ${header.map(() => '---').join(' | ')} |`,
  ...medians.map(
    (r) =>
      `| ${[r.page, r.mode === 'cold' ? 'tom' : 'varm', ...keys.map((k) => r[k])].join(' | ')} |`,
  ),
];
writeFileSync(join(OUT, 'median.md'), lines.join('\n') + '\n');

console.log(`\nKlart! Resultat i ${OUT}/median.md`);
