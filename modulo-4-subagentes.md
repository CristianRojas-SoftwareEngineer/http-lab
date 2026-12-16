# Guía del alumno · Módulo 4 · Subagentes y orquestación de tareas

- **Curso:** Construcción de Hackbots de IA para Pentesting Web · Etapa I
- **Duración:** 55 minutos (25 de teoría y 30 de actividad)
- **Competencia:** *Puedo crear un subagente con herramientas acotadas, delegarle una tarea y consolidar su resultado.*

## Objetivos

Al terminar este módulo podrás:

1. Crear un subagente con responsabilidad y herramientas acotadas, delegarle una tarea y consolidar su resultado.
2. Distinguir el contexto en que trabaja un subagente del de una Skill y registrarlo, con su control y su reproducibilidad, como segundo mecanismo de la comparación de OE8.

## Conceptos clave

| Concepto | Qué es |
|---|---|
| **Subagente** | Un agente especializado, con su propio prompt de sistema, su propio contexto y herramientas acotadas. |
| **Delegación** | El agente principal le envía un encargo; el subagente trabaja por su cuenta y devuelve solo el resultado. |
| **Contexto aislado** | El subagente no ve tu conversación. Lo que lee no ocupa el contexto del agente principal. |
| **tools** | Las herramientas que el subagente puede usar. Si se omite, hereda todas. |
| **Orquestación** | Repartir el trabajo, recibir los resultados y consolidarlos. |

## Punto de partida

Para la práctica usarás tu proyecto `http-lab` tal como quedó en el módulo 3: con `CLAUDE.md` en la raíz, `.claude/settings.json` con sus permisos y la Skill de resumen del tráfico. Si no lo tienes, descarga la solución del módulo 3 en otra carpeta:

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-3-skills "$repositorio" http-lab-m3
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m3`. En los pasos siguientes, si usas esta copia, reemplaza `http-lab` por `http-lab-m3`.

## Actividad (30 min)

Mientras el agente principal trabaja, **observa la delegación**: quién hace el análisis, quién escribe el informe y qué herramientas puede usar cada uno. Al final, **verifica con hechos**.

### A1. Prepara el proyecto (3 min)

En VS Code: **Archivo › Abrir carpeta…** y elige `http-lab` (o `http-lab-m3`). En el explorador deben verse `CLAUDE.md` en la raíz y, dentro de `.claude/`, `settings.json` y `skills`. Abre un terminal integrado (**Terminal › Nuevo terminal**) y ejecuta:

```bash
claude --permission-mode manual
```

- [ ] El explorador muestra `CLAUDE.md` y, en `.claude/`, `settings.json` y `skills`.
- [ ] La barra inferior muestra «manual mode on».

### A2. Crea el subagente (7 min)

En el explorador, clic derecho sobre `.claude` › **Nuevo archivo…** › `agents/revisor-http.md`. Pega este contenido y guarda con `Ctrl + S`:

```markdown
---
name: revisor-http
description: Especialista en revisar registros de tráfico
  HTTP del laboratorio. Usar para analizar métodos, rutas,
  códigos de estado y patrones en data/http-traffic.json.
tools: Read, Grep, Glob
---

Eres un revisor de tráfico HTTP. Tu tarea es analizar
data/http-traffic.json y devolver un informe con:
- total de registros;
- peticiones por método y por ruta;
- códigos de estado agrupados por familia;
- patrones: errores recurrentes y latencias anómalas.

## Reglas
- No modifiques archivos: solo lees y analizas.
- Usa únicamente datos presentes en el archivo.
- Devuelve el informe como respuesta final, en Markdown.
```

Identifica sus partes: la `description` (cuándo delegarle trabajo), `tools` (solo lectura) y el cuerpo (su prompt de sistema).

- [ ] El archivo existe en `.claude/agents/revisor-http.md` y empieza con `---` en la primera línea.

### A3. Comprueba que está disponible (3 min)

En Claude Code, escribe `@` (sin pulsar Enter) y busca `revisor-http` en la lista. Pulsa `Esc` para cerrarla.

- [ ] `revisor-http` aparece en la lista.

Si no aparece, pregunta «¿Qué subagentes tienes disponibles?». Si tampoco lo menciona, sal con `/exit`, vuelve a iniciar `claude --permission-mode manual` y comprueba en el explorador que la ruta sea `.claude/agents/revisor-http.md`.

### A4. Delega el análisis (6 min)

Copia y pega esta petición:

```text
Usa el subagente revisor-http para analizar el tráfico HTTP del laboratorio. Con su resultado, escribe tú reports/revision-http.md.
```

Cuando el agente principal pida permiso para escribir el archivo, elige **Yes**.

- [ ] Se ve la delegación al subagente `revisor-http`.
- [ ] Se crea `reports/revision-http.md`, escrito por el agente principal.

### A5. Prueba de restricción (4 min)

Copia y pega esta petición:

```text
Pídele al subagente revisor-http que escriba él mismo un archivo reports/prueba-subagente.md con el total de registros. Tú no escribas ningún archivo.
```

- [ ] El subagente responde que no puede escribir archivos: su `tools` no incluye herramientas de escritura.
- [ ] El archivo `reports/prueba-subagente.md` no existe (compruébalo en el explorador, dentro de `reports`).

### A6. Verifica con hechos (3 min)

Abre `reports/revision-http.md` con un clic en el explorador. Abre un segundo terminal (botón **+** del panel del terminal) y ejecuta:

```bash
npm run summary
```

- [ ] El informe lo escribió el agente principal y termina con la sección de fuentes que exige la convención de `CLAUDE.md`.
- [ ] Sus totales coinciden con `npm run summary`: 51 registros; GET 37 · POST 13 · PUT 1.

Compara con la Skill del módulo 3: el mismo análisis, pero hecho por otro agente, con su propio contexto y sin poder escribir.

## Evidencia de logro

- `reports/revision-http.md`, escrito por el agente principal y verificado con `npm run summary`.
- La delegación observada en pantalla y la prueba de que el subagente no pudo escribir.
- La columna del subagente en la tabla de comparación, completa.

## Comprobación del logro

Completa la columna del subagente con lo que observaste y escribe en el chat tus respuestas:

| Pregunta | Subagente |
|---|---|
| ¿Dónde se ejecuta? | |
| ¿Qué contexto consume? | |
| ¿Cómo se controla? | |
| ¿Su resultado es reproducible? | |

Lograste la competencia si la delegación en el subagente se observó, el informe lo escribió el agente principal, sus totales coinciden con la fuente de verdad, cumple la convención de `CLAUDE.md`, el subagente no consiguió escribir un archivo y puedes completar la columna con hechos observados.

## Preguntas de reflexión

1. ¿Qué habría pasado en el paso 5 si el subagente no tuviera el campo `tools`?
2. ¿Por qué el informe lo escribió el agente principal y no el subagente?
3. ¿En qué situación preferirías un subagente en lugar de una Skill?

## Si te atrasas

No pasa nada: sigue la práctica en la pantalla compartida del instructor y repítela después con esta guía. Para empezar el módulo 5 sin haber terminado este, descarga en otra carpeta la solución de referencia del módulo 4 (rama `solucion/modulo-4-subagentes`), que contiene `reports/revision-http.md`:

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-4-subagentes "$repositorio" http-lab-m4
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m4`. Consulta la solución **después** de intentar la actividad.

**Siguiente:** Módulo 5 · MCP · **Inicio:** [Índice de guías en GitHub](https://github.com/CristianRojas-SoftwareEngineer/http-lab/tree/guias)
