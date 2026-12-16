# Comparativa de mecanismos

| Criterio | Skill (`/resumen-http`) | Subagente (`revisor-http`) | Herramienta MCP (Engram / Codebase Memory) |
|---|---|---|---|
| ¿Dónde se ejecuta? | En el contexto principal del agente | En un contexto aislado, propio | Fuera del modelo, en un servidor ya construido |
| ¿Qué contexto consume? | El de la conversación; su texto se carga bajo demanda | Su propio contexto; devuelve solo el resultado | Los esquemas y la memoria o el índice que consulta el servidor |
| ¿Cómo se controla? | Declara sus herramientas (`allowed-tools`); no pide permiso por herramienta | Recibe solo las herramientas acotadas (mínimo privilegio) | Registro, alcance, aprobación por herramienta y privilegios del servidor |
| ¿Es reproducible su resultado? | No necesariamente: la ejecuta un modelo y puede variar | No necesariamente: la ejecuta un modelo y puede variar | Depende del estado vigente: datos guardados, índice y cobertura |
| ¿Cuándo conviene? | Un procedimiento reutilizable que el modelo debe seguir paso a paso | Repartir una tarea a un especialista sin contaminar el contexto principal | Persistir memoria entre sesiones o consultar relaciones de código ya calculadas |

## Fuentes consultadas

- Lo observado en los módulos 3, 4 y 5 con el laboratorio `http-lab`.
- U3 y U4: `npm run summary` como fuente de verdad de las cifras de tráfico.
- U5: nota recuperada por Engram entre sesiones y llamadores de Codebase Memory contrastados con el código fuente.
