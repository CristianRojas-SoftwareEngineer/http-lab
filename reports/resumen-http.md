# Resumen de tráfico HTTP

## Totales

Registros analizados: **51**.

## Métodos

- GET: 37
- POST: 13
- PUT: 1

## Rutas

- `/api/products`: 8
- `/api/orders`: 7
- `/api/health`: 6
- `/api/login`: 6
- `/`: 6
- `/api/products/12`: 4
- `/admin`: 4
- `/api/reports/monthly`: 3
- `/api/v1/catalog`: 2
- `/api/products/999`: 2
- `/old-home`: 2
- `/favicon.ico`: 1

## Códigos de estado

Por familia: 2xx: 33 · 3xx: 2 · 4xx: 12 · 5xx: 4.

Por código: 200: 30 · 201: 3 · 301: 2 · 401: 7 · 404: 5 · 500: 4.

## Patrones observados

- `POST /api/orders` devuelve 500 cuatro veces, con latencias cercanas a 1 s: es la única ruta con errores 5xx.
- La ruta más lenta es `/api/reports/monthly` (3055 ms); hay 6 peticiones por encima de 1000 ms y la latencia media es 305 ms.
- Los 404 se concentran en `/api/products/999` (2), `/api/v1/catalog` (2) y `/favicon.ico` (1).
- `/old-home` responde 301 (redirección) en sus 2 peticiones.

## Fuentes consultadas

- `data/http-traffic.json` — registros analizados (51).
- Comando de contraste: `npm run summary`.
