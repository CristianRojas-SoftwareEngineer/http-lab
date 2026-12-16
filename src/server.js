// Servicio HTTP mínimo del laboratorio, solo con módulos nativos de Node.js.
//
// Uso: npm start  ->  http://localhost:3000

import http from 'node:http';
import { loadTraffic, summarize } from './traffic-summary.js';

const PORT = Number(process.env.PORT ?? 3000);

const products = [
  { id: 12, name: 'Teclado mecánico', price: 59990 },
  { id: 15, name: 'Monitor 27"', price: 189990 },
  { id: 21, name: 'Mouse inalámbrico', price: 19990 },
];

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

export function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, { status: 'ok' });
  }

  if (req.method === 'GET' && url.pathname === '/api/products') {
    return sendJson(res, 200, products);
  }

  const productMatch = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (req.method === 'GET' && productMatch) {
    const product = products.find((p) => p.id === Number(productMatch[1]));
    return product ? sendJson(res, 200, product) : sendJson(res, 404, { error: 'Producto no encontrado' });
  }

  if (req.method === 'GET' && url.pathname === '/api/traffic/summary') {
    return sendJson(res, 200, summarize(loadTraffic()));
  }

  return sendJson(res, 404, { error: 'Ruta no encontrada' });
}

if (process.argv[1] && process.argv[1].endsWith('server.js')) {
  http.createServer(handleRequest).listen(PORT, () => {
    console.log(`http-lab escuchando en http://localhost:${PORT}`);
  });
}
