# Guía del alumno · Módulo 5 · Model Context Protocol (MCP): integración y herramientas

- **Curso:** Construcción de Hackbots de IA para Pentesting Web · Etapa I
- **Duración:** 55 minutos (25 de teoría y 30 de actividad)
- **Competencia:** *Puedo completar una herramienta de un servidor MCP, conectarlo a Claude Code y controlar su uso, y justificar cuándo conviene una Skill, un subagente o una herramienta MCP.*

## Objetivos

Al terminar este módulo podrás:

1. Explicar la arquitectura de MCP, completar una herramienta en un servidor MCP elemental, registrarlo y utilizarlo desde Claude Code, y reconocer cómo se conecta un servidor remoto.
2. Comparar Skills, subagentes y herramientas MCP, y justificar cuándo conviene cada uno.

## Conceptos clave

| Concepto | Qué es |
|---|---|
| **MCP** | Protocolo estándar para que un agente descubra y use herramientas y datos externos, sin que cada conexión sea a medida. |
| **Host · cliente · servidor** | El host es la aplicación que usa el agente (aquí, Claude Code); mantiene un cliente por cada servidor; el servidor expone capacidades y ejecuta el trabajo. |
| **Tools, Resources, Prompts** | Tres capacidades que un servidor puede exponer: acciones que el agente invoca (`Tools`), datos que el cliente lee (`Resources`) y plantillas (`Prompts`). En este módulo usamos `Tools`. |
| **stdio / HTTP** | Servidor local, que Claude Code inicia como proceso, o servidor remoto, al que se conecta por URL. La práctica es local por `stdio`. |
| **`.mcp.json`** | Archivo del proyecto con los servidores de ámbito `project`. Claude Code pide aprobación antes de usarlos. |
| **`mcp__<servidor>__<herramienta>`** | Nombre completo de una herramienta conectada (por ejemplo, `mcp__http-lab__get_http_summary`). Es el nombre que se usa en las reglas de permiso. |
| **Fuente de verdad** | `npm run summary`: calcula el resumen del tráfico con código, sin modelo, y siempre da lo mismo. |

## Punto de partida

Tu proyecto `http-lab` del módulo 4 abierto en VS Code. Trae la carpeta `mcp-server/` actualizándolo desde el terminal integrado:

```bash
git pull
```

Si el proyecto es tu clon del módulo 4 anterior a esta carpeta, `git pull` la agrega sin tocar tus archivos propios (`CLAUDE.md`, `.claude/`, `reports/`). Si ya existe `mcp-server/`, no necesitas hacer nada más en este paso.

## Actividad (30 min)

### A1. Actualiza e inspecciona el servidor (3 min)

En el terminal integrado, desde la raíz del proyecto (si acabas de clonar en otra carpeta, entra en ella primero):

```bash
cd mcp-server
npm install
cd ..
```

Esto corre en Windows, macOS y Linux. Instala las dependencias del servidor MCP; la raíz del proyecto no las necesita para esta práctica.

Abre `mcp-server/server.js` en el explorador de VS Code y busca este bloque:

```js
    // TODO (módulo 5): reemplaza estas dos líneas por la implementación.
```

- [ ] `npm install` terminó sin errores.
- [ ] Viste las dos herramientas registradas: `get_http_summary` (completa) y `get_requests_by_status` (pendiente, marcada con `TODO`).

### A2. Completa la herramienta `get_requests_by_status` (6 min)

Reemplaza las dos líneas del bloque `TODO` por este código, guarda el archivo con `Ctrl` + `S` y ciérralo:

```js
    const records = loadTraffic().filter((r) => r.status === status);
    const byPath = {};
    for (const r of records) byPath[r.path] = (byPath[r.path] ?? 0) + 1;
    const result = { status, total: records.length, byPath };
```

La herramienta reutiliza `loadTraffic()`, la misma función con la que `npm run summary` calcula las cifras en el módulo 1. No calcula nada el agente: lo calcula este código fijo.

- [ ] El archivo quedó guardado, sin el bloque `TODO`.

### A3. Registra el servidor (3 min)

Si Claude Code está abierto, sal con `/exit`. En el terminal integrado, desde la raíz del proyecto, ejecuta:

```bash
claude mcp add --transport stdio --scope project http-lab -- node mcp-server/server.js
```

Abre `.mcp.json` en el explorador y comprueba que contiene el servidor `http-lab`, con `command: node` y `args: ["mcp-server/server.js"]`.

- [ ] Se creó `.mcp.json` con el servidor `http-lab`.

### A4. Conecta el servidor (3 min)

Inicia Claude Code con `claude --permission-mode manual`. Como el servidor viene de `.mcp.json`, Claude Code pide aprobación para usarlo: apruébala. Luego ejecuta `/mcp`:

- [ ] `http-lab` aparece conectado, con las herramientas `get_http_summary` y `get_requests_by_status`.
- [ ] Pulsa `Esc` para cerrar `/mcp`.

### A5. Usa la herramienta y controla su uso (4 min)

**a)** Pega esta petición:

```text
Usa get_http_summary para obtener el resumen del tráfico y get_requests_by_status para ver las peticiones con estado 404.
```

Claude Code pide permiso para cada herramienta MCP: elige **Yes** en cada diálogo.

- [ ] `get_http_summary` informa 51 registros, como `npm run summary`.
- [ ] `get_requests_by_status` devuelve para el 404: total 5 · `/api/products/999`: 2 · `/api/v1/catalog`: 2 · `/favicon.ico`: 1.

**b)** Ahora permite una sola de las dos herramientas. Abre `.claude/settings.json` en el explorador y agrega esta línea a la lista `allow` **existente**, sin borrar las reglas que ya tengas del módulo 2:

```json
"mcp__http-lab__get_http_summary"
```

Sal de Claude Code con `/exit`, vuelve a iniciarlo y repite la petición de «a».

- [ ] `get_http_summary` se ejecuta sin pedir permiso.
- [ ] `get_requests_by_status` sigue pidiendo permiso: la regla es por herramienta, no por servidor.

### A6. Compara los tres mecanismos (5 min)

Completa la tabla con lo que observaste en los módulos 3, 4 y 5, y guárdala en donde puedas mostrarla al final (puedes pedirle a Claude Code que la escriba en `reports/comparativa-mecanismos.md` con tus respuestas):

| Criterio | Skill (`/resumen-http`) | Subagente (`revisor-http`) | Herramienta MCP (`get_http_summary`) |
|---|---|---|---|
| ¿Dónde se ejecuta? | | | |
| ¿Qué contexto consume? | | | |
| ¿Cómo se controla? | | | |
| ¿Es reproducible su resultado? | | | |
| ¿Cuándo conviene? | | | |

## Evidencia de logro

- El servidor `http-lab` conectado (`/mcp`) y la herramienta completada devolviendo para el código 404 la misma cantidad que la fuente de verdad: total 5, con su desglose por ruta.
- La observación del control: con la regla `allow`, solo `get_http_summary` deja de pedir aprobación.
- La tabla comparativa de los tres mecanismos, con una justificación de cuándo conviene cada uno apoyada en un hecho observado.

## Comprobación del logro

Completa la tabla de A6 con lo que viste y escribe en el chat:

1. La cantidad que devolvió tu herramienta para el 404 y si coincide con `npm run summary`.
2. Qué herramienta dejó de pedir permiso con la regla y cuál siguió pidiéndolo.
3. Cuándo conviene cada mecanismo, con un hecho de esta etapa.

Lograste la competencia si, conectado el servidor, tu herramienta devuelve para un código de estado la misma cantidad que la fuente de verdad; la regla de permiso hace que solo la herramienta permitida deje de pedir aprobación; y tu tabla compara los tres mecanismos justificando cuándo conviene cada uno con un hecho observado en las unidades.

## Preguntas de reflexión

1. ¿Por qué el resultado de `get_http_summary` es idéntico en cada ejecución y el de una Skill puede variar, aunque ambas «saben» del mismo JSON?
2. ¿Qué riesgo asumes al registrar un servidor MCP local que descargas de internet? ¿Qué cambia si el servidor es remoto?
3. En un Hackbot de pentesting, ¿qué herramientas de seguridad conectarías por MCP y cuáles dejarías como Skill o subagente? ¿Por qué?

## Si te atrasas

Sigue la práctica en la pantalla compartida del instructor y repítela después con esta guía. Para empezar desde el punto correcto del laboratorio, descarga en otra carpeta la solución de referencia del módulo 4, que contiene la Skill de resumen y el subagente revisor:

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-4-subagentes "$repositorio" http-lab-m4
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m4` y haz A1 (`git pull` trae `mcp-server/`). Consulta la solución **después** de intentar la actividad.

**Cierre:** este es el último módulo de la etapa I. La solución de referencia del módulo 5 se publica en la rama `solucion/modulo-5-mcp`.
