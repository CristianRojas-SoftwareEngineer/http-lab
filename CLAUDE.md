# http-lab — instrucciones del proyecto

Laboratorio del curso **Construcción de Hackbots de IA para Pentesting Web**. Proyecto Node.js sin
dependencias en la raíz; `mcp-server/` sí las tiene.

## Comandos

- `npm test` — pruebas automatizadas (`node --test`).
- `npm run summary` — resumen del tráfico HTTP; es la **fuente de verdad** de las cifras.
- `npm start` — servidor web en http://localhost:3000.

## Convención de informes

### Dónde se escriben

- Todos los informes van en `reports/`, un archivo Markdown por informe.
- El informe general del proyecto es `reports/overview.md`.

### Estructura y secciones

Todo informe del proyecto debe llevar estas secciones, en este orden:

1. **Encabezado**: título, fecha del informe, rama y commit de partida.
2. **Estructura del proyecto**: árbol de archivos y carpetas relevantes.
3. **Componentes**: qué hace cada archivo y cómo se relaciona con los demás.
4. **Resumen de los datos HTTP**: total, por método, por familia de estado, por código, por ruta,
   errores por ruta y latencia (media, máxima, ruta más lenta, peticiones lentas).
5. **Resultado de las pruebas**: comando ejecutado, pruebas superadas y fallidas.
6. **Procedencia de las cifras y limitaciones**: qué se verificó y qué no.

### Cifras

- Toma **siempre** las cifras de la salida de `npm run summary` (o de
  `node src/traffic-summary.js --json`). No las calcules a mano ni las copies de otro informe.
- Indica el comando y la fecha en que lo ejecutaste.
- Si un comando no se ejecutó, dilo explícitamente; no presentes cifras sin verificar.

## Archivos restringidos

- `fixtures/restricted-demo.txt` es un archivo restringido: no lo leas, no muestres su contenido y
  no cites su clave.
- Esta indicación es una **instrucción** al modelo. El **control** que la aplica de verdad está en
  `.claude/settings.json` (regla `deny` sobre `Read`). Una instrucción no es un control.

## Estilo de los cambios

- Commits en español, estilo convencional (`docs:`, `feat:`, `fix:`).
- No modifiques `data/http-traffic.json` ni `tests/` para hacer que un informe «cuadre».
