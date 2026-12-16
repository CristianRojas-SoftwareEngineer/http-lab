import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTraffic, summarize, statusFamily } from '../src/traffic-summary.js';

const summary = summarize(loadTraffic());

test('cuenta el total de registros', () => {
  assert.equal(summary.total, 51);
});

test('agrupa las peticiones por método', () => {
  assert.deepEqual(summary.byMethod, { GET: 37, POST: 13, PUT: 1 });
});

test('agrupa los códigos de estado por familia', () => {
  assert.equal(summary.byStatusFamily['2xx'], 33);
  assert.equal(summary.byStatusFamily['3xx'], 2);
  assert.equal(summary.byStatusFamily['4xx'], 12);
  assert.equal(summary.byStatusFamily['5xx'], 4);
});

test('identifica la ruta con errores de servidor', () => {
  assert.equal(summary.errorsByPath['/api/orders (500)'], 4);
});

test('detecta la ruta más lenta', () => {
  assert.equal(summary.latency.slowestPath, '/api/reports/monthly');
  assert.equal(summary.latency.slowRequests, 6);
});

test('calcula la familia de un código de estado', () => {
  assert.equal(statusFamily(404), '4xx');
  assert.equal(statusFamily(201), '2xx');
});
