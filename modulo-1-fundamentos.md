# Guía del alumno · Módulo 1 · Fundamentos de sistemas agénticos y Claude Code

- **Curso:** Construcción de Hackbots de IA para Pentesting Web · Etapa I
- **Duración:** 55 minutos (25 de teoría y 30 de actividad)
- **Competencia:** *Puedo usar Claude Code para ejecutar una tarea sobre un proyecto existente, explicar con el Agentic Loop cómo la ejecutó y verificar su resultado con hechos.*

## Objetivos

Al terminar este módulo podrás:

1. Explicar qué es un sistema agéntico, qué es un Agent Harness y cómo funciona el Agentic Loop.
2. Utilizar la CLI de Claude Code para ejecutar una tarea sobre un proyecto existente y verificar su resultado.

## Conceptos clave

| Concepto | Qué es |
|---|---|
| **Modelo de lenguaje (LLM)** | Recibe una entrada y genera texto. Por sí solo no lee archivos ni ejecuta comandos. |
| **Agente** | Persigue un objetivo: usa herramientas, observa el resultado y decide el siguiente paso. |
| **Agent Harness** | El entorno que conecta el modelo con herramientas, contexto y controles. Claude Code es uno. |
| **Agentic Loop** | El ciclo de trabajo del agente: obtener contexto → seleccionar una acción → ejecutar herramientas → observar resultados → continuar, corregir o finalizar. |
| **Herramientas nativas** | `Read`, `Edit`, `Write` (archivos), `Glob`, `Grep` (búsqueda) y `Bash` (comandos). |
| **Solicitud de permiso** | Diálogo con el que Claude Code te pide aprobar una acción con efectos, como ejecutar un comando o escribir un archivo. |
| **Fuente de verdad** | `npm run summary`: calcula el resumen del tráfico con código, sin modelo, y siempre da lo mismo. |

## Punto de partida

Para la práctica usarás `http-lab` en la rama `main`, abierto en VS Code. Si todavía no tienes el entorno listo, sigue la guía de arranque a continuación. Si ya lo preparaste, pasa a «Actividad».

## Guía de arranque: prepara tu entorno antes de la primera sesión

Haz esta sección **antes de la primera sesión**. Te deja el laboratorio funcionando en tu equipo, aunque nunca hayas usado git ni Node.js. En clase solo repetiremos la última comprobación.

### A. Instala cuatro programas

| Programa | Para qué sirve | Dónde descargarlo |
|---|---|---|
| **Git** | Descarga el laboratorio y sus versiones | https://git-scm.com/downloads |
| **Node.js** 20 o superior | Ejecuta el código del laboratorio (incluye `npm`) | https://nodejs.org (versión **LTS**) |
| **Claude Code** | El agente con el que trabajaremos. Necesita una suscripción o un proveedor de modelo conectado | https://code.claude.com/docs/en/overview |
| **Visual Studio Code** | El editor de las prácticas: su explorador muestra los archivos y su terminal integrado ejecuta Claude Code | https://code.visualstudio.com |

Acepta las opciones por defecto de cada instalador. En Windows, Git instala también **Git Bash**, que Claude Code necesita.

### B. Abre un terminal integrado en VS Code

Abre VS Code y elige **Terminal › Nuevo terminal**. Se abre un panel abajo: ahí se escriben los comandos. Para ejecutar uno, escríbelo o pégalo (`Ctrl + V`; en macOS, `Cmd + V`) y pulsa Enter. En Windows, si el terminal no es Git Bash, elígelo en la flecha junto al botón **+** del panel.

### C. Comprueba las instalaciones

```bash
git --version
node --version
claude --version
```

- [ ] Cada comando muestra un número de versión, y el de Node.js es **v20** o mayor.

Si alguno responde «command not found» o «no se reconoce», cierra VS Code, ábrelo de nuevo y repite; si sigue fallando, reinstala ese programa.

### D. Descarga el laboratorio y ábrelo

En el terminal integrado:

```bash
cd ~/Desktop
git clone https://github.com/CristianRojas-SoftwareEngineer/http-lab.git
```

Después, en VS Code: **Archivo › Abrir carpeta…** y elige la carpeta `http-lab` del Escritorio. Si VS Code pregunta si confías en los autores, responde que sí. Abre un terminal integrado nuevo (**Terminal › Nuevo terminal**): ya estará dentro de `http-lab`.

> En Windows, si tu Escritorio está en OneDrive y `cd ~/Desktop` falla, usa `cd ~/OneDrive/Desktop`.

### E. Comprueba que el laboratorio funciona

```bash
npm test
npm run summary
```

- [ ] `npm test` termina con `pass 6` y `fail 0`.
- [ ] `npm run summary` imprime el resumen del tráfico. Es la **fuente de verdad** del curso: con él comprobarás las cifras que escriba el agente.

Para esta práctica no hace falta ejecutar `npm install` en la raíz de `http-lab`: el paquete raíz no declara dependencias externas.

### F. Inicia Claude Code

En el terminal integrado, dentro de `http-lab`:

```bash
claude --permission-mode manual
```

En este curso siempre iniciarás Claude Code así: en modo manual, Claude Code te pide permiso antes de cada acción con efectos, y verás cada solicitud. La barra inferior muestra «manual mode on». La primera vez puede pedirte iniciar sesión o confirmar que confías en la carpeta: acepta. Después escribe `/status` y pulsa Enter.

- [ ] `/status` muestra tu cuenta. Sal con `/exit`.

### Si algo falla

| Problema | Solución |
|---|---|
| Un comando: «command not found» o «no se reconoce» | El programa no está instalado o VS Code se abrió antes de instalarlo: cierra VS Code, ábrelo de nuevo y repite |
| `npm test`: «Missing script» o no encuentra `package.json` | El terminal no está en `http-lab`: abre la carpeta con **Archivo › Abrir carpeta…** y abre un terminal nuevo |
| `git clone`: «destination path 'http-lab' already exists» | Ya lo descargaste: abre esa carpeta en VS Code |
| `claude` pide iniciar sesión | Sigue las instrucciones en pantalla con tu cuenta |
| No puedes resolverlo antes de la sesión | Sigue la práctica en la pantalla compartida del instructor y vuelve a esta guía después |

**Si te atrasas en cualquier módulo**, la vía de recuperación es la misma: clona en otra carpeta la solución del módulo anterior, como explica la sección «Si te atrasas» de cada guía.

---

## Actividad (30 min)

Mientras el agente trabaja, **observa el ciclo**: qué herramienta usa, en qué orden y cuándo te pide permiso. Al final, **verifica con hechos**.

### A1. Abre el laboratorio y compruébalo (3 min)

En VS Code: **Archivo › Abrir carpeta…** y elige `http-lab`. Abre un terminal integrado (**Terminal › Nuevo terminal**) y ejecuta:

```bash
npm test
```

- [ ] Termina con `pass 6` y `fail 0`.

### A2. Inicia Claude Code (1 min)

```bash
claude --permission-mode manual
```

Dentro de Claude Code escribe `/status` y pulsa Enter.

- [ ] La barra inferior muestra «manual mode on».
- [ ] `/status` muestra tu cuenta. Pulsa `Esc` para volver.

### A3. Exploración (7 min)

Copia y pega esta petición:

```text
Explora este proyecto y explícame su estructura, sus componentes y qué contienen los datos de tráfico HTTP. No modifiques nada todavía.
```

- [ ] El agente describe la estructura, los componentes y los datos. Leer y buscar no piden permiso; si pide permiso para algún comando de consulta, elige **Yes**.
- [ ] Anotaste las herramientas que usó, en orden: ______________________

### A4. Pruebas (4 min)

```text
Ejecuta las pruebas del proyecto e indícame el resultado.
```

Claude Code te pide permiso para ejecutar `npm test`. Elige la opción que **aprueba y no vuelve a preguntar** (**Yes, and don't ask again for: npm test \***).

- [ ] Viste el diálogo de permiso y elegiste esa opción.
- [ ] El agente informa el resultado de las pruebas.

### A5. Informe (5 min)

```text
Escribe en reports/overview.md un informe con: estructura del proyecto, componentes, resumen de los datos HTTP (totales por método y código de estado) y resultado de las pruebas.
```

Claude Code te pide permiso para escribir el archivo: elige **Yes**. Si antes te pide permiso para un comando que comprueba las cifras (por ejemplo, `npm run summary`), elige también **Yes**.

- [ ] Aparece `reports/overview.md` en el explorador de VS Code.

### A6. Verifica con hechos (3 min)

Abre `reports/overview.md` con un clic en el explorador. Abre un segundo terminal (botón **+** del panel del terminal) y ejecuta:

```bash
npm run summary
```

- [ ] El informe existe.
- [ ] Cada componente que menciona el informe existe en el explorador de VS Code.
- [ ] Sus totales por método y por código de estado coinciden con `npm run summary`.
- [ ] Informa el resultado real de las pruebas.

## Evidencia de logro

- `reports/overview.md`, verificado con `npm run summary`.
- La relación entre lo que observaste y los pasos del Agentic Loop.

## Comprobación del logro

Completa la tabla con lo que viste y escribe en el chat tus respuestas:

| Lo que viste (herramienta o permiso) | Paso del Agentic Loop |
|---|---|
| | |
| | |
| | |

Lograste la competencia si tu informe coincide con la fuente de verdad en los totales por método y por código de estado, informa el resultado real de las pruebas, no inventa componentes, y puedes relacionar en orden las herramientas que viste y el permiso que aprobaste con los pasos del ciclo.

## Preguntas de reflexión

1. ¿Qué operaciones de la exploración no pidieron permiso? ¿Qué operaciones sí lo pidieron y por qué?
2. Si una prueba hubiera fallado, ¿qué paso del Agentic Loop habrías visto a continuación?
3. ¿Por qué se verifica comparando cifras con `npm run summary` y no comparando tu informe con el de otra persona?

## Si te atrasas

No pasa nada: sigue la práctica en la pantalla compartida del instructor y repítela después con esta guía. Para empezar el módulo 2 sin haber terminado este, descarga en otra carpeta la solución de referencia del módulo 1 (rama `solucion/modulo-1-fundamentos`), que contiene `reports/overview.md`:

```bash
cd ~/Desktop
repositorio='https://github.com/CristianRojas-SoftwareEngineer/http-lab.git'
git clone --branch solucion/modulo-1-fundamentos "$repositorio" http-lab-m1
```

Ábrela en VS Code con **Archivo › Abrir carpeta…** › `http-lab-m1`. Consulta la solución **después** de intentar la actividad.

**Siguiente:** Módulo 2 · Configuración · **Inicio:** [Índice de guías en GitHub](https://github.com/CristianRojas-SoftwareEngineer/http-lab/tree/guias)
