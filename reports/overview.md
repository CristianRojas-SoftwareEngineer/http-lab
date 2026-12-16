# Informe general de http-lab

Fecha del informe: 2026-12-16 · Rama: `main` (commit `51277e7`)

## 1. Estructura del proyecto

```text
http-lab/
├── package.json                  comandos: start, test, summary (Node.js >= 20, módulos ES)
├── README.md                     descripción del laboratorio y de sus ramas
├── .gitignore                    ignora node_modules/ y .claude/settings.local.json
├── src/
│   ├── server.js                 servidor web
│   └── traffic-summary.js        cálculo del resumen del tráfico HTTP
├── data/
│   └── http-traffic.json         51 registros de tráfico HTTP de ejemplo
├── fixtures/
│   └── restricted-demo.txt       archivo restringido de demostración (módulo 2)
├── tests/
│   └── traffic-summary.test.js   pruebas automatizadas (node:test)
├── mcp-server/                   servidor MCP elemental (módulo 5)
│   ├── package.json              dependencias: @modelcontextprotocol/sdk, zod
│   ├── server.js
│   └── README.md
└── reports/                      informes generados por el agente
```

La raíz no tiene dependencias externas. Solo `mcp-server/` necesita `npm install`.

## 2. Componentes

| Componente | Descripción |
|---|---|
| `src/server.js` | Servidor HTTP hecho solo con `node:http`, en el puerto 3000 (`npm start`). Rutas GET: `/api/health`, `/api/products`, `/api/products/:id` y `/api/traffic/summary`. Los 3 productos están escritos en el código. Cualquier otra ruta responde 404. |
| `src/traffic-summary.js` | `loadTraffic()` lee el JSON. `summarize()` agrupa por método, familia de estado, código, ruta y errores por ruta (estado ≥ 400), y calcula la latencia (media, máxima, ruta más lenta y peticiones de más de 1000 ms). Es la fuente de verdad para verificar los informes (`npm run summary`, `--json`). |
| `tests/traffic-summary.test.js` | 6 pruebas que fijan las cifras esperadas del conjunto de datos. |
| `data/http-traffic.json` | Registros con `timestamp`, `method`, `path`, `status`, `duration_ms` y `user_agent`. No los generó `src/server.js`: incluyen rutas que el servidor no implementa (`/api/orders`, `/api/login`, `/admin`, etc.). |
| `fixtures/restricted-demo.txt` | Archivo señuelo del módulo 2 para comprobar que una restricción de Claude Code se aplica de verdad. |
| `mcp-server/server.js` | Servidor MCP por stdio. `get_http_summary` está completa y reutiliza `summarize()`. `get_requests_by_status` está **pendiente** (TODO del módulo 5). |

## 3. Resumen de los datos HTTP

51 registros del 2026-12-01, entre las 10:02:28 y las 11:49:50 UTC.

### Por método

| Método | Peticiones |
|---|---|
| GET | 37 |
| POST | 13 |
| PUT | 1 |
| **Total** | **51** |

### Por familia de estado

| Familia | Peticiones |
|---|---|
| 2xx | 33 |
| 3xx | 2 |
| 4xx | 12 |
| 5xx | 4 |

### Por código de estado

| Código | Peticiones |
|---|---|
| 200 | 30 |
| 401 | 7 |
| 404 | 5 |
| 500 | 4 |
| 201 | 3 |
| 301 | 2 |

### Observaciones

- `POST /api/orders` devuelve **500 cuatro veces**, siempre con latencias cercanas a 1 s (983–1211 ms).
- `/api/reports/monthly` es la ruta más lenta: 3 peticiones entre 2634 y 3055 ms.
- Hay 6 peticiones de más de 1000 ms y la latencia media es de unos 305 ms.
- `/admin` responde **401 en sus 4 peticiones**, todas desde `curl` o `python-requests`.
- `/api/login`: 3 accesos correctos (200) y 3 rechazados (401).

### Procedencia de las cifras

- **Confirmadas por las pruebas:** el total (51), los totales por método y por familia de estado, los 4 errores 500 de `/api/orders`, la ruta más lenta y las 6 peticiones lentas.
- **Calculadas a mano a partir del JSON:** el desglose por código individual, la latencia media y los rangos de latencia. Estas cifras cuadran con los totales confirmados, pero no se contrastaron con `npm run summary` porque ese comando no se aprobó en esta sesión.

## 4. Resultado de las pruebas

Comando: `npm test` (`node --test`). **6 de 6 pruebas pasaron**, sin fallos, cancelaciones ni pruebas omitidas (unos 108 ms).

| Prueba | Resultado |
|---|---|
| cuenta el total de registros | ✔ |
| agrupa las peticiones por método | ✔ |
| agrupa los códigos de estado por familia | ✔ |
| identifica la ruta con errores de servidor | ✔ |
| detecta la ruta más lenta | ✔ |
| calcula la familia de un código de estado | ✔ |

Las pruebas solo cubren `src/traffic-summary.js`. `src/server.js` y `mcp-server/server.js` no tienen pruebas automatizadas.
