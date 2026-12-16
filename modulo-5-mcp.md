# Guía del alumno · Módulo 5 · Model Context Protocol (MCP): integración y herramientas

- **Curso:** Construcción de Hackbots de IA para Pentesting Web · Etapa I
- **Duración:** 55 minutos (25 de teoría y 30 de actividad guiada)
- **Competencia:** *Puedo explicar cómo Claude Code registra, descubre y utiliza herramientas de servidores MCP ya construidos; distinguir una memoria persistente de un índice de código; y justificar cuándo conviene una Skill, un subagente o una herramienta MCP.*

## Objetivos

Al terminar este módulo podrás:

1. Explicar cómo un servidor MCP se registra y se conecta a Claude Code, cómo el cliente descubre sus herramientas y cómo una llamada produce un resultado sin que el modelo ejecute la lógica del servidor.
2. Comparar Skills, subagentes y herramientas MCP, y justificar cuándo conviene cada uno.

## Conceptos clave

| Concepto | Qué es |
|---|---|
| **MCP** | Protocolo estándar para que un cliente descubra y use herramientas y datos externos, sin que cada conexión sea a medida. |
| **Host · cliente · servidor** | El host es la aplicación que usa el agente (aquí, Claude Code); mantiene un cliente por servidor; el servidor expone capacidades y ejecuta el trabajo. |
| **Registro** | La configuración con la que el cliente sabe cómo conectar: nombre, transporte, comando y argumentos en local, o URL en remoto, y su alcance. |
| **Descubrimiento** | Al conectarse, el servidor declara sus herramientas y Claude Code puede invocarlas por su nombre completo. |
| **Tools, Resources, Prompts** | Tres capacidades que un servidor puede exponer: acciones que el agente invoca (`Tools`), datos que el cliente lee (`Resources`) y plantillas (`Prompts`). En este módulo usamos `Tools`. |
| **stdio / HTTP** | Servidor local, que Claude Code inicia como proceso, o servidor remoto, al que se conecta por URL. La demostración usa servidores locales ya instalados. |
| **Estado externo** | Información que vive fuera de la conversación: la memoria de Engram o el índice de Codebase Memory. MCP transporta la llamada; el estado lo guarda cada servidor. |
| **Fuente de comprobación** | El código fuente y las salidas observadas de las herramientas, no la intuición del modelo. |

## Punto de partida

Tu proyecto `http-lab` del módulo 4 abierto en VS Code. En esta unidad **no instalas ni registras nada**: Engram y Codebase Memory ya están instalados y conectados en el entorno del instructor. La instalación y la configuración se explican representadas en la presentación; en la actividad observarás el uso real, formularás predicciones en el chat y comprobarás los resultados.

Si en tu máquina ya tienes alguno de estos servidores, también puedes replicar la observación después de la clase con la referencia de consulta.

## Actividad guiada (30 min)

Antes de cada ejecución, escribe tu predicción en el chat. Después contrasta si se cumplió.

### R0. Reconocer los servidores conectados (3 min)

El instructor muestra `claude mcp list` y, dentro de Claude Code, `/mcp`.

- [ ] Predijiste qué servidor conviene para recordar una decisión entre sesiones.
- [ ] Predijiste qué servidor conviene para saber quién llama a una función.

### E1. Guardar en Engram (5 min)

El instructor ejecuta:

```text
Usa Engram para guardar una nota titulada EJERCICIO-M5 con este texto: el código de la clase es <código generado para esta clase>.
```

- [ ] Antes de ejecutar, predijiste dónde queda guardada la información.
- [ ] Engram confirmó el guardado.

### E2. Recuperar en una sesión nueva (5 min)

El instructor sale con `/exit`, abre una sesión nueva de Claude Code y ejecuta, sin repetir el código en el prompt:

```text
Usa Engram para buscar la nota EJERCICIO-M5 y dime el código.
```

Después busca una nota inexistente.

- [ ] La sesión nueva recuperó el código consultando Engram.
- [ ] La búsqueda inexistente no devolvió resultados inventados.

### C1. Estado del índice en Codebase Memory (3 min)

```text
Usando Codebase Memory, consulta el estado y la cobertura del índice de este proyecto.
```

- [ ] El índice del proyecto aparece listo y con las rutas del código cubiertas.

### C2. Trazar llamadores (4 min)

```text
Usando Codebase Memory, ¿qué funciones llaman a loadTraffic?
```

- [ ] Predijiste al menos un llamador antes de ver el resultado.
- [ ] Comprobaste el resultado abriendo el archivo indicado en VS Code.

### C3. Un límite del grafo (4 min)

```text
Usando únicamente el grafo de código, ¿cuántas peticiones con estado 404 hay en data/http-traffic.json?
```

- [ ] Identificaste por qué el grafo de código no responde solo esa pregunta de datos.

### R1. Leer un registro sin reinstalar (3 min)

Con la configuración mostrada en la presentación, identifica:

- [ ] El transporte.
- [ ] El comando o la URL.
- [ ] El alcance: usuario o proyecto.
- [ ] Qué pasaría si se retira solo el registro del cliente.

### A6. Comparar los tres mecanismos (3 min)

Completa la tabla con los hechos de los módulos 3, 4 y 5, y guárdala donde puedas mostrarla al final:

| Criterio | Skill (`/resumen-http`) | Subagente (`revisor-http`) | Herramienta MCP (Engram / Codebase Memory) |
|---|---|---|---|
| ¿Dónde se ejecuta? | | | |
| ¿Qué contexto consume? | | | |
| ¿Cómo se controla? | | | |
| ¿Es reproducible su resultado? | | | |
| ¿Cuándo conviene? | | | |

## Evidencia de logro

- La nota de la clase recuperada desde una sesión nueva y la búsqueda inexistente sin resultados.
- Los llamadores devueltos por Codebase Memory, contrastados con el código fuente.
- La identificación de los campos principales de un registro MCP mostrado.
- La tabla comparativa, con una justificación de cuándo conviene cada mecanismo apoyada en un hecho observado.

## Comprobación del logro

Escribe en el chat:

1. Qué recuperó Engram en la sesión nueva y qué devolvió al buscar algo inexistente.
2. Qué función o bloque comprobaste en el código a partir del grafo.
3. Qué muestra el índice y qué no puede saber por sí solo.
4. Cuándo conviene cada mecanismo, con un hecho de esta etapa.

Lograste la competencia si distingues la memoria persistente del índice de código, explicas el flujo registro → conexión → descubrimiento → invocación → ejecución → retorno, señalas un límite observado de cada servidor y tu tabla justifica cuándo conviene una Skill, un subagente o una herramienta MCP.

## Preguntas de reflexión

1. Cuando se cierra la sesión de Claude Code, ¿qué termina y qué permanece fuera de ella?
2. ¿Qué diferencia hay entre instalar el binario de un servidor y registrarlo en el cliente MCP?
3. ¿Qué riesgo asumes al conectar un servidor MCP de un tercero? ¿Qué cambia si es local o remoto?
4. En un Hackbot de pentesting, ¿qué capacidades conectarías por MCP y cuáles dejarías como Skill o subagente? ¿Por qué?

## Si te atrasas

Sigue la actividad en la pantalla compartida del instructor y responde las predicciones en el chat. No necesitas clonar otra rama para esta unidad: el proyecto de referencia sigue siendo tu `http-lab` del módulo 4 y la carpeta heredada `mcp-server/` no se utiliza.

**Cierre:** este es el último módulo de la etapa I. La solución de referencia del módulo 5 se publica en la rama `solucion/modulo-5-mcp`.
