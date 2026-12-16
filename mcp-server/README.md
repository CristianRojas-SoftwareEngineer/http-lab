# Servidor MCP de http-lab

Servidor MCP elemental que se usa en el **módulo 5** del curso. Expone dos herramientas:

| Herramienta | Estado | Qué hace |
|---|---|---|
| `get_http_summary` | Completa | Devuelve el resumen del tráfico HTTP (el mismo cálculo que `npm run summary`) |
| `get_requests_by_status` | **Pendiente** | Debe devolver cuántas peticiones tienen un código de estado dado y en qué rutas |

## Instalar sus dependencias

Este servidor sí tiene dependencias (el SDK oficial de MCP). Instálalas una vez, desde la raíz del proyecto:

```bash
cd mcp-server
npm install
cd ..
```

## Registrarlo en Claude Code

Desde la raíz del proyecto:

```bash
claude mcp add --transport stdio --scope project http-lab -- node mcp-server/server.js
```

Esto crea el archivo `.mcp.json` en la raíz del proyecto.
