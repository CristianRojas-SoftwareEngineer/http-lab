---
name: resumen-http
description: Analiza los registros de tráfico HTTP del laboratorio
  (data/http-traffic.json) y genera un informe estructurado con métodos,
  rutas, códigos de estado y patrones. Usar cuando se pida resumir o
  analizar el tráfico HTTP.
allowed-tools: Read, Grep, Glob, Write
---

# Resumen de tráfico HTTP

## Procedimiento
1. Lee data/http-traffic.json.
2. Cuenta las peticiones por método y por ruta.
3. Agrupa los códigos de estado por familia (2xx, 3xx, 4xx, 5xx).
4. Identifica patrones: rutas con errores recurrentes y latencias
   anómalas (más de 1000 ms).
5. Escribe reports/resumen-http.md con estas secciones, en este orden:
   Totales · Métodos · Rutas · Códigos de estado · Patrones observados.

## Reglas
- Usa solo datos del archivo; no inventes valores.
- Indica el número total de registros analizados.
