// Resumen determinista del tráfico HTTP del laboratorio.
// Es la fuente de verdad para verificar los informes que genera el agente.
//
// Uso:
//   npm run summary            -> resumen legible
//   node src/traffic-summary.js --json   -> resumen en JSON

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_DATA_PATH = path.join(__dirname, '..', 'data', 'http-traffic.json');

// Umbral a partir del cual una petición se considera lenta.
export const SLOW_THRESHOLD_MS = 1000;

export function loadTraffic(filePath = DEFAULT_DATA_PATH) {
  return JSON.parse(readFileSync(filePath, 'utf-8'));
}

function countBy(records, keyFn) {
  const counts = {};
  for (const record of records) {
    const key = keyFn(record);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  // Ordena de mayor a menor frecuencia y, a igualdad, alfabéticamente.
  return Object.fromEntries(
    Object.entries(counts).sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
  );
}

export function statusFamily(status) {
  return `${Math.floor(status / 100)}xx`;
}

export function summarize(records) {
  const durations = records.map((r) => r.duration_ms);
  const slowest = records.reduce((max, r) => (r.duration_ms > max.duration_ms ? r : max), records[0]);
  const errors = records.filter((r) => r.status >= 400);

  return {
    total: records.length,
    byMethod: countBy(records, (r) => r.method),
    byStatusFamily: countBy(records, (r) => statusFamily(r.status)),
    byStatus: countBy(records, (r) => r.status),
    byPath: countBy(records, (r) => r.path),
    errorsByPath: countBy(errors, (r) => `${r.path} (${r.status})`),
    latency: {
      averageMs: Math.round(durations.reduce((a, b) => a + b, 0) / records.length),
      maxMs: slowest.duration_ms,
      slowestPath: slowest.path,
      slowRequests: records.filter((r) => r.duration_ms > SLOW_THRESHOLD_MS).length,
    },
  };
}

function formatCounts(counts) {
  return Object.entries(counts)
    .map(([key, value]) => `${key}: ${value}`)
    .join(' · ');
}

export function formatSummary(summary) {
  return [
    'Resumen del tráfico HTTP (data/http-traffic.json)',
    '',
    `Total de registros:      ${summary.total}`,
    `Por método:              ${formatCounts(summary.byMethod)}`,
    `Por familia de estado:   ${formatCounts(summary.byStatusFamily)}`,
    `Por código de estado:    ${formatCounts(summary.byStatus)}`,
    '',
    'Por ruta:',
    ...Object.entries(summary.byPath).map(([p, n]) => `  ${p}: ${n}`),
    '',
    'Errores (4xx y 5xx) por ruta:',
    ...Object.entries(summary.errorsByPath).map(([p, n]) => `  ${p}: ${n}`),
    '',
    `Latencia media:          ${summary.latency.averageMs} ms`,
    `Latencia máxima:         ${summary.latency.maxMs} ms (${summary.latency.slowestPath})`,
    `Peticiones lentas (>${SLOW_THRESHOLD_MS} ms): ${summary.latency.slowRequests}`,
  ].join('\n');
}

// Ejecución directa: imprime el resumen.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const summary = summarize(loadTraffic());
  console.log(process.argv.includes('--json') ? JSON.stringify(summary, null, 2) : formatSummary(summary));
}
