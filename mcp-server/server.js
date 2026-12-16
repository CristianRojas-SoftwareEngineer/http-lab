// Servidor MCP elemental del laboratorio http-lab.
//
// Expone herramientas que consultan los registros de tráfico HTTP usando el mismo
// código que `npm run summary` (src/traffic-summary.js). Se comunica por stdio:
// Claude Code lo inicia como un proceso local.
//
// Registro (desde la raíz del proyecto):
//   claude mcp add --transport stdio --scope project http-lab -- node mcp-server/server.js

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { loadTraffic, summarize } from '../src/traffic-summary.js';

const server = new McpServer({ name: 'http-lab', version: '1.0.0' });

// Herramienta 1 (completa): resumen del tráfico.
server.registerTool(
  'get_http_summary',
  {
    title: 'Resumen del tráfico HTTP',
    description:
      'Devuelve el resumen del tráfico HTTP del laboratorio: total de registros, peticiones por método, ' +
      'por familia y código de estado, por ruta, errores por ruta y latencias.',
    inputSchema: {},
  },
  async () => {
    const summary = summarize(loadTraffic());
    return { content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }] };
  },
);

// Herramienta 2 (PENDIENTE: se completa en el módulo 5).
// Debe devolver cuántas peticiones tienen el código de estado indicado y en qué rutas.
server.registerTool(
  'get_requests_by_status',
  {
    title: 'Peticiones por código de estado',
    description: 'Devuelve cuántas peticiones tienen un código de estado HTTP dado (por ejemplo 404) y en qué rutas.',
    inputSchema: { status: z.number().int().describe('Código de estado HTTP, por ejemplo 404') },
  },
  async ({ status }) => {
    // TODO (módulo 5): reemplaza estas dos líneas por la implementación.
    //   1. Filtra loadTraffic() por los registros cuyo campo `status` sea igual a `status`.
    //   2. Devuelve { status, total, byPath } siguiendo el patrón de get_http_summary.
    const result = { status, pendiente: 'Esta herramienta todavía no está implementada.' };
    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
  },
);

await server.connect(new StdioServerTransport());
