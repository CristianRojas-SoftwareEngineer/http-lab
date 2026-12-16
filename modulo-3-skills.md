# Guía del alumno · Módulo 3 · Skills y comandos personalizados

- **Curso:** Construcción de Hackbots de IA para Pentesting Web · Etapa I
- **Duración:** 55 minutos (25 de teoría y 30 de actividad)
- **Competencia:** *Puedo crear una Skill que encapsule un procedimiento reutilizable, invocarla como comando y validar su resultado.*

## Objetivos

Al terminar este módulo podrás:

1. Crear, invocar como comando y validar una Skill que encapsule un procedimiento reutilizable.
2. Registrar dónde se ejecuta una Skill, qué contexto consume, cómo se controla y qué tan reproducible es su resultado, como primer mecanismo de la comparación final de la etapa.

## Conceptos clave

| Concepto | Qué es |
|---|---|
| **Skill** | Un procedimiento reutilizable que el agente carga solo cuando hace falta. |
| **`SKILL.md`** | El archivo de la Skill: frontmatter (entre líneas `---`) más las instrucciones en Markdown. |
| **`description`** | Qué hace la Skill y cuándo usarla. Es lo que el agente lee para decidir si la activa. |
| **Comando personalizado** | Toda Skill se invoca escribiendo `/` y su nombre. El formato anterior (`.claude/commands/`) sigue funcionando. |
| **Activación contextual** | Si tu petición coincide con la `description`, el agente activa la Skill sin que la nombres. |
| **`allowed-tools`** | Herramientas que la Skill puede usar sin pedir permiso mientras está activa. Las reglas `deny` siguen aplicándose. |

## Punto de partida

Para la práctica usarás tu proyecto `http-lab` tal como quedó al terminar el **módulo 2**: debe existir `CLAUDE.md` en la raíz —con su convención de informes, que termina en `## Fuentes consultadas`— y `.claude/settings.json` con sus permisos. Todavía no debe existir `.claude/skills/`.

Si no tienes ese estado, descarga en otra carpeta la solución del módulo 2 y trabaja sobre esa copia (en los pasos siguientes, sustituye `http-lab` por `http-lab-m2`):

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-2-configuracion "$repositorio" http-lab-m2
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m2`.

---

## Actividad (30 min)

La práctica es **en espejo**: el instructor la ejecuta compartiendo pantalla y tú la replicas. Crea el procedimiento una sola vez y luego invócalo sin volver a pedirlo paso a paso.

### A1. Abre el proyecto e inicia Claude Code (3 min)

En VS Code: **Archivo › Abrir carpeta…** y elige `http-lab` (o `http-lab-m2`). En el explorador deben verse `CLAUDE.md` y la carpeta `.claude`. Abre un terminal integrado (**Terminal › Nuevo terminal**) y ejecuta:

```bash
claude --permission-mode manual
```

- [ ] Existen `CLAUDE.md` y `.claude/settings.json`; aún no existe `.claude/skills/`.
- [ ] Claude Code quedó abierto en el terminal integrado.

### A2. Crea la Skill (9 min)

En el explorador de VS Code: clic derecho sobre `.claude` › **Nuevo archivo…** › escribe `skills/resumen-http/SKILL.md`. Pega este contenido, guarda con `Ctrl + S` y cierra el archivo:

```markdown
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
```

Identifica sus tres partes: el **frontmatter** (nombre, disparador y herramientas), el **procedimiento** y las **reglas**.

- [ ] El archivo existe en `.claude/skills/resumen-http/SKILL.md` (no se llamó `SKILL.md.txt`).

### A3. Comprueba que aparece (3 min)

En Claude Code, escribe solo `/` (sin pulsar Enter) y busca `resumen-http` en la lista.

- [ ] `resumen-http` aparece en la lista de comandos. Pulsa `Esc` para cerrarla.

Si no aparece, ejecuta `/reload-skills`. Si sigue sin aparecer, sal con `/exit`, vuelve a iniciar `claude --permission-mode manual` y comprueba en el explorador que la ruta sea `.claude/skills/resumen-http/SKILL.md`.

### A4. Invócala como comando (6 min)

```text
/resumen-http
```

Si Claude Code pide permiso para usar la Skill `resumen-http`, elige **Yes**.

- [ ] Se crea `reports/resumen-http.md` en el explorador.
- [ ] No pidió permiso para escribir el archivo: lo autoriza `allowed-tools` mientras la Skill está activa.

### A5. Activación contextual (4 min)

Borra el informe desde el explorador: clic derecho sobre `reports/resumen-http.md` › **Eliminar**. En Claude Code, pide lo mismo sin nombrar la Skill:

```text
Necesito un resumen del tráfico HTTP del laboratorio
```

- [ ] El agente decide usar la Skill `resumen-http` por su cuenta. Si pide permiso para usarla, elige **Yes**.
- [ ] Vuelve a crear `reports/resumen-http.md`.

La activación contextual depende del modelo: si no la activa, la invocación como comando de A4 sigue siendo válida.

### A6. Verifica y registra (4 min)

Abre `reports/resumen-http.md` con un clic en el explorador. Abre un segundo terminal integrado (botón **+** del panel) y ejecuta:

```bash
npm run summary
```

- [ ] Tiene las secciones en orden: Totales · Métodos · Rutas · Códigos de estado · Patrones observados.
- [ ] Los totales coinciden con `npm run summary`: 51 registros; GET 37 · POST 13 · PUT 1; latencia máxima 3055 ms; 6 peticiones lentas.
- [ ] Termina con `## Fuentes consultadas`, por la convención del `CLAUDE.md` del módulo 2.

## Evidencia de logro

- `.claude/skills/resumen-http/SKILL.md`, la Skill creada en A2.
- `reports/resumen-http.md`, creado al invocarla en A4 y verificado en A6 con `npm run summary`.
- La tabla «Registro de la Skill (mecanismo 1)» de la sección siguiente, completada con lo observado.

## Comprobación del logro

Completa la tabla con lo que observaste y escribe en el chat tus respuestas:

| Pregunta | Skill (lo observado) |
|---|---|
| ¿Dónde se ejecuta? | |
| ¿Qué contexto consume? | |
| ¿Cómo se controla? | |
| ¿Es reproducible su resultado? | |

Lograste la competencia si la Skill aparece en la lista de comandos; invocada como comando genera el informe con las secciones definidas y totales que coinciden con la fuente de verdad; el informe cumple la convención de `CLAUDE.md`; y tu tabla dice dónde se ejecuta, qué contexto consume, cómo se controla y si su resultado es reproducible.

## Preguntas de reflexión

1. ¿Qué parte de la Skill hizo posible la activación contextual de A5?
2. ¿Por qué el informe incluye `## Fuentes consultadas` si la Skill no lo pide?
3. Si quitaras `Write` de `allowed-tools`, ¿qué cambiaría al invocar la Skill?

## Si te atrasas

No pasa nada: sigue la práctica en la pantalla compartida del instructor y repítela después con esta guía. Para empezar el módulo 4 sin haber terminado este, descarga en otra carpeta la solución de referencia del módulo 3 (rama `solucion/modulo-3-skills`), que contiene `.claude/skills/resumen-http/SKILL.md` y `reports/resumen-http.md`:

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-3-skills "$repositorio" http-lab-m3
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m3`. Consulta la solución **después** de intentar la actividad.

**Siguiente:** Módulo 4 · Subagentes y orquestación de tareas
