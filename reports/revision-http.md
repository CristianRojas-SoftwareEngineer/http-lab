# Revisión del tráfico HTTP

Informe escrito por el agente principal con el resultado del subagente `revisor-http`, que analizó `data/http-traffic.json` en su propio contexto y sin herramientas de escritura.

## Totales

Registros analizados: **51**. El subagente no escribió ningún archivo; este informe lo escribió el agente principal.

## Métodos

- GET: 37
- POST: 13
- PUT: 1

## Rutas principales

- `/api/products`: 8
- `/api/orders`: 7
- `/api/health`: 6
- `/api/login`: 6
- `/`: 6

## Códigos de estado

Por familia: 2xx: 33 · 3xx: 2 · 4xx: 12 · 5xx: 4.

Por código: 200: 30 · 201: 3 · 301: 2 · 401: 7 · 404: 5 · 500: 4.

## Patrones observados

- `POST /api/orders` devuelve 500 cuatro veces, con latencias cercanas a 1 s: es la única ruta con errores 5xx.
- La ruta más lenta es `/api/reports/monthly` (3055 ms); hay 6 peticiones por encima de 1000 ms y la latencia media es 305 ms.
- Los 404 se concentran en `/api/products/999` (2), `/api/v1/catalog` (2) y `/favicon.ico` (1).

## Fuentes consultadas

- `data/http-traffic.json` — registros analizados por el subagente (51).
- Comando de contraste ejecutado por el agente principal: `npm run summary`.
