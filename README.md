# http-lab

Laboratorio del curso **Construcción de Hackbots de IA para Pentesting Web**, etapa I: fundamentos y desarrollo de sistemas agénticos con Claude Code.

`http-lab` es un servicio web pequeño escrito en Node.js, con registros de tráfico HTTP de ejemplo y pruebas automatizadas. En el curso es el proyecto de práctica: empieza como un proyecto convencional y, módulo a módulo, el agente y tú le agregan instrucciones, permisos, una Skill, un subagente y un servidor MCP.

## Cómo empezar

Sigue la **guía de arranque**: está en la **Guía del alumno** del módulo 1, después del punto de partida y antes de la actividad, en la rama [`guias`](https://github.com/CristianRojas-SoftwareEngineer/http-lab/tree/guias). Explica qué instalar, cómo descargar este proyecto, cómo abrirlo en VS Code y cómo comprobar que funciona.

## Qué contiene

```text
http-lab/
├── package.json               comandos del proyecto (npm test, npm run summary, npm start)
├── src/
│   ├── server.js              el servidor web
│   └── traffic-summary.js     el cálculo del resumen del tráfico
├── data/
│   └── http-traffic.json      registros de tráfico HTTP de ejemplo
├── fixtures/
│   └── restricted-demo.txt    archivo de apoyo para el módulo 2
├── tests/
│   └── traffic-summary.test.js  pruebas automatizadas
├── mcp-server/                servidor MCP elemental (módulo 5)
└── reports/                   aquí se guardan los informes que genera el agente
```

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta las pruebas automatizadas |
| `npm run summary` | Imprime el resumen del tráfico HTTP: la fuente de verdad para verificar los informes del agente |
| `npm start` | Inicia el servidor web en http://localhost:3000 (`Ctrl + C` para detenerlo) |

El proyecto no tiene dependencias externas: no hace falta `npm install` en la raíz. La carpeta `mcp-server/` sí las tiene; se instalan al preparar el módulo 5.

## Ramas

| Rama | Contenido |
|---|---|
| `main` | El proyecto inicial (esta rama) |
| `guias` | Las guías del participante de cada módulo |
| `solucion/modulo-1-fundamentos`, `solucion/modulo-2-configuracion`, `solucion/modulo-3-skills`, `solucion/modulo-4-subagentes`, `solucion/modulo-5-mcp` | La solución de referencia de cada módulo, construida sobre la anterior |

Si te atrasas, clona en otra carpeta la solución del módulo anterior: lo explica la sección «Si te atrasas» de cada guía.
