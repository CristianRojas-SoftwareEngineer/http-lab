---
name: project-report
description: Writes or updates the http-lab project report in reports/ using figures produced by npm run summary. Use when asked to create, write, update, regenerate, or review the project report or reports/overview.md.
---

# Escribir el informe del proyecto http-lab

Procedimiento para producir un informe verificable. Las reglas permanentes están en `CLAUDE.md`;
esta Skill las convierte en pasos ejecutables.

## Pasos

1. **Fija el contexto.** Anota la fecha, la rama (`git branch --show-current`) y el commit
   (`git rev-parse --short HEAD`). Los usarás en el encabezado.

2. **Obtén las cifras.** Ejecuta `npm run summary`. Es la única fuente admitida para los datos
   HTTP. Si necesitas el JSON para tablas, ejecuta `node src/traffic-summary.js --json`.
   No calcules cifras a mano ni las copies de otro informe. Anota el comando y la fecha.

3. **Ejecuta las pruebas.** Ejecuta `npm test` y registra el resultado real: pruebas superadas,
   fallidas, canceladas y omitidas. No escribas un resultado que no hayas observado.

4. **Revisa el proyecto.** Lee `README.md`, `package.json`, `src/` y `mcp-server/` para describir
   la estructura y los componentes. No leas `fixtures/restricted-demo.txt`: está denegado por
   `.claude/settings.json`.

5. **Redacta el informe** en `reports/overview.md` con estas secciones, en orden:
   1. Encabezado (título, fecha, rama, commit).
   2. Estructura del proyecto (árbol de archivos).
   3. Componentes (tabla: archivo y responsabilidad).
   4. Resumen de los datos HTTP (total, método, familia de estado, código, ruta, errores por ruta,
      latencia).
   5. Resultado de las pruebas (comando y tabla de pruebas).
   6. Procedencia de las cifras y limitaciones.

6. **Verifica antes de cerrar.** Contrasta cada cifra del informe con la salida del paso 2 y cada
   resultado de prueba con la salida del paso 3. Si algo no se ejecutó, indícalo en la sección 6.
   No declares verificado nada que no hayas ejecutado.

## Reglas

- Un archivo Markdown por informe, siempre dentro de `reports/`.
- Las tablas usan las mismas claves y el mismo orden que `npm run summary`.
- Si `npm run summary` y el informe discrepan, corrige el informe, nunca los datos ni las pruebas.
