# Resumen breve del proyecto http-lab

- Servidor HTTP hecho solo con `node:http` (`src/server.js`, puerto 3000), con rutas de salud, productos y resumen de tráfico.
- Los datos de tráfico son 51 registros sintéticos en `data/http-traffic.json`.
- Totales por método: GET 37 · POST 13 · PUT 1; por código de estado: 200: 30 · 201: 3 · 301: 2 · 401: 7 · 404: 5 · 500: 4.
- Las pruebas automatizadas pasan: 6 superadas, 0 fallidas (`npm test`).
- El proyecto incluye un servidor MCP local por `stdio` (`mcp-server/`): una herramienta de resumen completa y otra por código de estado pendiente hasta el módulo 5.

## Fuentes consultadas

- `data/http-traffic.json` — registros de tráfico analizados.
- `src/traffic-summary.js` y `src/server.js` — cálculo del resumen y servidor HTTP.
- Comandos ejecutados: `npm run summary` (cifras de este resumen) y `npm test` (6 pruebas superadas).
